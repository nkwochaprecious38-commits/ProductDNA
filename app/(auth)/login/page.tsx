"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { supabaseBrowser } from "@/lib/supabase/client";

function Form() {
  const router = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setErr(error.message.includes("Email not confirmed") ? "Please confirm your email first. Check your inbox for the link." : error.message);
    const next = sp.get("next"); router.replace(next && next.startsWith("/app") ? next : "/app"); router.refresh();
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <input className="field" type="email" required placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      <input className="field" type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <button disabled={busy} className="btn-primary w-full">{busy ? "Signing in…" : "Sign in"}</button>
      <div className="flex justify-between text-sm text-slate-500"><Link href="/forgot-password" className="hover:text-brand">Forgot password?</Link><Link href="/signup" className="font-semibold text-brand">Create account</Link></div>
    </form>
  );
}
export default function Page() { return (<AuthShell title="Welcome back" sub="Sign in to your ProductDNA workspace."><Suspense><Form /></Suspense></AuthShell>); }
