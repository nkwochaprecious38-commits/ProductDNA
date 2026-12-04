"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, FlaskConical, CreditCard, Settings, LogOut } from "lucide-react";
const ITEMS = [["/app", "Overview", LayoutDashboard], ["/app/catalog", "Catalog", Package], ["/app/experiments", "Experiments", FlaskConical], ["/app/billing", "Billing", CreditCard], ["/app/settings", "Settings", Settings]] as const;
export default function Sidebar({ email }: { email: string }) {
  const path = usePathname();
  return (
    <aside className="flex shrink-0 flex-col border-b border-slate-200 bg-white md:w-60 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between px-4 py-4 md:block"><Link href="/"><img src="/logo.png" alt="ProductDNA" className="h-9" /></Link></div>
      <nav className="flex gap-1 overflow-x-auto px-2 pb-2 md:flex-1 md:flex-col md:pb-0">
        {ITEMS.map(([h, l, Icon]) => { const on = h === "/app" ? path === h : path.startsWith(h); return (
          <Link key={h} href={h} className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium ${on ? "bg-indigo-50 text-brand" : "text-slate-600 hover:bg-slate-50"}`}><Icon size={17} />{l}</Link>); })}
      </nav>
      <div className="hidden border-t border-slate-100 p-4 md:block"><p className="mb-2 truncate text-xs text-slate-500">{email}</p>
        <form action="/signout" method="post"><button className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-brand"><LogOut size={15} />Sign out</button></form></div>
    </aside>
  );
}
