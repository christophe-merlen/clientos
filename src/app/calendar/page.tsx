import { CalendarClient } from "@/components/calendar/CalendarClient";
import { getClients, getMeetings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function CalendarPage() {
  const [clients, meetings] = await Promise.all([getClients(), getMeetings()]);

  return <CalendarClient clients={clients} meetings={meetings} />;
}
