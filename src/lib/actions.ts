"use server";

import { refresh } from "next/cache";

import { prisma } from "@/lib/prisma";
import type { Client, DocumentType, Meeting, Task } from "@/lib/types";

export type CreateClientInput = Omit<Client, "id">;
export type CreateMeetingInput = Omit<Meeting, "id">;
export type CreateTaskInput = Omit<Task, "id">;
export type CreateDocumentFolderInput = {
  name: string;
};
export type CreateDocumentInput = {
  title: string;
  content: string;
  folderId: string;
  type: DocumentType;
};
export type UpdateDocumentInput = {
  id: string;
  title: string;
  content: string;
  folderId: string;
  type: DocumentType;
};

export async function createClient(input: CreateClientInput) {
  await prisma.client.create({ data: input });
  refresh();
}

export async function updateClient(input: Client) {
  const { id, ...data } = input;

  await prisma.client.update({
    data,
    where: { id },
  });
  refresh();
}

export async function deleteClient(id: string) {
  await prisma.client.delete({
    where: { id },
  });
  refresh();
}

export async function createTask(input: CreateTaskInput) {
  await prisma.task.create({ data: input });
  refresh();
}

export async function updateTask(input: Task) {
  const { id, ...data } = input;

  await prisma.task.update({
    data,
    where: { id },
  });
  refresh();
}

export async function deleteTask(id: string) {
  await prisma.task.delete({
    where: { id },
  });
  refresh();
}

export async function createMeeting(input: CreateMeetingInput) {
  await prisma.meeting.create({ data: input });
  refresh();
}

export async function updateMeeting(input: Meeting) {
  const { id, ...data } = input;

  await prisma.meeting.update({
    data,
    where: { id },
  });
  refresh();
}

export async function deleteMeeting(id: string) {
  await prisma.meeting.delete({
    where: { id },
  });
  refresh();
}

export async function createDocumentFolder(input: CreateDocumentFolderInput) {
  const folder = await prisma.documentFolder.create({
    data: {
      name: input.name.trim(),
    },
  });
  refresh();

  return folder.id;
}

export async function deleteDocumentFolder(id: string) {
  await prisma.documentFolder.delete({
    where: { id },
  });
  refresh();
}

export async function createDocument(input: CreateDocumentInput) {
  const document = await prisma.document.create({
    data: {
      title: input.title.trim(),
      content: input.content.trim(),
      folderId: input.folderId,
      type: input.type,
    },
  });
  refresh();

  return document.id;
}

export async function updateDocument(input: UpdateDocumentInput) {
  await prisma.document.update({
    data: {
      title: input.title.trim(),
      content: input.content,
      folderId: input.folderId,
      type: input.type,
    },
    where: { id: input.id },
  });
  refresh();
}

export async function deleteDocument(id: string) {
  await prisma.document.delete({
    where: { id },
  });
  refresh();
}
