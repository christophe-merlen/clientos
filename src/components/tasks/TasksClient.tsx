"use client";

import { TaskBoard } from "@/components/tasks/TaskBoard";
import { TaskFormDialog } from "@/components/tasks/TaskFormDialog";
import { Button } from "@/components/ui/button";
import { LocalToastViewport, useLocalToasts } from "@/components/ui/local-toast";
import {
  createTask,
  deleteTask,
  updateTask,
  type CreateTaskInput,
} from "@/lib/actions";
import type { Client, Task } from "@/lib/types";

type TasksClientProps = {
  clients: Client[];
  tasks: Task[];
};

export function TasksClient({ clients, tasks }: TasksClientProps) {
  const { pushToast, toasts } = useLocalToasts();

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
          <p className="text-xs uppercase text-cyan-300">Execution Board</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Tasks</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            A focused Kanban board for client work that is waiting, moving, or finished.
          </p>
        </div>
        <TaskFormDialog clients={clients} onCreate={handleCreateTask} />
      </header>
      {tasks.length > 0 ? (
        <TaskBoard
          tasks={tasks}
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
