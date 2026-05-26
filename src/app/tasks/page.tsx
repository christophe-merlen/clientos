import { TasksClient } from "@/components/tasks/TasksClient";
import { getClients, getTasks } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function TasksPage() {
  const [clients, tasks] = await Promise.all([getClients(), getTasks()]);

  return <TasksClient clients={clients} tasks={tasks} />;
}
