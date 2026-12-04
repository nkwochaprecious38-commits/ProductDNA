import Link from "next/link";
import Logo from "./Logo";
import { FOOTER } from "@/lib/content";
export default function Footer() {
  return (
    <footer className="bg-[#14142b] text-slate-300">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-brand to-indigo-400 p-10 text-white">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Make Every Product AI-ready</h2>
          <p className="mt-3 max-w-2xl text-white/85">Enrich your product content with accurate, relevant, context-aware attributes, descriptions and search terms to improve performance everywhere people search and shop.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-brand">Start free trial</Link>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div><div className="inline-block rounded-xl bg-white p-2"><Logo className="h-9" /></div><p className="mt-4 text-sm text-slate-400">Agentic product intelligence for AI commerce.</p></div>
          {FOOTER.map((c) => (
            <div key={c.title}><h4 className="mb-4 text-sm font-semibold text-white">{c.title}</h4>
              <ul className="space-y-2 text-sm">{c.links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-white">{l}</Link></li>)}</ul></div>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row">
          <span>© 2026 ProductDNA. All rights reserved.</span>
          <span className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/security">Security</Link></span>
        </div>
      </div>
    </footer>
  );
}
