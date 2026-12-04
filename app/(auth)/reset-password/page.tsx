"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Page() {
  const router = useRouter(); const [pw, setPw] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); if (pw.length < 8) return setErr("Password must be at least 8 characters.");
    setBusy(true); const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); setBusy(false);
    if (error) return setErr(error.message); router.replace("/app");
  }
  return (
    <AuthShell title="Choose a new password" sub="Use at least 8 characters.">
      <form onSubmit={submit} className="space-y-4">
        <input className="field" type="password" required minLength={8} placeholder="New password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" />
        {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
        <button disabled={busy} className="btn-primary w-full">{busy ? "Saving…" : "Update password"}</button>
      </form>
    </AuthShell>
  );
}
