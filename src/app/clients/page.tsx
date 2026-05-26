import { ClientsClient } from "@/components/clients/ClientsClient";
import { getClients } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ClientsPage() {
  const clients = await getClients();

  return <ClientsClient clients={clients} />;
}
