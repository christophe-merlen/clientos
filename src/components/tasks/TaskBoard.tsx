"use client";

import { motion } from "framer-motion";
import { CircleAlert, CircleCheck, Clock, Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import type { Client, Task, TaskPriority, TaskStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-none border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

const priorityStyles: Record<TaskPriority, string> = {
  urgent: "border-rose-300/25 bg-rose-300/10 text-rose-100",
  high: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  medium: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
  low: "border-zinc-500/25 bg-zinc-500/10 text-zinc-300",
};

const columnStyles: Record<TaskStatus, string> = {
  "to-start": "from-cyan-300/10",
  "in-progress": "from-blue-300/10",
  completed: "from-emerald-300/10",
};

const taskColumns: { id: TaskStatus; title: string }[] = [
  { id: "to-start", title: "To Start" },
  { id: "in-progress", title: "In Progress" },
  { id: "completed", title: "Completed" },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
  }).format(new Date(`${date}T12:00:00`));
}

function getClientName(clients: Client[], clientId: string) {
  return clients.find((client) => client.id === clientId)?.businessName ?? "Client";
}

function taskToForm(task: Task) {
  return {
    description: task.description,
    dueDate: task.dueDate,
    priority: task.priority,
    status: task.status,
    title: task.title,
  };
}

type TaskBoardProps = {
  clients: Client[];
  onTaskChange: (task: Task) => void | Promise<void>;
  onTaskDelete: (taskId: string) => void | Promise<void>;
  tasks: Task[];
};

export function TaskBoard({ tasks, clients, onTaskChange, onTaskDelete }: TaskBoardProps) {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const selectedTask = tasks.find((task) => task.id === selectedTaskId) ?? null;
  const [form, setForm] = useState<ReturnType<typeof taskToForm> | null>(null);

  function updateField(field: keyof NonNullable<typeof form>, value: string) {
    setForm((current) => (current ? { ...current, [field]: value } : current));
  }

  async function updateSelectedTaskStatus(status: TaskStatus) {
    if (!selectedTask) return;
    setForm((current) => (current ? { ...current, status } : current));
    await onTaskChange({ ...selectedTask, status });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedTask || !form) return;

    await onTaskChange({
      ...selectedTask,
      description: form.description.trim(),
      dueDate: form.dueDate,
      priority: form.priority,
      status: form.status,
      title: form.title.trim(),
    });
  }

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        {taskColumns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id);

          return (
            <section
              className={cn(
                "min-h-[420px] rounded-md border border-white/10 bg-gradient-to-b to-white/[0.035] p-3 backdrop-blur-xl",
                columnStyles[column.id]
              )}
              key={column.id}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-white">{column.title}</h2>
                  <p className="mt-1 text-xs text-zinc-500">{columnTasks.length} tasks</p>
                </div>
                <Badge className="border-white/10 bg-white/[0.04] text-zinc-300" variant="outline">
                  {columnTasks.length}
                </Badge>
              </div>

              {columnTasks.length > 0 ? (
                <div className="space-y-3">
                  {columnTasks.map((task) => (
                    <motion.button
                      className="block w-full text-left"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      key={task.id}
                      type="button"
                      onClick={() => {
                        setConfirmOpen(false);
                        setForm(taskToForm(task));
                        setSelectedTaskId(task.id);
                      }}
                    >
                      <Card className="rounded-md border border-white/10 bg-[#08111f]/85 shadow-lg shadow-black/20 transition-colors hover:bg-[#0b1527]">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold leading-5 text-white">
                                {task.title}
                              </h3>
                              <p className="mt-1 text-xs text-zinc-500">
                                {getClientName(clients, task.clientId)}
                              </p>
                            </div>
                            {task.status === "completed" ? (
                              <CircleCheck className="size-4 shrink-0 text-emerald-300" />
                            ) : task.priority === "urgent" ? (
                              <CircleAlert className="size-4 shrink-0 text-rose-300" />
                            ) : (
                              <Clock className="size-4 shrink-0 text-cyan-300" />
                            )}
                          </div>
                          <p className="mt-3 text-sm leading-6 text-zinc-400">
                            {task.description}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <Badge
                              className={cn("border", priorityStyles[task.priority])}
                              variant="outline"
                            >
                              {task.priority}
                            </Badge>
                            <Badge
                              className="border-white/10 bg-white/[0.04] text-zinc-300"
                              variant="outline"
                            >
                              Due {formatDate(task.dueDate)}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="rounded-md border border-dashed border-white/10 bg-black/10 p-5 text-sm text-zinc-500">
                  No tasks here yet.
                </div>
              )}
            </section>
          );
        })}
      </div>

      <Dialog open={Boolean(selectedTask)} onOpenChange={(open) => !open && setSelectedTaskId(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-2xl">
          {selectedTask && form && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <DialogHeader>
                <DialogTitle className="text-xl text-white">{selectedTask.title}</DialogTitle>
                <DialogDescription>
                  Linked to {getClientName(clients, selectedTask.clientId)}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap gap-2">
                {taskColumns.map((column) => (
                  <Button
                    key={column.id}
                    type="button"
                    variant="outline"
                    className={cn(
                      "border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]",
                      form.status === column.id &&
                        "border-cyan-300/25 bg-cyan-300/10 text-cyan-100"
                    )}
                    onClick={() => updateSelectedTaskStatus(column.id)}
                  >
                    {column.title}
                  </Button>
                ))}
              </div>

              <label className={fieldClass}>
                <span className={labelClass}>Title</span>
                <Input
                  required
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                />
              </label>

              <label className={fieldClass}>
                <span className={labelClass}>Description</span>
                <Textarea
                  required
                  value={form.description}
                  onChange={(event) => updateField("description", event.target.value)}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-3">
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
                  <span className={labelClass}>Due date</span>
                  <Input
                    required
                    type="date"
                    value={form.dueDate}
                    onChange={(event) => updateField("dueDate", event.target.value)}
                  />
                </label>
              </div>

              <div className="rounded-md border border-white/10 bg-black/20 p-3">
                <p className="text-xs text-zinc-500">Current priority</p>
                <Badge
                  className={cn("mt-1 border", priorityStyles[form.priority])}
                  variant="outline"
                >
                  {form.priority}
                </Badge>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="mr-auto border-rose-300/20 bg-rose-300/10 text-rose-100 hover:bg-rose-300/15"
                  onClick={() => setConfirmOpen(true)}
                >
                  <Trash2 className="size-4" />
                  Delete Task
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                  onClick={() => setSelectedTaskId(null)}
                >
                  Close
                </Button>
                <Button type="submit" className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
                  Save Task
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base text-white">Delete task?</DialogTitle>
            <DialogDescription>
              This removes the selected task from local SQLite.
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
                if (selectedTask) await onTaskDelete(selectedTask.id);
                setConfirmOpen(false);
                setSelectedTaskId(null);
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
