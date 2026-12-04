"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function Page() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", company: "", email: "", password: "" });
  const [err, setErr] = useState(""); const [info, setInfo] = useState(""); const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setInfo("");
    if (f.password.length < 8) return setErr("Password must be at least 8 characters.");
    setBusy(true);
    const { data, error } = await supabaseBrowser().auth.signUp({ email: f.email, password: f.password, options: { data: { full_name: f.name, company: f.company }, emailRedirectTo: `${window.location.origin}/auth/callback` } });
    setBusy(false);
    if (error) return setErr(error.message);
    if (data.user && data.user.identities && data.user.identities.length === 0) return setErr("An account with this email already exists. Try signing in.");
    if (data.session) { router.replace("/app"); router.refresh(); }
    else setInfo("Check your inbox: we sent a confirmation link. Once confirmed you can sign in.");
  }
  return (
    <AuthShell title="Start your free trial" sub="Score your first 50 products free. No card required.">
      {info ? <p role="status" className="rounded-xl bg-green-50 p-4 text-sm text-green-800">{info}</p> :
      <form onSubmit={submit} className="space-y-4">
        <input className="field" required placeholder="Full name" value={f.name} onChange={set("name")} autoComplete="name" />
        <input className="field" placeholder="Company" value={f.company} onChange={set("company")} autoComplete="organization" />
        <input className="field" type="email" required placeholder="Work email" value={f.email} onChange={set("email")} autoComplete="email" />
        <input className="field" type="password" required minLength={8} placeholder="Password (8+ characters)" value={f.password} onChange={set("password")} autoComplete="new-password" />
        {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
        <button disabled={busy} className="btn-primary w-full">{busy ? "Creating account…" : "Create account"}</button>
        <p className="text-center text-sm text-slate-500">Already have an account? <Link href="/login" className="font-semibold text-brand">Sign in</Link></p>
      </form>}
    </AuthShell>
  );
}
