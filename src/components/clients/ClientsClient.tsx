"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { ClientCard } from "@/components/clients/ClientCard";
import { ClientDetailDialog } from "@/components/clients/ClientDetailDialog";
import { ClientFormDialog } from "@/components/clients/ClientFormDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LocalToastViewport, useLocalToasts } from "@/components/ui/local-toast";
import {
  createClient,
  deleteClient,
  updateClient,
  updateClientStatus,
  type CreateClientInput,
} from "@/lib/actions";
import { formatCurrency } from "@/lib/currency";
import {
  clientStatusLabels,
  clientStatusOptions,
  type AppSettings,
  type Client,
  type ClientStatus,
} from "@/lib/types";
import { cn } from "@/lib/utils";

type ClientsClientProps = {
  clients: Client[];
  settings: AppSettings;
};

type StatusFilter = "all" | ClientStatus;

const pipelineLeadStatuses: ClientStatus[] = [
  "lead",
  "contacted",
  "discovery-call",
  "proposal-sent",
];

function PipelineSummaryCard({
  detail,
  label,
  value,
}: {
  detail: string;
  label: string;
  value: string;
}) {
  return (
    <Card className="rounded-md border border-white/10 bg-white/[0.055] shadow-xl shadow-black/20 backdrop-blur-xl">
      <CardContent className="p-4">
        <p className="text-xs uppercase text-zinc-500">{label}</p>
        <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
        <p className="mt-2 text-xs leading-5 text-zinc-500">{detail}</p>
      </CardContent>
    </Card>
  );
}

export function ClientsClient({ clients, settings }: ClientsClientProps) {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { pushToast, toasts } = useLocalToasts();

  const filteredClients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return clients.filter((client) => {
      const matchesStatus = statusFilter === "all" || client.status === statusFilter;
      const matchesSearch =
        !query ||
        [client.businessName, client.contactName, client.email]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [clients, searchQuery, statusFilter]);

  const totalLeads = clients.filter((client) =>
    pipelineLeadStatuses.includes(client.status)
  ).length;
  const proposalsSent = clients.filter((client) => client.status === "proposal-sent").length;
  const wonClients = clients.filter((client) => client.status === "won").length;
  const activeProjects = clients.filter((client) => client.status === "active-project").length;
  const estimatedRevenue = clients
    .filter((client) => client.status !== "lost")
    .reduce((total, client) => total + client.projectPrice, 0);

  async function handleCreateClient(client: CreateClientInput) {
    try {
      await createClient(client);
      pushToast("Client added", "success");
    } catch {
      pushToast("Could not add client", "danger");
    }
  }

  async function handleUpdateClient(client: Client) {
    try {
      await updateClient(client);
      setSelectedClient(client);
      pushToast("Client updated", "success");
    } catch {
      pushToast("Could not update client", "danger");
    }
  }

  async function handleUpdateClientStatus(client: Client, status: ClientStatus) {
    try {
      await updateClientStatus(client.id, status);
      setSelectedClient({ ...client, status });
      pushToast(`Marked ${clientStatusLabels[status]}`, "success");
    } catch {
      pushToast("Could not update status", "danger");
    }
  }

  async function handleDeleteClient(clientId: string) {
    try {
      await deleteClient(clientId);
      setSelectedClient(null);
      pushToast("Client deleted", "danger");
    } catch {
      pushToast("Could not delete client", "danger");
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="accent-text text-xs uppercase">Sales Pipeline</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Clients</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Track leads from first contact through proposals, wins, active projects, and completed work.
          </p>
        </div>
        <ClientFormDialog
          defaults={{
            monthlyFee: settings.defaultMonthlyMaintenanceFee,
            packageName: settings.defaultPackageName,
            projectPrice: settings.defaultProjectPrice,
          }}
          onCreate={handleCreateClient}
        />
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <PipelineSummaryCard
          detail="Lead through proposal stages"
          label="Total leads"
          value={String(totalLeads)}
        />
        <PipelineSummaryCard
          detail="Currently waiting on a decision"
          label="Proposals sent"
          value={String(proposalsSent)}
        />
        <PipelineSummaryCard
          detail="Closed but not necessarily started"
          label="Won clients"
          value={String(wonClients)}
        />
        <PipelineSummaryCard
          detail="Projects currently being delivered"
          label="Active projects"
          value={String(activeProjects)}
        />
        <PipelineSummaryCard
          detail="All non-lost opportunity value"
          label="Estimated revenue"
          value={
            settings.showRevenue
              ? formatCurrency(estimatedRevenue, settings.defaultCurrency)
              : "Hidden"
          }
        />
      </section>

      <section className="rounded-md border border-white/10 bg-white/[0.055] p-4 shadow-xl shadow-black/20 backdrop-blur-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button
              className={cn(
                "border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]",
                statusFilter === "all" && "active-filter"
              )}
              type="button"
              variant="outline"
              onClick={() => setStatusFilter("all")}
            >
              All
              <Badge className="ml-1 border-white/10 bg-black/20 text-zinc-400" variant="outline">
                {clients.length}
              </Badge>
            </Button>
            {clientStatusOptions.map((status) => {
              const count = clients.filter((client) => client.status === status.value).length;

              return (
                <Button
                  className={cn(
                    "border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]",
                    statusFilter === status.value && "active-filter"
                  )}
                  key={status.value}
                  type="button"
                  variant="outline"
                  onClick={() => setStatusFilter(status.value)}
                >
                  {status.label}
                  <Badge className="ml-1 border-white/10 bg-black/20 text-zinc-400" variant="outline">
                    {count}
                  </Badge>
                </Button>
              );
            })}
          </div>

          <label className="relative block w-full xl:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
            <Input
              className="pl-9"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search business or contact"
            />
          </label>
        </div>
      </section>

      {filteredClients.length > 0 ? (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredClients.map((client) => (
            <ClientCard
              client={client}
              currency={settings.defaultCurrency}
              key={client.id}
              onClick={() => setSelectedClient(client)}
              showRevenue={settings.showRevenue}
            />
          ))}
        </section>
      ) : (
        <div className="rounded-md border border-white/10 bg-white/[0.055] p-8 text-center backdrop-blur-xl">
          <p className="text-lg font-semibold text-white">No clients match this view</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-400">
            Adjust the status filter or search query to widen the pipeline view.
          </p>
          <div className="mt-5">
            <Button
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              variant="outline"
              onClick={() => {
                setStatusFilter("all");
                setSearchQuery("");
              }}
            >
              Reset filters
            </Button>
          </div>
        </div>
      )}
      <ClientDetailDialog
        client={selectedClient}
        currency={settings.defaultCurrency}
        key={selectedClient?.id ?? "no-client-selected"}
        onDelete={handleDeleteClient}
        onStatusChange={handleUpdateClientStatus}
        open={Boolean(selectedClient)}
        onOpenChange={(open) => !open && setSelectedClient(null)}
        onUpdate={handleUpdateClient}
        showRevenue={settings.showRevenue}
      />
      <LocalToastViewport toasts={toasts} />
    </div>
  );
}
