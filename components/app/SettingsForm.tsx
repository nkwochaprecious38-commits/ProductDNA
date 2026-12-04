"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function SettingsForm({ email, name, company }: { email: string; name: string; company: string }) {
  const [n, setN] = useState(name); const [c, setC] = useState(company); const [pw, setPw] = useState(""); const [msg, setMsg] = useState<{ ok: boolean; s: string } | null>(null);
  async function saveProfile(e: React.FormEvent) { e.preventDefault(); const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from("pdna_profiles").update({ full_name: n, company: c }).eq("id", user!.id); setMsg({ ok: !error, s: error ? error.message : "Profile saved." }); }
  async function savePw(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) return setMsg({ ok: false, s: "Password must be at least 8 characters." });
    const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); setMsg({ ok: !error, s: error ? error.message : "Password updated." }); setPw(""); }
  return (
    <div className="max-w-xl space-y-6"><h1 className="font-serif text-3xl font-bold">Settings</h1>
      {msg && <p role="status" className={`rounded-xl p-3 text-sm ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.s}</p>}
      <form onSubmit={saveProfile} className="card space-y-3"><h2 className="font-semibold">Profile</h2><input className="field bg-slate-50" value={email} disabled aria-label="Email" /><input className="field" placeholder="Full name" value={n} onChange={(e) => setN(e.target.value)} /><input className="field" placeholder="Company" value={c} onChange={(e) => setC(e.target.value)} /><button className="btn-primary">Save profile</button></form>
      <form onSubmit={savePw} className="card space-y-3"><h2 className="font-semibold">Change password</h2><input className="field" type="password" placeholder="New password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /><button className="btn-primary">Update password</button></form>
    </div>
  );
}
