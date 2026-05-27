"use client";

import { motion } from "framer-motion";
import { Building2, CalendarDays, CircleAlert, CircleCheck, Clock, Trash2 } from "lucide-react";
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
import {
  taskPriorityLabels,
  taskPriorityOptions,
  taskStatusOptions,
  type Client,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from "@/lib/types";
import {
  getDueDateLabel,
  getDueDateUrgency,
  sortTasksByOperationalPriority,
  type DueDateUrgency,
} from "@/lib/task-utils";
import { cn } from "@/lib/utils";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-md border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

const priorityStyles: Record<TaskPriority, string> = {
  urgent: "border-rose-300/25 bg-rose-300/10 text-rose-100",
  high: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  medium: "accent-badge",
  low: "border-zinc-500/25 bg-zinc-500/10 text-zinc-300",
};

const columnStyles: Record<TaskStatus, string> = {
  "to-start": "task-column-accent",
  "in-progress": "bg-gradient-to-b from-blue-300/10 to-white/[0.035]",
  completed: "bg-gradient-to-b from-emerald-300/10 to-white/[0.035]",
};

const dueDateStyles: Record<DueDateUrgency, string> = {
  overdue: "border-rose-300/25 bg-rose-300/10 text-rose-100",
  today: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  upcoming: "accent-badge",
  none: "border-zinc-500/25 bg-zinc-500/10 text-zinc-300",
};

const columnEmptyCopy: Record<TaskStatus, string> = {
  "to-start": "No queued work matches these filters.",
  "in-progress": "Nothing is actively moving right now.",
  completed: "Completed work will collect here.",
};

const quickStatusActions: { status: TaskStatus; label: string }[] = [
  { status: "to-start", label: "Move to To Start" },
  { status: "in-progress", label: "Move to In Progress" },
  { status: "completed", label: "Mark Completed" },
];

function getClientName(clients: Client[], clientId: string) {
  return clients.find((client) => client.id === clientId)?.businessName ?? "Client";
}

function getClient(clients: Client[], clientId: string) {
  return clients.find((client) => client.id === clientId) ?? null;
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
  const selectedClient = selectedTask ? getClient(clients, selectedTask.clientId) : null;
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
        {taskStatusOptions.map((column) => {
          const columnTasks = sortTasksByOperationalPriority(
            tasks.filter((task) => task.status === column.value)
          );

          return (
            <section
              className={cn(
                "min-h-[420px] rounded-md border border-white/10 p-3 shadow-xl shadow-black/20 backdrop-blur-xl",
                columnStyles[column.value]
              )}
              key={column.value}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-white">{column.label}</h2>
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
                              <Clock className="accent-text size-4 shrink-0" />
                            )}
                          </div>
                          <p className="mt-3 text-sm leading-6 text-zinc-400">
                            {task.description}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <Badge
                              className="border-blue-300/20 bg-blue-300/10 text-blue-100"
                              variant="outline"
                            >
                              {getClientName(clients, task.clientId)}
                            </Badge>
                            <Badge
                              className={cn("border", priorityStyles[task.priority])}
                              variant="outline"
                            >
                              {taskPriorityLabels[task.priority]}
                            </Badge>
                            <Badge
                              className={cn(
                                "border",
                                dueDateStyles[getDueDateUrgency(task.dueDate)]
                              )}
                              variant="outline"
                            >
                              {getDueDateLabel(task.dueDate)}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="rounded-md border border-dashed border-white/10 bg-black/10 p-5 text-sm leading-6 text-zinc-500">
                  <p className="font-medium text-zinc-300">{column.label} is clear</p>
                  <p className="mt-1">{columnEmptyCopy[column.value]}</p>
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
                  Operational task linked to {getClientName(clients, selectedTask.clientId)}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap gap-2">
                {quickStatusActions.map((action) => (
                  <Button
                    key={action.status}
                    type="button"
                    variant="outline"
                    className={cn(
                      "border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]",
                        form.status === action.status &&
                        "active-filter"
                    )}
                    disabled={form.status === action.status}
                    onClick={() => updateSelectedTaskStatus(action.status)}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Linked client</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Building2 className="accent-text size-4" />
                    <span className="truncate text-sm font-semibold text-white">
                      {selectedClient?.businessName ?? "Client"}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-zinc-500">
                    {selectedClient?.contactName ?? "No contact"}
                  </p>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Priority</p>
                  <Badge
                    className={cn("mt-2 border", priorityStyles[form.priority])}
                    variant="outline"
                  >
                    {taskPriorityLabels[form.priority]}
                  </Badge>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Due date</p>
                  <Badge
                    className={cn(
                      "mt-2 border",
                      dueDateStyles[getDueDateUrgency(form.dueDate)]
                    )}
                    variant="outline"
                  >
                    <CalendarDays className="mr-1 size-3.5" />
                    {getDueDateLabel(form.dueDate)}
                  </Badge>
                </div>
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
                    {taskStatusOptions.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Priority</span>
                  <select
                    className={selectClass}
                    value={form.priority}
                    onChange={(event) => updateField("priority", event.target.value as TaskPriority)}
                  >
                    {taskPriorityOptions.map((priority) => (
                      <option key={priority.value} value={priority.value}>
                        {priority.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Due date</span>
                  <Input
                    type="date"
                    value={form.dueDate}
                    onChange={(event) => updateField("dueDate", event.target.value)}
                  />
                </label>
              </div>

              <div className="rounded-md border border-white/10 bg-black/20 p-3">
                <p className="text-xs text-zinc-500">Current urgency</p>
                <Badge
                  className={cn("mt-1 border", dueDateStyles[getDueDateUrgency(form.dueDate)])}
                  variant="outline"
                >
                  {getDueDateLabel(form.dueDate)}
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
                <Button type="submit">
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
