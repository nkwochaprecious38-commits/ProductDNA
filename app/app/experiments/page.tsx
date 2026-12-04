import { getAccount, SetupNotice } from "@/lib/account";
import Experiments from "@/components/app/Experiments";
export default async function Page() {
  const { sb, schemaMissing } = await getAccount(); if (schemaMissing) return <SetupNotice />;
  const { data } = await sb.from("pdna_experiments").select("*").order("created_at", { ascending: false });
  return <Experiments initial={data || []} />;
}
