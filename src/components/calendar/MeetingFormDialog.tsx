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
import type { Client, Meeting } from "@/lib/types";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-none border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

const initialForm = {
  title: "",
  date: "",
  time: "",
  clientId: "",
  notes: "",
};

type MeetingFormDialogProps = {
  clients: Client[];
  onCreate: (meeting: Omit<Meeting, "id">) => void | Promise<void>;
};

export function MeetingFormDialog({ clients, onCreate }: MeetingFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    ...initialForm,
    clientId: clients[0]?.id ?? "",
  });

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const meeting: Omit<Meeting, "id"> = {
      clientId: form.clientId,
      title: form.title.trim(),
      date: form.date,
      time: form.time,
      duration: "30 min",
      channel: "Zoom",
      notes: form.notes.trim(),
    };

    await onCreate(meeting);
    setForm({ ...initialForm, clientId: clients[0]?.id ?? "" });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
          <Plus className="size-4" />
          New Meeting
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="text-base text-white">New Meeting</DialogTitle>
            <DialogDescription>
              Add a local SQLite meeting. Channel defaults to Zoom for now.
            </DialogDescription>
          </DialogHeader>

          <label className={fieldClass}>
            <span className={labelClass}>Title</span>
            <Input
              required
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="Homepage direction review"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={fieldClass}>
              <span className={labelClass}>Date</span>
              <Input
                required
                type="date"
                value={form.date}
                onChange={(event) => updateField("date", event.target.value)}
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Time</span>
              <Input
                required
                type="time"
                value={form.time}
                onChange={(event) => updateField("time", event.target.value)}
              />
            </label>
          </div>

          <label className={fieldClass}>
            <span className={labelClass}>Client</span>
            <select
              className={selectClass}
              required
              value={form.clientId}
              onChange={(event) => updateField("clientId", event.target.value)}
            >
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.businessName}
                </option>
              ))}
            </select>
          </label>

          <label className={fieldClass}>
            <span className={labelClass}>Notes</span>
            <Textarea
              required
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="What should be covered?"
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
            <Button type="submit" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
              Add Meeting
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
