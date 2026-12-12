import Link from "next/link";
import { session } from "@/lib/supabase";
import { deleteMyData, saveProfile } from "../actions";

export default async function Settings() {
  const { supabase } = await session();
  const { data: me } = await supabase.from("profiles").select("*").maybeSingle();
  return (
    <div className="grid max-w-xl gap-4">
      <h1 className="text-3xl">Settings</h1>
      <form action={saveProfile} className="panel grid gap-3"><h2 className="text-lg">Profile</h2>
        <label className="text-sm">Name<input name="full_name" className="in mt-1" defaultValue={me?.full_name} maxLength={80} /></label>
        <label className="text-sm">I mostly write as a<select name="role_type" className="in mt-1" defaultValue={me?.role_type}><option value="seller">Seller</option><option value="leader">Sales leader</option><option value="anyone">Someone else</option></select></label>
        <button className="ab justify-self-start">Save profile</button>
      </form>
      <div className="panel"><h2 className="text-lg">Password</h2><Link href="/reset-password" className="underline">Change password</Link></div>
      <form action={deleteMyData} className="panel grid gap-2 border-red-200"><h2 className="text-lg">Delete my content</h2><p className="text-sm">Permanently removes your saved emails, templates, leads and agent. This cannot be undone. Type DELETE to confirm.</p><input name="confirm" className="in" aria-label="Type DELETE to confirm" pattern="DELETE" required /><button className="ab ab2 justify-self-start text-red-700">Delete content</button></form>
    </div>
  );
}
