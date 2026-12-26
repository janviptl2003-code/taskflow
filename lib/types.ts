export type Status = "todo" | "progress" | "done";
export type Priority = "low" | "medium" | "high";

export type Task = {
  id: number;
  title: string;
  status: Status;
  priority: Priority;
  dueDate: string | null; // "YYYY-MM-DD" or null
};

export const STATUS_LABELS: Record<Status, string> = {
  todo: "To Do",
  progress: "In Progress",
  done: "Completed",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const PRIORITY_STYLES: Record<Priority, string> = {
  low: "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300",
  medium: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
  high: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
};