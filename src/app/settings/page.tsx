import { SettingsClient } from "@/components/settings/SettingsClient";
import { getAppSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await getAppSettings();

  return <SettingsClient settings={settings} />;
}
