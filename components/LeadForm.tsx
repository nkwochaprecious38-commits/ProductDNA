"use client";
import { useState } from "react";
export default function LeadForm({ kind, cta, withWebsite }: { kind: "contact" | "demo" | "audit"; cta: string; withWebsite?: boolean }) {
  const [f, setF] = useState({ name: "", email: "", company: "", website: "", message: "" });
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState("busy");
    const r = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, ...f }) });
    if (r.ok) setState("ok"); else { setErr((await r.json().catch(() => ({}))).error || "Something went wrong."); setState("err"); }
  }
  if (state === "ok") return <p role="status" className="rounded-2xl bg-green-50 p-6 text-green-800">Thanks! We've received your request and will be in touch shortly.</p>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2"><input className="field" required placeholder="Name" value={f.name} onChange={set("name")} /><input className="field" type="email" required placeholder="Work email" value={f.email} onChange={set("email")} /></div>
      <input className="field" placeholder="Company" value={f.company} onChange={set("company")} />
      {withWebsite && <input className="field" placeholder="Store or feed URL" value={f.website} onChange={set("website")} />}
      <textarea className="field min-h-28" placeholder="How can we help?" value={f.message} onChange={set("message")} />
      {state === "err" && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <button disabled={state === "busy"} className="btn-primary">{state === "busy" ? "Sending…" : cta}</button>
    </form>
  );
}
