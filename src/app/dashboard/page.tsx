import Link from "next/link";
import { ArrowUpRight, CalendarClock, CircleAlert } from "lucide-react";

import { ClientCard } from "@/components/clients/ClientCard";
import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClientName, getClients, getMeetings, getTasks } from "@/lib/data";

export const dynamic = "force-dynamic";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(new Date(`${date}T12:00:00`));
}

export default async function DashboardPage() {
  const [clients, tasks, meetings] = await Promise.all([
    getClients(),
    getTasks(),
    getMeetings(),
  ]);
  const activeClients = clients.filter((client) => client.status === "active" || client.status === "launching");
  const projectsInProgress = clients.filter((client) => client.status !== "paused").length;
  const urgentTasks = tasks.filter((task) => task.priority === "urgent" && task.status !== "completed");
  const paymentsToReceive = activeClients.reduce((total, client) => total + client.monthlyFee, 0);

  return (
    <div className="space-y-6">
      <section className="min-w-0 overflow-hidden rounded-md border border-white/10 bg-[linear-gradient(120deg,rgba(14,165,233,0.18),rgba(255,255,255,0.055),rgba(20,184,166,0.1))] p-5 shadow-2xl shadow-black/25 backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Badge className="border-cyan-300/20 bg-cyan-300/10 text-cyan-100" variant="outline">
              ClientOS V2
            </Badge>
            <h1 className="mt-4 max-w-full text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Welcome back, your client cockpit is live.
            </h1>
            <p className="mt-3 max-w-full text-sm leading-6 text-zinc-300 sm:max-w-2xl">
              Track projects, meetings, tasks, and recurring revenue from one calm private workspace.
            </p>
          </div>
          <Button asChild className="w-fit bg-cyan-300 text-slate-950 hover:bg-cyan-200" size="lg">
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
          value={formatCurrency(paymentsToReceive)}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl">
          <CardHeader className="flex-row items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base text-white">Urgent Tasks</CardTitle>
              <p className="mt-1 text-xs text-zinc-500">High-pressure work that needs eyes first.</p>
            </div>
            <CircleAlert className="size-5 text-rose-300" />
          </CardHeader>
          <CardContent className="space-y-3">
            {urgentTasks.map((task) => (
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
                  <Badge className="border-rose-300/20 bg-rose-300/10 text-rose-100" variant="outline">
                    {formatDate(task.dueDate)}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{task.description}</p>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl">
          <CardHeader className="flex-row items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base text-white">Upcoming Meetings</CardTitle>
              <p className="mt-1 text-xs text-zinc-500">Your next calls at a glance.</p>
            </div>
            <CalendarClock className="size-5 text-cyan-300" />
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
                  <Badge className="border-cyan-300/20 bg-cyan-300/10 text-cyan-100" variant="outline">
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
            <ClientCard client={client} href="/clients" key={client.id} />
          ))}
        </div>
      </section>
    </div>
  );
}
