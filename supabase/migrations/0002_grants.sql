-- Table privileges for the Data API. Newer Supabase projects do not grant these automatically.
-- Safe to run more than once. Row level security still decides which rows are visible.
grant usage on schema public to anon, authenticated, service_role;
revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;

grant insert on public.contact_messages to anon, authenticated;
grant select, insert on public.game_scores to anon, authenticated;

grant select on public.profiles, public.organizations, public.subscriptions, public.usage to authenticated;
grant update (full_name, role_type) on public.profiles to authenticated;
grant select, delete on public.memberships to authenticated;
grant select, insert on public.payment_requests to authenticated;
grant select, insert, update, delete on public.invites, public.emails, public.templates, public.agents, public.leads to authenticated;

revoke execute on function public.effective_plan(uuid) from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.my_plan(), public.consume_usage(text), public.my_org(), public.create_team(text),
  public.accept_invite(uuid), public.my_invites(), public.team_stats() to authenticated;
