"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV } from "@/lib/content";
export default function Header() {
  const [open, setOpen] = useState(false); const [sub, setSub] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-5">
        <Logo className="h-11" />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((g) => (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1 px-4 py-2 text-[15px] font-medium hover:text-brand">{g.label}<ChevronDown size={14} /></button>
              <div className="invisible absolute left-0 top-full w-64 rounded-2xl border border-slate-100 bg-white p-2 opacity-0 shadow-card transition group-hover:visible group-hover:opacity-100">
                {g.items.map(([l, h]) => <Link key={l} href={h} className="block rounded-xl px-4 py-2.5 text-sm hover:bg-slate-50 hover:text-brand">{l}</Link>)}
              </div>
            </div>
          ))}
          <Link href="/login" className="ml-1 px-3 py-2 text-[15px] font-medium hover:text-brand">Sign in</Link>
          <Link href="/free-feed-audit" className="ml-2 rounded-xl bg-brand px-5 py-3 text-[15px] font-semibold text-white hover:bg-brand-dark">Free Feed Audit</Link>
        </nav>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t bg-white px-5 pb-6 lg:hidden">
          {NAV.map((g) => (
            <div key={g.label} className="border-b border-slate-100">
              <button className="flex w-full items-center justify-between py-4 font-medium" onClick={() => setSub(sub === g.label ? null : g.label)}>{g.label}<ChevronDown size={16} className={sub === g.label ? "rotate-180" : ""} /></button>
              {sub === g.label && <div className="pb-3 pl-3">{g.items.map(([l, h]) => <Link key={l} href={h} onClick={() => setOpen(false)} className="block py-2 text-sm text-slate-600">{l}</Link>)}</div>}
            </div>
          ))}
          <Link href="/login" className="block py-4 font-medium">Sign in</Link>
          <Link href="/free-feed-audit" className="btn-primary w-full">Free Feed Audit</Link>
        </div>
      )}
    </header>
  );
}
