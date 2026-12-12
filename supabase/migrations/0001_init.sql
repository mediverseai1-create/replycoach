-- ReplyCoach schema. Run once in the Supabase SQL editor.
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role_type text not null default 'seller' check (role_type in ('seller','leader','anyone')),
  created_at timestamptz not null default now()
);
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  owner_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
create table public.memberships (
  org_id uuid not null references public.organizations on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null default 'member' check (role in ('owner','member')),
  primary key (org_id, user_id),
  unique (user_id)
);
create table public.invites (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations on delete cascade,
  email text not null,
  created_at timestamptz not null default now(),
  unique (org_id, email)
);
-- Written only by the server (service role), never by the browser.
create table public.subscriptions (
  user_id uuid primary key references auth.users on delete cascade,
  plan text not null default 'basic' check (plan in ('basic','starter','pro','team')),
  seats int not null default 1,
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);
create table public.payment_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  plan text not null check (plan in ('starter','pro','team')),
  cycle text not null check (cycle in ('monthly','yearly')),
  reference text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create table public.usage (
  user_id uuid not null references auth.users on delete cascade,
  period text not null,
  kind text not null check (kind in ('analysis','personalize','draft','scout')),
  count int not null default 0,
  primary key (user_id, period, kind)
);
create table public.emails (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  subject text not null default '',
  body text not null check (char_length(body) <= 10000),
  recipient text not null default '',
  score int not null check (score between 0 and 100),
  report jsonb not null,
  outcome text not null default 'draft' check (outcome in ('draft','sent','replied')),
  created_at timestamptz not null default now()
);
create table public.templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  subject text not null default '',
  body text not null,
  score int not null default 0,
  created_at timestamptz not null default now()
);
create table public.agents (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  offer text not null default '',
  proof text not null default '',
  instructions text not null default '',
  updated_at timestamptz not null default now()
);
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  list_name text not null default 'Imported',
  name text not null,
  email text not null default '',
  title text not null default '',
  company text not null default '',
  notes text not null default '',
  research jsonb,
  draft_subject text,
  draft_body text,
  score int,
  created_at timestamptz not null default now()
);
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact','demo','newsletter','session','free-access')),
  name text not null default '' check (char_length(name) <= 100),
  email text not null check (char_length(email) between 5 and 200),
  message text not null default '' check (char_length(message) <= 4000),
  created_at timestamptz not null default now()
);
create table public.game_scores (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  score int not null check (score between 0 and 600),
  created_at timestamptz not null default now()
);

create index on public.emails (user_id, created_at desc);
create index on public.templates (user_id);
create index on public.leads (user_id, created_at desc);
create index on public.game_scores (score desc);

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name, email) values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), coalesce(new.email,''));
  insert into subscriptions (user_id) values (new.id);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Effective plan: own paid plan, else the team owner's Team plan while seats allow.
create function public.effective_plan(uid uuid) returns text language sql stable security definer set search_path = public as $$
  select coalesce(
    (select plan from subscriptions where user_id = uid and plan <> 'basic' and (current_period_end is null or current_period_end > now())),
    (select 'team' from memberships m
       join organizations o on o.id = m.org_id
       join subscriptions s on s.user_id = o.owner_id
      where m.user_id = uid and s.plan = 'team' and (s.current_period_end is null or s.current_period_end > now())
        and (select count(*) from memberships x where x.org_id = o.id) <= s.seats),
    'basic')
$$;
revoke all on function public.effective_plan(uuid) from public;
create function public.my_plan() returns text language sql stable security definer set search_path = public as $$
  select public.effective_plan(auth.uid())
$$;

-- Atomically counts one use; returns false when the monthly limit is reached.
create function public.consume_usage(p_kind text) returns boolean language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); plan text; lim int; ok int;
begin
  if uid is null then return false; end if;
  plan := effective_plan(uid);
  lim := case
    when p_kind = 'scout' then case plan when 'basic' then 5 when 'starter' then 50 else 1000 end
    when plan <> 'basic' then 100000
    when p_kind in ('analysis','personalize') then 5
    else 3 end;
  insert into usage (user_id, period, kind, count) values (uid, to_char(now(),'YYYY-MM'), p_kind, 0) on conflict do nothing;
  update usage set count = count + 1 where user_id = uid and period = to_char(now(),'YYYY-MM') and kind = p_kind and count < lim;
  get diagnostics ok = row_count;
  return ok > 0;
end $$;

create function public.my_org() returns uuid language sql stable security definer set search_path = public as $$
  select org_id from memberships where user_id = auth.uid()
$$;

create function public.create_team(p_name text) returns uuid language plpgsql security definer set search_path = public as $$
declare oid uuid;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  insert into organizations (name, owner_id) values (p_name, auth.uid()) returning id into oid;
  insert into memberships (org_id, user_id, role) values (oid, auth.uid(), 'owner');
  return oid;
end $$;

-- A user joins only with an invite addressed to their verified auth email.
create function public.accept_invite(p_id uuid) returns void language plpgsql security definer set search_path = public as $$
declare inv invites;
begin
  select i.* into inv from invites i join auth.users u on lower(u.email) = lower(i.email)
   where i.id = p_id and u.id = auth.uid() and u.email_confirmed_at is not null;
  if inv.id is null then raise exception 'invite not found'; end if;
  insert into memberships (org_id, user_id) values (inv.org_id, auth.uid());
  delete from invites where id = p_id;
end $$;

create function public.my_invites() returns table (id uuid, team text) language sql stable security definer set search_path = public as $$
  select i.id, o.name from invites i join organizations o on o.id = i.org_id
   join auth.users u on lower(u.email) = lower(i.email) where u.id = auth.uid()
$$;

-- Team owners see aggregate numbers only, never email text.
create function public.team_stats() returns table (user_id uuid, full_name text, email text, emails bigint, avg_score numeric, replied bigint, sent bigint)
language sql stable security definer set search_path = public as $$
  select p.id, p.full_name, p.email, count(e.id), round(avg(e.score)),
         count(e.id) filter (where e.outcome = 'replied'), count(e.id) filter (where e.outcome in ('sent','replied'))
    from organizations o
    join memberships m on m.org_id = o.id
    join profiles p on p.id = m.user_id
    left join emails e on e.user_id = p.id
   where o.owner_id = auth.uid()
   group by p.id
$$;

alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.invites enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_requests enable row level security;
alter table public.usage enable row level security;
alter table public.emails enable row level security;
alter table public.templates enable row level security;
alter table public.agents enable row level security;
alter table public.leads enable row level security;
alter table public.contact_messages enable row level security;
alter table public.game_scores enable row level security;

create policy own_profile_read on public.profiles for select using (id = auth.uid());
create policy own_profile_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy org_read on public.organizations for select using (id = public.my_org());
create policy member_read on public.memberships for select using (org_id = public.my_org());
create policy member_leave on public.memberships for delete using (
  (user_id = auth.uid() and role <> 'owner') or
  (role <> 'owner' and org_id in (select id from public.organizations where owner_id = auth.uid())));
create policy invite_owner on public.invites for all
  using (org_id in (select id from public.organizations where owner_id = auth.uid()))
  with check (org_id in (select id from public.organizations where owner_id = auth.uid()));
create policy sub_read on public.subscriptions for select using (user_id = auth.uid());
create policy pay_read on public.payment_requests for select using (user_id = auth.uid());
create policy pay_insert on public.payment_requests for insert with check (user_id = auth.uid() and status = 'pending');
create policy usage_read on public.usage for select using (user_id = auth.uid());
create policy emails_own on public.emails for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy templates_own on public.templates for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy agents_own on public.agents for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy leads_own on public.leads for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy contact_insert on public.contact_messages for insert with check (true);
create policy game_read on public.game_scores for select using (true);
create policy game_insert on public.game_scores for insert with check (true);
