"use client";
import { useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Page() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    const { error } = await supabaseBrowser().auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` });
    setBusy(false); if (error) setErr(error.message); else setMsg("If that email has an account, a reset link is on its way.");
  }
  return (
    <AuthShell title="Reset your password" sub="We'll email you a secure reset link.">
      {msg ? <p role="status" className="rounded-xl bg-green-50 p-4 text-sm text-green-800">{msg}</p> :
      <form onSubmit={submit} className="space-y-4">
        <input className="field" type="email" required placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
        <button disabled={busy} className="btn-primary w-full">{busy ? "Sending…" : "Send reset link"}</button>
        <p className="text-center text-sm"><Link href="/login" className="text-brand font-semibold">Back to sign in</Link></p>
      </form>}
    </AuthShell>
  );
}
