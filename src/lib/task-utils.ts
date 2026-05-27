import type { Task, TaskPriority } from "@/lib/types";

export type DueDateUrgency = "overdue" | "today" | "upcoming" | "none";

const priorityRank: Record<TaskPriority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function parseDueDate(dueDate: string) {
  if (!dueDate) return null;
  const parsed = new Date(`${dueDate}T12:00:00`);

  return Number.isNaN(parsed.getTime()) ? null : startOfLocalDay(parsed);
}

export function getDueDateDiffDays(dueDate: string, now = new Date()) {
  const due = parseDueDate(dueDate);
  if (!due) return null;

  const today = startOfLocalDay(now);
  return Math.round((due.getTime() - today.getTime()) / 86_400_000);
}

export function getDueDateUrgency(dueDate: string, now = new Date()): DueDateUrgency {
  const diffDays = getDueDateDiffDays(dueDate, now);
  if (diffDays === null) return "none";
  if (diffDays < 0) return "overdue";
  if (diffDays === 0) return "today";

  return "upcoming";
}

export function getDueDateLabel(dueDate: string, now = new Date()) {
  const diffDays = getDueDateDiffDays(dueDate, now);
  if (diffDays === null) return "No due date";
  if (diffDays < 0) return `${Math.abs(diffDays)}d overdue`;
  if (diffDays === 0) return "Due today";
  if (diffDays === 1) return "Due tomorrow";
  if (diffDays <= 7) return `Due in ${diffDays}d`;

  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
  }).format(new Date(`${dueDate}T12:00:00`));
}

export function isTaskDueSoon(task: Task, now = new Date()) {
  const diffDays = getDueDateDiffDays(task.dueDate, now);

  return diffDays !== null && diffDays >= 0 && diffDays <= 3;
}

export function needsTaskAttention(task: Task, now = new Date()) {
  if (task.status === "completed") return false;

  return (
    task.priority === "urgent" ||
    task.priority === "high" ||
    getDueDateUrgency(task.dueDate, now) === "overdue" ||
    isTaskDueSoon(task, now)
  );
}

export function sortTasksByOperationalPriority(tasks: Task[], now = new Date()) {
  return [...tasks].sort((a, b) => {
    const aDiff = getDueDateDiffDays(a.dueDate, now);
    const bDiff = getDueDateDiffDays(b.dueDate, now);
    const aDueRank = aDiff === null ? 4 : aDiff < 0 ? 0 : aDiff === 0 ? 1 : aDiff <= 3 ? 2 : 3;
    const bDueRank = bDiff === null ? 4 : bDiff < 0 ? 0 : bDiff === 0 ? 1 : bDiff <= 3 ? 2 : 3;

    if (aDueRank !== bDueRank) return aDueRank - bDueRank;
    if (priorityRank[a.priority] !== priorityRank[b.priority]) {
      return priorityRank[a.priority] - priorityRank[b.priority];
    }

    return (aDiff ?? Number.POSITIVE_INFINITY) - (bDiff ?? Number.POSITIVE_INFINITY);
  });
}
