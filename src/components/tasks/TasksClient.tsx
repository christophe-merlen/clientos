"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { TaskBoard } from "@/components/tasks/TaskBoard";
import { TaskFormDialog } from "@/components/tasks/TaskFormDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LocalToastViewport, useLocalToasts } from "@/components/ui/local-toast";
import {
  createTask,
  deleteTask,
  updateTask,
  type CreateTaskInput,
} from "@/lib/actions";
import {
  taskPriorityOptions,
  taskStatusOptions,
  type Client,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from "@/lib/types";

type TasksClientProps = {
  clients: Client[];
  tasks: Task[];
};

type PriorityFilter = "all" | TaskPriority;
type StatusFilter = "all" | TaskStatus;

const selectClass =
  "h-9 rounded-md border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

export function TasksClient({ clients, tasks }: TasksClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [clientFilter, setClientFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const { pushToast, toasts } = useLocalToasts();

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        !query || [task.title, task.description].join(" ").toLowerCase().includes(query);
      const matchesClient = clientFilter === "all" || task.clientId === clientFilter;
      const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
      const matchesStatus = statusFilter === "all" || task.status === statusFilter;

      return matchesSearch && matchesClient && matchesPriority && matchesStatus;
    });
  }, [clientFilter, priorityFilter, searchQuery, statusFilter, tasks]);

  async function handleCreateTask(task: CreateTaskInput) {
    try {
      await createTask(task);
      pushToast("Task added", "success");
    } catch {
      pushToast("Could not add task", "danger");
    }
  }

  async function handleUpdateTask(task: Task) {
    try {
      await updateTask(task);
      pushToast("Task updated", "success");
    } catch {
      pushToast("Could not update task", "danger");
    }
  }

  async function handleDeleteTask(taskId: string) {
    try {
      await deleteTask(taskId);
      pushToast("Task deleted", "danger");
    } catch {
      pushToast("Could not delete task", "danger");
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="accent-text text-xs uppercase">Operational Board</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Tasks</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Filter, triage, and move client work through a persistent project board.
          </p>
        </div>
        <TaskFormDialog clients={clients} onCreate={handleCreateTask} />
      </header>

      <section className="rounded-md border border-white/10 bg-white/[0.055] p-4 shadow-xl shadow-black/20 backdrop-blur-xl">
        <div className="grid gap-3 lg:grid-cols-[minmax(220px,1fr)_180px_150px_150px_auto] lg:items-center">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
            <Input
              className="pl-9"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search title or description"
            />
          </label>

          <select
            className={selectClass}
            value={clientFilter}
            onChange={(event) => setClientFilter(event.target.value)}
          >
            <option value="all">All clients</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.businessName}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value as PriorityFilter)}
          >
            <option value="all">All priorities</option>
            {taskPriorityOptions.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
          >
            <option value="all">All statuses</option>
            {taskStatusOptions.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>

          <Button
            className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
            type="button"
            variant="outline"
            onClick={() => {
              setSearchQuery("");
              setClientFilter("all");
              setPriorityFilter("all");
              setStatusFilter("all");
            }}
          >
            Reset
          </Button>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>
      </section>

      {tasks.length > 0 ? (
        <TaskBoard
          tasks={filteredTasks}
          clients={clients}
          onTaskChange={handleUpdateTask}
          onTaskDelete={handleDeleteTask}
        />
      ) : (
        <div className="rounded-md border border-white/10 bg-white/[0.055] p-8 text-center backdrop-blur-xl">
          <p className="text-lg font-semibold text-white">No tasks yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-400">
            Add a task and it will appear in the right workflow column.
          </p>
          <div className="mt-5">
            <Button
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              variant="outline"
              onClick={() => pushToast("Use New Task to add one", "info")}
            >
              Board is clear
            </Button>
          </div>
        </div>
      )}
      <LocalToastViewport toasts={toasts} />
    </div>
  );
}
