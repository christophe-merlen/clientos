"use client";

import { Plus } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { clientStatusOptions, type Client, type ClientStatus } from "@/lib/types";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-md border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

const initialForm = {
  businessName: "",
  contactName: "",
  email: "",
  phone: "",
  status: "lead" as ClientStatus,
  package: "",
  price: "",
  monthlyFee: "",
  notes: "",
};

type ClientFormDialogProps = {
  defaults?: {
    monthlyFee: number;
    packageName: string;
    projectPrice: number;
  };
  onCreate: (client: Omit<Client, "id">) => void | Promise<void>;
};

function getInitialForm(defaults?: ClientFormDialogProps["defaults"]) {
  return {
    ...initialForm,
    package: defaults?.packageName ?? "",
    price: defaults ? String(defaults.projectPrice) : "",
    monthlyFee: defaults ? String(defaults.monthlyFee) : "",
  };
}

export function ClientFormDialog({ defaults, onCreate }: ClientFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(() => getInitialForm(defaults));

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const client: Omit<Client, "id"> = {
      businessName: form.businessName.trim(),
      contactName: form.contactName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      status: form.status,
      package: form.package.trim(),
      projectPrice: Number(form.price) || 0,
      monthlyFee: Number(form.monthlyFee) || 0,
      notes: form.notes.trim(),
      industry: "New client",
      currentProject: form.package.trim() || "Project intake",
      nextMilestone: "Kickoff",
    };

    await onCreate(client);
    setForm(getInitialForm(defaults));
    setOpen(false);
  }

  return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" />
          New Client
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="text-base text-white">New Client</DialogTitle>
            <DialogDescription>
              Add a client to the local SQLite workspace.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={fieldClass}>
              <span className={labelClass}>Business name</span>
              <Input
                required
                value={form.businessName}
                onChange={(event) => updateField("businessName", event.target.value)}
                placeholder="Northline Studio"
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Contact name</span>
              <Input
                required
                value={form.contactName}
                onChange={(event) => updateField("contactName", event.target.value)}
                placeholder="Maya Patel"
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Email</span>
              <Input
                required
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="client@example.com"
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Phone</span>
              <Input
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="(555) 010-2000"
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Status</span>
              <select
                className={selectClass}
                value={form.status}
                onChange={(event) => updateField("status", event.target.value as ClientStatus)}
              >
                {clientStatusOptions.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Package</span>
              <Input
                required
                value={form.package}
                onChange={(event) => updateField("package", event.target.value)}
                placeholder="Brand Site Sprint"
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Price</span>
              <Input
                min="0"
                type="number"
                value={form.price}
                onChange={(event) => updateField("price", event.target.value)}
                placeholder="4800"
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Monthly fee</span>
              <Input
                min="0"
                type="number"
                value={form.monthlyFee}
                onChange={(event) => updateField("monthlyFee", event.target.value)}
                placeholder="450"
              />
            </label>
          </div>

          <label className={fieldClass}>
            <span className={labelClass}>Notes</span>
            <Textarea
              required
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="Project context, preferences, next steps..."
            />
          </label>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Client
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
