import { ClientsClient } from "@/components/clients/ClientsClient";
import { getAppSettings, getClients } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ClientsPage() {
  const [clients, settings] = await Promise.all([getClients(), getAppSettings()]);

  return <ClientsClient clients={clients} settings={settings} />;
}
