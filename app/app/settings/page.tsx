import { getAccount, SetupNotice } from "@/lib/account";
import SettingsForm from "@/components/app/SettingsForm";
export default async function Page() {
  const { user, profile, schemaMissing } = await getAccount(); if (schemaMissing) return <SetupNotice />;
  return <SettingsForm email={user.email || ""} name={profile?.full_name || ""} company={profile?.company || ""} />;
}
