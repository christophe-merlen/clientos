export type ClientStatus = "active" | "launching" | "lead" | "paused";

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
