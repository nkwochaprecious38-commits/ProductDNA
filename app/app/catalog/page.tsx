import { getAccount, SetupNotice } from "@/lib/account";
import Catalog from "@/components/app/Catalog";
export default async function Page() {
  const { sb, schemaMissing, plan } = await getAccount();
  if (schemaMissing) return <SetupNotice />;
  const { data } = await sb.from("pdna_products").select("*").order("created_at", { ascending: false }).limit(500);
  return <Catalog initial={data || []} skuLimit={plan.skus} />;
}
