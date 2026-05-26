"use client";

import { ClientDetailDialog } from "@/components/clients/ClientDetailDialog";
import { ClientCard } from "@/components/clients/ClientCard";
import { ClientFormDialog } from "@/components/clients/ClientFormDialog";
import { Button } from "@/components/ui/button";
import { LocalToastViewport, useLocalToasts } from "@/components/ui/local-toast";
import {
  createClient,
  deleteClient,
  updateClient,
  type CreateClientInput,
} from "@/lib/actions";
import type { Client } from "@/lib/types";
import { useState } from "react";

type ClientsClientProps = {
  clients: Client[];
};

export function ClientsClient({ clients }: ClientsClientProps) {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const { pushToast, toasts } = useLocalToasts();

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
          <p className="text-xs uppercase text-cyan-300">Client Directory</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Clients</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Current accounts, paused projects, and promising leads in one persistent local view.
          </p>
        </div>
        <ClientFormDialog onCreate={handleCreateClient} />
      </header>
      {clients.length > 0 ? (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {clients.map((client) => (
            <ClientCard client={client} key={client.id} onClick={() => setSelectedClient(client)} />
          ))}
        </section>
      ) : (
        <div className="rounded-md border border-white/10 bg-white/[0.055] p-8 text-center backdrop-blur-xl">
          <p className="text-lg font-semibold text-white">No clients yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-400">
            Add your first client to start shaping the local workspace.
          </p>
          <div className="mt-5">
            <Button
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              variant="outline"
              onClick={() => pushToast("Use New Client to add one", "info")}
            >
              Ready for intake
            </Button>
          </div>
        </div>
      )}
      <ClientDetailDialog
        client={selectedClient}
        key={selectedClient?.id ?? "no-client-selected"}
        onDelete={handleDeleteClient}
        open={Boolean(selectedClient)}
        onOpenChange={(open) => !open && setSelectedClient(null)}
        onUpdate={handleUpdateClient}
      />
      <LocalToastViewport toasts={toasts} />
    </div>
  );
}
