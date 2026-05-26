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
import type { Client, Task, TaskPriority, TaskStatus } from "@/lib/types";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-none border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

const initialForm = {
  title: "",
  description: "",
  status: "to-start" as TaskStatus,
  priority: "medium" as TaskPriority,
  clientId: "",
  dueDate: "",
};

type TaskFormDialogProps = {
  clients: Client[];
  onCreate: (task: Omit<Task, "id">) => void | Promise<void>;
};

export function TaskFormDialog({ clients, onCreate }: TaskFormDialogProps) {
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

    const task: Omit<Task, "id"> = {
      clientId: form.clientId,
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate,
    };

    await onCreate(task);
    setForm({ ...initialForm, clientId: clients[0]?.id ?? "" });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
          <Plus className="size-4" />
          New Task
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="text-base text-white">New Task</DialogTitle>
            <DialogDescription>
              Add a persisted local task and drop it directly into the right Kanban column.
            </DialogDescription>
          </DialogHeader>

          <label className={fieldClass}>
            <span className={labelClass}>Title</span>
            <Input
              required
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="Run final mobile QA"
            />
          </label>

          <label className={fieldClass}>
            <span className={labelClass}>Description</span>
            <Textarea
              required
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="What needs to happen?"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={fieldClass}>
              <span className={labelClass}>Status</span>
              <select
                className={selectClass}
                value={form.status}
                onChange={(event) => updateField("status", event.target.value as TaskStatus)}
              >
                <option value="to-start">To Start</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Priority</span>
              <select
                className={selectClass}
                value={form.priority}
                onChange={(event) => updateField("priority", event.target.value as TaskPriority)}
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </label>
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
              <span className={labelClass}>Due date</span>
              <Input
                required
                type="date"
                value={form.dueDate}
                onChange={(event) => updateField("dueDate", event.target.value)}
              />
            </label>
          </div>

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
              Add Task
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
