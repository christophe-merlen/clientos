"use client";

import { CalendarClock, Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";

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
import type { Client, Meeting } from "@/lib/types";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-none border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

function meetingToForm(meeting: Meeting) {
  return {
    clientId: meeting.clientId,
    date: meeting.date,
    notes: meeting.notes,
    time: meeting.time,
    title: meeting.title,
  };
}

function getClientName(clients: Client[], clientId: string) {
  return clients.find((client) => client.id === clientId)?.businessName ?? "Client";
}

type MeetingDetailDialogProps = {
  clients: Client[];
  meeting: Meeting | null;
  onDelete: (meetingId: string) => void | Promise<void>;
  onOpenChange: (open: boolean) => void;
  onUpdate: (meeting: Meeting) => void | Promise<void>;
  open: boolean;
};

export function MeetingDetailDialog({
  clients,
  meeting,
  onDelete,
  onOpenChange,
  onUpdate,
  open,
}: MeetingDetailDialogProps) {
  const [editing, setEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [form, setForm] = useState(() => (meeting ? meetingToForm(meeting) : null));

  if (!meeting || !form) return null;
  const activeMeeting = meeting;

  function updateField(field: keyof NonNullable<typeof form>, value: string) {
    setForm((current) => (current ? { ...current, [field]: value } : current));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;
    const draft = form;

    await onUpdate({
      ...activeMeeting,
      clientId: draft.clientId,
      date: draft.date,
      notes: draft.notes.trim(),
      time: draft.time,
      title: draft.title.trim(),
    });
    setEditing(false);
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-xl">
          {editing ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <DialogHeader>
                <DialogTitle className="text-xl text-white">Edit Meeting</DialogTitle>
                <DialogDescription>Update this meeting in the local SQLite workspace.</DialogDescription>
              </DialogHeader>

              <label className={fieldClass}>
                <span className={labelClass}>Title</span>
                <Input
                  required
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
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
                />
              </label>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                  onClick={() => {
                    setForm(meetingToForm(activeMeeting));
                    setEditing(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
                  Save Meeting
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20">
                    <CalendarClock className="size-5" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl text-white">{meeting.title}</DialogTitle>
                    <p className="mt-1 text-sm text-zinc-400">
                      {getClientName(clients, meeting.clientId)}
                    </p>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Date</p>
                  <p className="mt-1 text-sm font-semibold text-white">{meeting.date}</p>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Time</p>
                  <p className="mt-1 text-sm font-semibold text-white">{meeting.time}</p>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Channel</p>
                  <p className="mt-1 text-sm font-semibold text-white">{meeting.channel}</p>
                </div>
              </div>

              <div className="rounded-md border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase text-zinc-500">Notes</p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{meeting.notes}</p>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="mr-auto border-rose-300/20 bg-rose-300/10 text-rose-100 hover:bg-rose-300/15"
                  onClick={() => setConfirmOpen(true)}
                >
                  <Trash2 className="size-4" />
                  Delete Meeting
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
                  Edit Meeting
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base text-white">Delete meeting?</DialogTitle>
            <DialogDescription>
              This removes the meeting from local SQLite.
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
                await onDelete(activeMeeting.id);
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
