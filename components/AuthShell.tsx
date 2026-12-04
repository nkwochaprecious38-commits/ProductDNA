import Logo from "./Logo";
export default function AuthShell({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen hero-grad flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
        <Logo className="h-10" />
        <h1 className="mt-6 font-serif text-3xl font-bold text-ink">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{sub}</p>
        <div className="mt-6">{children}</div>
      </div>
    </main>
  );
}
