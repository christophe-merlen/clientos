"use client";

import { BadgeCheck, Mail, Phone, Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Client, ClientStatus } from "@/lib/types";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-none border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value);
}

function clientToForm(client: Client) {
  return {
    businessName: client.businessName,
    contactName: client.contactName,
    currentProject: client.currentProject,
    email: client.email,
    industry: client.industry,
    monthlyFee: String(client.monthlyFee),
    nextMilestone: client.nextMilestone,
    notes: client.notes,
    package: client.package,
    phone: client.phone,
    price: String(client.projectPrice),
    status: client.status,
  };
}

type ClientDetailDialogProps = {
  client: Client | null;
  open: boolean;
  onDelete: (clientId: string) => void | Promise<void>;
  onOpenChange: (open: boolean) => void;
  onUpdate: (client: Client) => void | Promise<void>;
};

export function ClientDetailDialog({
  client,
  open,
  onDelete,
  onOpenChange,
  onUpdate,
}: ClientDetailDialogProps) {
  const [editing, setEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [form, setForm] = useState(() => (client ? clientToForm(client) : null));

  if (!client || !form) return null;
  const activeClient = client;

  function updateField(field: keyof NonNullable<typeof form>, value: string) {
    setForm((current) => (current ? { ...current, [field]: value } : current));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;
    const draft = form;

    await onUpdate({
      ...activeClient,
      businessName: draft.businessName.trim(),
      contactName: draft.contactName.trim(),
      currentProject: draft.currentProject.trim(),
      email: draft.email.trim(),
      industry: draft.industry.trim(),
      monthlyFee: Number(draft.monthlyFee) || 0,
      nextMilestone: draft.nextMilestone.trim(),
      notes: draft.notes.trim(),
      package: draft.package.trim(),
      phone: draft.phone.trim(),
      projectPrice: Number(draft.price) || 0,
      status: draft.status,
    });
    setEditing(false);
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-2xl">
          {editing ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <DialogHeader>
                <DialogTitle className="text-xl text-white">Edit Client</DialogTitle>
                <DialogDescription>Update this client in the local SQLite workspace.</DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className={fieldClass}>
                  <span className={labelClass}>Business name</span>
                  <Input
                    required
                    value={form.businessName}
                    onChange={(event) => updateField("businessName", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Contact name</span>
                  <Input
                    required
                    value={form.contactName}
                    onChange={(event) => updateField("contactName", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Email</span>
                  <Input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField("email", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Phone</span>
                  <Input
                    value={form.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Status</span>
                  <select
                    className={selectClass}
                    value={form.status}
                    onChange={(event) => updateField("status", event.target.value as ClientStatus)}
                  >
                    <option value="active">Active</option>
                    <option value="launching">Launching</option>
                    <option value="lead">Lead</option>
                    <option value="paused">Paused</option>
                  </select>
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Package</span>
                  <Input
                    required
                    value={form.package}
                    onChange={(event) => updateField("package", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Price</span>
                  <Input
                    min="0"
                    type="number"
                    value={form.price}
                    onChange={(event) => updateField("price", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Monthly fee</span>
                  <Input
                    min="0"
                    type="number"
                    value={form.monthlyFee}
                    onChange={(event) => updateField("monthlyFee", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Industry</span>
                  <Input
                    value={form.industry}
                    onChange={(event) => updateField("industry", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Next milestone</span>
                  <Input
                    value={form.nextMilestone}
                    onChange={(event) => updateField("nextMilestone", event.target.value)}
                  />
                </label>
              </div>

              <label className={fieldClass}>
                <span className={labelClass}>Current project</span>
                <Input
                  value={form.currentProject}
                  onChange={(event) => updateField("currentProject", event.target.value)}
                />
              </label>
              <label className={fieldClass}>
                <span className={labelClass}>Notes</span>
                <Textarea
                  required
                  value={form.notes}
                  onChange={(event) => updateField("notes", event.target.value)}
                />
              </label>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                  onClick={() => {
                    setForm(clientToForm(activeClient));
                    setEditing(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
                  Save Client
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20">
                    <BadgeCheck className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <DialogTitle className="text-xl text-white">{client.businessName}</DialogTitle>
                    <p className="mt-1 text-sm text-zinc-400">{client.contactName}</p>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Package</p>
                  <p className="mt-1 text-sm font-semibold text-white">{client.package}</p>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Status</p>
                  <Badge
                    className="mt-1 border-cyan-300/20 bg-cyan-300/10 text-cyan-100"
                    variant="outline"
                  >
                    {client.status}
                  </Badge>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Project price</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {formatCurrency(client.projectPrice)}
                  </p>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Monthly fee</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {client.monthlyFee > 0 ? formatCurrency(client.monthlyFee) : "Paused"}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.035] p-3 text-sm text-zinc-300">
                  <Mail className="size-4 text-cyan-300" />
                  <span className="truncate">{client.email}</span>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.035] p-3 text-sm text-zinc-300">
                  <Phone className="size-4 text-cyan-300" />
                  <span>{client.phone || "No phone added"}</span>
                </div>
              </div>

              <div className="rounded-md border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase text-zinc-500">Notes</p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{client.notes}</p>
              </div>

              <div className="rounded-md border border-white/10 bg-white/[0.035] p-4">
                <p className="text-xs uppercase text-zinc-500">Current project</p>
                <p className="mt-2 text-sm text-zinc-200">{client.currentProject}</p>
                <p className="mt-3 text-xs uppercase text-zinc-500">Next milestone</p>
                <p className="mt-2 text-sm text-zinc-200">{client.nextMilestone}</p>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="mr-auto border-rose-300/20 bg-rose-300/10 text-rose-100 hover:bg-rose-300/15"
                  onClick={() => setConfirmOpen(true)}
                >
                  <Trash2 className="size-4" />
                  Delete Client
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                  onClick={() => onOpenChange(false)}
                >
                  Close
                </Button>
                <Button
                  type="button"
                  className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"
                  onClick={() => setEditing(true)}
                >
                  Edit Client
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base text-white">Delete client?</DialogTitle>
            <DialogDescription>
              This removes {activeClient.businessName} and related local records from SQLite.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-rose-300 text-slate-950 hover:bg-rose-200"
              onClick={async () => {
                await onDelete(activeClient.id);
                setConfirmOpen(false);
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
