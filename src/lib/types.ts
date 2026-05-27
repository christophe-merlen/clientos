export const clientStatusOptions = [
  { value: "lead", label: "Lead" },
  { value: "contacted", label: "Contacted" },
  { value: "discovery-call", label: "Discovery Call" },
  { value: "proposal-sent", label: "Proposal Sent" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
  { value: "active-project", label: "Active Project" },
  { value: "completed", label: "Completed" },
] as const;

export type ClientStatus = (typeof clientStatusOptions)[number]["value"];

export const clientStatusLabels: Record<ClientStatus, string> =
  Object.fromEntries(
    clientStatusOptions.map((status) => [status.value, status.label])
  ) as Record<ClientStatus, string>;

export function normalizeClientStatus(status: string): ClientStatus {
  if (status === "active" || status === "launching") return "active-project";
  if (status === "paused") return "completed";

  return clientStatusOptions.some((option) => option.value === status)
    ? (status as ClientStatus)
    : "lead";
}

export type Client = {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  status: ClientStatus;
  package: string;
  projectPrice: number;
  monthlyFee: number;
  notes: string;
  industry: string;
  currentProject: string;
  nextMilestone: string;
};

export type TaskStatus = "to-start" | "in-progress" | "completed";

export type TaskPriority = "urgent" | "high" | "medium" | "low";

export const taskStatusOptions: { value: TaskStatus; label: string }[] = [
  { value: "to-start", label: "To Start" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export const taskPriorityOptions: { value: TaskPriority; label: string }[] = [
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export const taskStatusLabels: Record<TaskStatus, string> = {
  "to-start": "To Start",
  "in-progress": "In Progress",
  completed: "Completed",
};

export const taskPriorityLabels: Record<TaskPriority, string> = {
  urgent: "Urgent",
  high: "High",
  medium: "Medium",
  low: "Low",
};

export type Task = {
  id: string;
  clientId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
};

export type Meeting = {
  id: string;
  clientId: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  channel: "Zoom" | "Google Meet" | "Phone";
  notes: string;
};

export type DocumentType = "script" | "pricing" | "contract" | "checklist" | "workflow" | "reference";

export type DocumentFolder = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  documentCount: number;
};

export type Document = {
  id: string;
  title: string;
  content: string;
  folderId: string;
  folderName: string;
  type: DocumentType;
  createdAt: string;
  updatedAt: string;
};

export type AppCurrency = "CAD" | "USD" | "EUR";

export type AccentColor = "cyan" | "blue" | "emerald" | "violet" | "rose";

export type DashboardDensity = "comfortable" | "compact";

export type AppSettings = {
  id: string;
  workspaceName: string;
  ownerName: string;
  defaultHourlyRate: number;
  defaultCurrency: AppCurrency;
  accentColor: AccentColor;
  dashboardDensity: DashboardDensity;
  showRevenue: boolean;
  defaultProjectPrice: number;
  defaultMonthlyMaintenanceFee: number;
  defaultPackageName: string;
  createdAt: string;
  updatedAt: string;
};

export const currencyOptions: AppCurrency[] = ["CAD", "USD", "EUR"];

export const accentColorOptions: { value: AccentColor; label: string }[] = [
  { value: "cyan", label: "Cyan" },
  { value: "blue", label: "Blue" },
  { value: "emerald", label: "Emerald" },
  { value: "violet", label: "Violet" },
  { value: "rose", label: "Rose" },
];

export const dashboardDensityOptions: { value: DashboardDensity; label: string }[] = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];
