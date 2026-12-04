import { redirect } from "next/navigation";
import Sidebar from "@/components/app/Sidebar";
import { supabaseServer } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function Layout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <Sidebar email={user.email || ""} />
      <main className="flex-1 overflow-x-hidden p-5 md:p-10">{children}
        <form action="/signout" method="post" className="mt-10 md:hidden"><button className="text-sm font-medium text-slate-500">Sign out</button></form></main>
    </div>
  );
}
