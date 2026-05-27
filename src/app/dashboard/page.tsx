import Link from "next/link";
import { ArrowUpRight, CalendarClock, CircleAlert } from "lucide-react";

import { ClientCard } from "@/components/clients/ClientCard";
import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/currency";
import { getAppSettings, getClientName, getClients, getMeetings, getTasks } from "@/lib/data";
import {
  getDueDateLabel,
  getDueDateUrgency,
  needsTaskAttention,
  sortTasksByOperationalPriority,
  type DueDateUrgency,
} from "@/lib/task-utils";
import { taskPriorityLabels } from "@/lib/types";

export const dynamic = "force-dynamic";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(new Date(`${date}T12:00:00`));
}

const dueDateStyles: Record<DueDateUrgency, string> = {
  overdue: "border-rose-300/20 bg-rose-300/10 text-rose-100",
  today: "border-amber-300/20 bg-amber-300/10 text-amber-100",
  upcoming: "accent-badge",
  none: "border-zinc-500/20 bg-zinc-500/10 text-zinc-300",
};

export default async function DashboardPage() {
  const [clients, tasks, meetings, settings] = await Promise.all([
    getClients(),
    getTasks(),
    getMeetings(),
    getAppSettings(),
  ]);
  const activeClients = clients.filter((client) =>
    ["won", "active-project"].includes(client.status)
  );
  const projectsInProgress = clients.filter((client) => client.status === "active-project").length;
  const urgentTasks = sortTasksByOperationalPriority(
    tasks.filter((task) => needsTaskAttention(task))
  ).slice(0, 5);
  const paymentsToReceive = activeClients.reduce((total, client) => total + client.monthlyFee, 0);

  return (
    <div className={settings.dashboardDensity === "compact" ? "space-y-4" : "space-y-6"}>
      <section className="page-hero min-w-0 p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Badge className="accent-badge" variant="outline">
              ClientOS V2
            </Badge>
            <h1 className="mt-4 max-w-full text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Welcome back, {settings.ownerName}.
            </h1>
            <p className="mt-3 max-w-full text-sm leading-6 text-zinc-300 sm:max-w-2xl">
              Track projects, meetings, tasks, and recurring revenue from one calm private workspace.
            </p>
          </div>
          <Button asChild className="w-fit" size="lg">
            <Link href="/tasks">
              Review tasks
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          detail={`${clients.length} total relationships`}
          icon="clients"
          title="Active clients"
          value={String(activeClients.length)}
        />
        <StatCard
          detail="Across design, launch, and care plans"
          icon="projects"
          title="Projects in progress"
          value={String(projectsInProgress)}
        />
        <StatCard
          detail="Scheduled over the next two weeks"
          icon="meetings"
          title="Upcoming meetings"
          value={String(meetings.length)}
        />
        <StatCard
          detail="Expected recurring retainers"
          icon="payments"
          title="Payments to receive"
          value={
            settings.showRevenue
              ? formatCurrency(paymentsToReceive, settings.defaultCurrency)
              : "Hidden"
          }
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base text-white">Urgent Tasks</CardTitle>
              <p className="mt-1 text-xs text-zinc-500">High-pressure work that needs eyes first.</p>
            </div>
            <CircleAlert className="size-5 text-rose-300" />
          </CardHeader>
          <CardContent className="space-y-3">
            {urgentTasks.length > 0 ? (
              urgentTasks.map((task) => (
                <Link
                  className="block rounded-md border border-white/10 bg-black/20 p-4 transition-colors hover:bg-white/[0.045]"
                  href="/tasks"
                  key={task.id}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-white">{task.title}</h3>
                      <p className="mt-1 text-xs text-zinc-500">
                        {getClientName(clients, task.clientId)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <Badge
                        className="border-white/10 bg-white/[0.04] text-zinc-300"
                        variant="outline"
                      >
                        {taskPriorityLabels[task.priority]}
                      </Badge>
                      <Badge
                        className={dueDateStyles[getDueDateUrgency(task.dueDate)]}
                        variant="outline"
                      >
                        {getDueDateLabel(task.dueDate)}
                      </Badge>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{task.description}</p>
                </Link>
              ))
            ) : (
              <div className="rounded-md border border-dashed border-white/10 bg-black/10 p-5 text-sm leading-6 text-zinc-500">
                No overdue, due-soon, or high-priority tasks need attention.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base text-white">Upcoming Meetings</CardTitle>
              <p className="mt-1 text-xs text-zinc-500">Your next calls at a glance.</p>
            </div>
            <CalendarClock className="accent-text size-5" />
          </CardHeader>
          <CardContent className="space-y-3">
            {meetings.slice(0, 3).map((meeting) => (
              <div className="rounded-md border border-white/10 bg-black/20 p-4" key={meeting.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{meeting.title}</h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      {getClientName(clients, meeting.clientId)}
                    </p>
                  </div>
                  <Badge className="accent-badge" variant="outline">
                    {meeting.time}
                  </Badge>
                </div>
                <p className="mt-3 text-sm text-zinc-400">
                  {formatDate(meeting.date)} / {meeting.channel} / {meeting.duration}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">Recent Clients</h2>
            <p className="mt-1 text-sm text-zinc-500">A quick read on the accounts moving now.</p>
          </div>
          <Button asChild className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]" variant="outline">
            <Link href="/clients">View all</Link>
          </Button>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {clients.slice(0, 3).map((client) => (
            <ClientCard
              client={client}
              currency={settings.defaultCurrency}
              href="/clients"
              key={client.id}
              showRevenue={settings.showRevenue}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
