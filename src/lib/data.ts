import type {
  Client as PrismaClientRecord,
  Meeting as PrismaMeetingRecord,
  Task as PrismaTaskRecord,
} from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type {
  Client,
  ClientStatus,
  Document,
  DocumentFolder,
  Meeting,
  Task,
  DocumentType,
  TaskPriority,
  TaskStatus,
} from "@/lib/types";

function toClient(client: PrismaClientRecord): Client {
  return {
    id: client.id,
    businessName: client.businessName,
    contactName: client.contactName,
    email: client.email,
    phone: client.phone,
    status: client.status as ClientStatus,
    package: client.package,
    projectPrice: client.projectPrice,
    monthlyFee: client.monthlyFee,
    notes: client.notes,
    industry: client.industry,
    currentProject: client.currentProject,
    nextMilestone: client.nextMilestone,
  };
}

function toTask(task: PrismaTaskRecord): Task {
  return {
    id: task.id,
    clientId: task.clientId,
    title: task.title,
    description: task.description,
    status: task.status as TaskStatus,
    priority: task.priority as TaskPriority,
    dueDate: task.dueDate,
  };
}

function toMeeting(meeting: PrismaMeetingRecord): Meeting {
  return {
    id: meeting.id,
    clientId: meeting.clientId,
    title: meeting.title,
    date: meeting.date,
    time: meeting.time,
    duration: meeting.duration,
    channel: meeting.channel as Meeting["channel"],
    notes: meeting.notes,
  };
}

export async function getClients(): Promise<Client[]> {
  const clients = await prisma.client.findMany({
    orderBy: { createdAt: "desc" },
  });

  return clients.map(toClient);
}

export async function getTasks(): Promise<Task[]> {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });

  return tasks.map(toTask);
}

export async function getMeetings(): Promise<Meeting[]> {
  const meetings = await prisma.meeting.findMany({
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });

  return meetings.map(toMeeting);
}

export async function getDocuments(): Promise<Document[]> {
  const documents = await prisma.document.findMany({
    include: { folder: true },
    orderBy: [{ updatedAt: "desc" }, { title: "asc" }],
  });

  return documents.map((document) => ({
    id: document.id,
    title: document.title,
    content: document.content,
    folderId: document.folderId,
    folderName: document.folder.name,
    type: document.type as DocumentType,
    createdAt: document.createdAt.toISOString(),
    updatedAt: document.updatedAt.toISOString(),
  }));
}

export async function getDocumentFolders(): Promise<DocumentFolder[]> {
  const folders = await prisma.documentFolder.findMany({
    include: {
      _count: {
        select: { documents: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return folders.map((folder) => ({
    id: folder.id,
    name: folder.name,
    createdAt: folder.createdAt.toISOString(),
    updatedAt: folder.updatedAt.toISOString(),
    documentCount: folder._count.documents,
  }));
}

export function getClientName(clients: Client[], clientId: string) {
  return clients.find((client) => client.id === clientId)?.businessName ?? "Client";
}
