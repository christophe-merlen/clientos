"use client";

import { motion } from "framer-motion";
import {
  Clock,
  FileText,
  Folder,
  FolderPlus,
  Plus,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import { type FormEvent, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { LocalToastViewport, useLocalToasts } from "@/components/ui/local-toast";
import { Textarea } from "@/components/ui/textarea";
import {
  createDocument,
  createDocumentFolder,
  deleteDocument,
  deleteDocumentFolder,
  updateDocument,
} from "@/lib/actions";
import type { Document, DocumentFolder, DocumentType } from "@/lib/types";
import { cn } from "@/lib/utils";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-8 w-full rounded-none border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

const documentTypeOptions: { label: string; value: DocumentType }[] = [
  { label: "Script", value: "script" },
  { label: "Pricing", value: "pricing" },
  { label: "Contract", value: "contract" },
  { label: "Checklist", value: "checklist" },
  { label: "Workflow", value: "workflow" },
  { label: "Reference", value: "reference" },
];

const typeStyles: Record<DocumentType, string> = {
  script: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
  pricing: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  contract: "border-blue-300/25 bg-blue-300/10 text-blue-100",
  checklist: "border-violet-300/25 bg-violet-300/10 text-violet-100",
  workflow: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  reference: "border-zinc-500/25 bg-zinc-500/10 text-zinc-300",
};

const emptyDocumentForm = {
  content: "",
  title: "",
  type: "reference" as DocumentType,
};

type ToastTone = "success" | "danger" | "info";

type DocumentDraft = {
  content: string;
  folderId: string;
  title: string;
  type: DocumentType;
};

type DocumentsWorkspaceProps = {
  documents: Document[];
  folders: DocumentFolder[];
};

function documentToDraft(document: Document): DocumentDraft {
  return {
    content: document.content,
    folderId: document.folderId,
    title: document.title,
    type: document.type,
  };
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function getPreview(content: string) {
  const preview = content
    .replace(/^#+\s*/gm, "")
    .replace(/\n+/g, " ")
    .trim();

  return preview || "No content yet.";
}

function getActiveFolderId(folders: DocumentFolder[], selectedFolderId: string) {
  if (folders.some((folder) => folder.id === selectedFolderId)) {
    return selectedFolderId;
  }

  return folders[0]?.id ?? "";
}

function getActiveDocumentId(documents: Document[], selectedDocumentId: string | null) {
  if (selectedDocumentId && documents.some((document) => document.id === selectedDocumentId)) {
    return selectedDocumentId;
  }

  return documents[0]?.id ?? null;
}

function DocumentEditor({
  document,
  folders,
  onDelete,
  onSaved,
  onToast,
}: {
  document: Document;
  folders: DocumentFolder[];
  onDelete: () => void;
  onSaved: (folderId: string, documentId: string) => void;
  onToast: (message: string, tone?: ToastTone) => void;
}) {
  const [draft, setDraft] = useState(() => documentToDraft(document));
  const [saving, setSaving] = useState(false);

  async function handleSaveDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);

    try {
      await updateDocument({
        id: document.id,
        content: draft.content,
        folderId: draft.folderId,
        title: draft.title,
        type: draft.type,
      });
      onSaved(draft.folderId, document.id);
      onToast("Document saved", "success");
    } catch {
      onToast("Could not save document", "danger");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="flex h-full min-h-[690px] flex-col" onSubmit={handleSaveDocument}>
      <div className="border-b border-white/10 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <Input
              className="h-auto border-transparent bg-transparent px-0 text-xl font-semibold text-white shadow-none focus-visible:border-transparent focus-visible:ring-0 sm:text-2xl"
              value={draft.title}
              onChange={(event) =>
                setDraft((current) => ({ ...current, title: event.target.value }))
              }
            />
            <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
              <Clock className="size-3.5" />
              Updated {formatDateTime(document.updatedAt)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              className="border-rose-300/20 bg-rose-300/10 text-rose-100 hover:bg-rose-300/15"
              type="button"
              variant="outline"
              onClick={onDelete}
            >
              <Trash2 className="size-4" />
              Delete
            </Button>
            <Button
              className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"
              disabled={saving}
              type="submit"
            >
              <Save className="size-4" />
              {saving ? "Saving" : "Save"}
            </Button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className={fieldClass}>
            <span className={labelClass}>Folder</span>
            <select
              className={selectClass}
              value={draft.folderId}
              onChange={(event) =>
                setDraft((current) => ({ ...current, folderId: event.target.value }))
              }
            >
              {folders.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>
          </label>
          <label className={fieldClass}>
            <span className={labelClass}>Type</span>
            <select
              className={selectClass}
              value={draft.type}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  type: event.target.value as DocumentType,
                }))
              }
            >
              {documentTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-4">
        <Textarea
          className="min-h-[480px] flex-1 resize-none border-white/10 bg-black/25 font-mono text-sm leading-7 text-zinc-200"
          value={draft.content}
          onChange={(event) =>
            setDraft((current) => ({ ...current, content: event.target.value }))
          }
          placeholder="Write the process, script, checklist, or template here..."
        />
      </div>
    </form>
  );
}

export function DocumentsWorkspace({ documents, folders }: DocumentsWorkspaceProps) {
  const [selectedFolderId, setSelectedFolderId] = useState(folders[0]?.id ?? "");
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [folderDialogOpen, setFolderDialogOpen] = useState(false);
  const [documentDialogOpen, setDocumentDialogOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [newDocument, setNewDocument] = useState(emptyDocumentForm);
  const [folderToDelete, setFolderToDelete] = useState<DocumentFolder | null>(null);
  const [documentToDelete, setDocumentToDelete] = useState<Document | null>(null);
  const { pushToast, toasts } = useLocalToasts();

  const activeFolderId = getActiveFolderId(folders, selectedFolderId);
  const selectedFolder = folders.find((folder) => folder.id === activeFolderId) ?? null;

  const visibleDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return documents.filter((document) => {
      const inFolder = document.folderId === activeFolderId;
      if (!inFolder) return false;
      if (!query) return true;

      return [document.title, document.content, document.type]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [activeFolderId, documents, searchQuery]);

  const activeDocumentId = getActiveDocumentId(visibleDocuments, selectedDocumentId);
  const selectedDocument =
    visibleDocuments.find((document) => document.id === activeDocumentId) ?? null;

  async function handleCreateFolder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = folderName.trim();
    if (!name) return;

    try {
      const id = await createDocumentFolder({ name });
      setSelectedFolderId(id);
      setSelectedDocumentId(null);
      setFolderName("");
      setFolderDialogOpen(false);
      pushToast("Folder created", "success");
    } catch {
      pushToast("Could not create folder", "danger");
    }
  }

  async function handleCreateDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeFolderId) return;

    const title = newDocument.title.trim();
    if (!title) return;

    try {
      const id = await createDocument({
        content: newDocument.content,
        folderId: activeFolderId,
        title,
        type: newDocument.type,
      });
      setSelectedFolderId(activeFolderId);
      setSelectedDocumentId(id);
      setNewDocument(emptyDocumentForm);
      setDocumentDialogOpen(false);
      pushToast("Document created", "success");
    } catch {
      pushToast("Could not create document", "danger");
    }
  }

  async function handleDeleteFolder() {
    if (!folderToDelete) return;

    try {
      await deleteDocumentFolder(folderToDelete.id);
      if (folderToDelete.id === activeFolderId) {
        setSelectedFolderId("");
        setSelectedDocumentId(null);
      }
      setFolderToDelete(null);
      pushToast("Folder deleted", "danger");
    } catch {
      pushToast("Could not delete folder", "danger");
    }
  }

  async function handleDeleteDocument() {
    if (!documentToDelete) return;

    try {
      await deleteDocument(documentToDelete.id);
      if (documentToDelete.id === activeDocumentId) {
        setSelectedDocumentId(null);
      }
      setDocumentToDelete(null);
      pushToast("Document deleted", "danger");
    } catch {
      pushToast("Could not delete document", "danger");
    }
  }

  return (
    <>
      <div className="space-y-6">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase text-cyan-300">Knowledge Library</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Documents</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
              Internal playbooks, templates, scripts, offers, and delivery workflows for the studio.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              type="button"
              variant="outline"
              onClick={() => setFolderDialogOpen(true)}
            >
              <FolderPlus className="size-4" />
              New Folder
            </Button>
            <Button
              className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"
              disabled={!activeFolderId}
              type="button"
              onClick={() => setDocumentDialogOpen(true)}
            >
              <Plus className="size-4" />
              New File
            </Button>
          </div>
        </header>

        <section className="grid min-h-[690px] gap-4 xl:grid-cols-[260px_minmax(280px,380px)_minmax(0,1fr)]">
          <aside className="rounded-md border border-white/10 bg-white/[0.055] p-3 shadow-xl shadow-black/20 backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <div>
                <h2 className="text-sm font-semibold text-white">Folders</h2>
                <p className="mt-1 text-xs text-zinc-500">{folders.length} directories</p>
              </div>
              <Button
                className="size-8 border-white/10 bg-white/[0.04] p-0 text-zinc-200 hover:bg-white/[0.08]"
                type="button"
                variant="outline"
                onClick={() => setFolderDialogOpen(true)}
              >
                <FolderPlus className="size-4" />
              </Button>
            </div>

            {folders.length > 0 ? (
              <div className="space-y-1.5">
                {folders.map((folder) => {
                  const selected = folder.id === activeFolderId;

                  return (
                    <div
                      className={cn(
                        "group flex items-center gap-2 rounded-md border border-transparent p-1 transition-colors",
                        selected && "border-cyan-300/20 bg-cyan-300/10"
                      )}
                      key={folder.id}
                    >
                      <button
                        className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-2 text-left"
                        type="button"
                        onClick={() => {
                          setSelectedFolderId(folder.id);
                          setSelectedDocumentId(null);
                        }}
                      >
                        <Folder
                          className={cn(
                            "size-4 shrink-0 text-zinc-500",
                            selected && "text-cyan-200"
                          )}
                        />
                        <span
                          className={cn(
                            "min-w-0 flex-1 truncate text-sm text-zinc-300",
                            selected && "text-white"
                          )}
                        >
                          {folder.name}
                        </span>
                        <span className="rounded-sm bg-black/25 px-1.5 py-0.5 text-xs text-zinc-500">
                          {folder.documentCount}
                        </span>
                      </button>
                      <Button
                        className="size-7 shrink-0 border-transparent bg-transparent p-0 text-zinc-500 opacity-100 hover:bg-rose-300/10 hover:text-rose-100 sm:opacity-0 sm:group-hover:opacity-100"
                        type="button"
                        variant="outline"
                        onClick={() => setFolderToDelete(folder)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-white/10 bg-black/10 p-5 text-sm text-zinc-500">
                No folders yet.
              </div>
            )}
          </aside>

          <div className="rounded-md border border-white/10 bg-white/[0.055] p-3 shadow-xl shadow-black/20 backdrop-blur-xl">
            <div className="mb-3 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3 px-1">
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold text-white">
                    {selectedFolder?.name ?? "Files"}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-500">{visibleDocuments.length} visible files</p>
                </div>
                <Button
                  className="size-8 shrink-0 border-white/10 bg-white/[0.04] p-0 text-zinc-200 hover:bg-white/[0.08]"
                  disabled={!activeFolderId}
                  type="button"
                  variant="outline"
                  onClick={() => setDocumentDialogOpen(true)}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
              <label className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  className="pl-9"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search files"
                />
              </label>
            </div>

            {visibleDocuments.length > 0 ? (
              <div className="space-y-2">
                {visibleDocuments.map((document) => {
                  const selected = document.id === activeDocumentId;

                  return (
                    <motion.div
                      animate={{ opacity: 1, y: 0 }}
                      initial={{ opacity: 0, y: 6 }}
                      key={document.id}
                      transition={{ duration: 0.2 }}
                    >
                      <button
                        className={cn(
                          "block w-full rounded-md border p-4 text-left transition-colors",
                          selected
                            ? "border-cyan-300/25 bg-cyan-300/10"
                            : "border-white/10 bg-black/20 hover:bg-white/[0.045]"
                        )}
                        type="button"
                        onClick={() => setSelectedDocumentId(document.id)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <FileText className="size-4 shrink-0 text-cyan-300" />
                              <h3 className="truncate text-sm font-semibold text-white">
                                {document.title}
                              </h3>
                            </div>
                            <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-500">
                              {getPreview(document.content)}
                            </p>
                          </div>
                          <Badge
                            className={cn("shrink-0 border", typeStyles[document.type])}
                            variant="outline"
                          >
                            {document.type}
                          </Badge>
                        </div>
                        <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
                          <Clock className="size-3.5" />
                          {formatDateTime(document.updatedAt)}
                        </p>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-white/10 bg-black/10 p-6 text-center">
                <p className="text-sm font-semibold text-white">No files here</p>
                <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-zinc-500">
                  {searchQuery ? "No files match that search." : "Create a file for this folder."}
                </p>
              </div>
            )}
          </div>

          <div className="min-w-0 rounded-md border border-white/10 bg-white/[0.055] shadow-xl shadow-black/20 backdrop-blur-xl">
            {selectedDocument ? (
              <DocumentEditor
                document={selectedDocument}
                folders={folders}
                key={selectedDocument.id}
                onDelete={() => setDocumentToDelete(selectedDocument)}
                onSaved={(folderId, documentId) => {
                  setSelectedFolderId(folderId);
                  setSelectedDocumentId(documentId);
                }}
                onToast={pushToast}
              />
            ) : (
              <div className="flex min-h-[690px] items-center justify-center p-8 text-center">
                <div>
                  <div className="mx-auto flex size-12 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20">
                    <FileText className="size-6" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-white">No document selected</h2>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">
                    {folders.length === 0
                      ? "Create a folder to start building the library."
                      : "Create or select a file to edit its content."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      <Dialog open={folderDialogOpen} onOpenChange={setFolderDialogOpen}>
        <DialogContent className="rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-sm">
          <form className="space-y-5" onSubmit={handleCreateFolder}>
            <DialogHeader>
              <DialogTitle className="text-base text-white">New Folder</DialogTitle>
              <DialogDescription>Create a directory for internal business documents.</DialogDescription>
            </DialogHeader>
            <label className={fieldClass}>
              <span className={labelClass}>Folder name</span>
              <Input
                required
                value={folderName}
                onChange={(event) => setFolderName(event.target.value)}
                placeholder="Sales"
              />
            </label>
            <DialogFooter>
              <Button
                className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                type="button"
                variant="outline"
                onClick={() => setFolderDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-200" type="submit">
                Create Folder
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={documentDialogOpen} onOpenChange={setDocumentDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-xl">
          <form className="space-y-5" onSubmit={handleCreateDocument}>
            <DialogHeader>
              <DialogTitle className="text-base text-white">New File</DialogTitle>
              <DialogDescription>
                {selectedFolder ? `Create a file in ${selectedFolder.name}.` : "Create a folder first."}
              </DialogDescription>
            </DialogHeader>
            <label className={fieldClass}>
              <span className={labelClass}>Title</span>
              <Input
                required
                value={newDocument.title}
                onChange={(event) =>
                  setNewDocument((current) => ({ ...current, title: event.target.value }))
                }
                placeholder="Sales Call Script"
              />
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Type</span>
              <select
                className={selectClass}
                value={newDocument.type}
                onChange={(event) =>
                  setNewDocument((current) => ({
                    ...current,
                    type: event.target.value as DocumentType,
                  }))
                }
              >
                {documentTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Content</span>
              <Textarea
                value={newDocument.content}
                onChange={(event) =>
                  setNewDocument((current) => ({ ...current, content: event.target.value }))
                }
                placeholder="# Title&#10;&#10;Draft the reusable content here..."
              />
            </label>
            <DialogFooter>
              <Button
                className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                type="button"
                variant="outline"
                onClick={() => setDocumentDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"
                disabled={!activeFolderId}
                type="submit"
              >
                Create File
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(folderToDelete)} onOpenChange={(open) => !open && setFolderToDelete(null)}>
        <DialogContent className="rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base text-white">Delete folder?</DialogTitle>
            <DialogDescription>
              This removes {folderToDelete?.name} and every file inside it from local SQLite.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              type="button"
              variant="outline"
              onClick={() => setFolderToDelete(null)}
            >
              Cancel
            </Button>
            <Button
              className="bg-rose-300 text-slate-950 hover:bg-rose-200"
              type="button"
              onClick={handleDeleteFolder}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(documentToDelete)}
        onOpenChange={(open) => !open && setDocumentToDelete(null)}
      >
        <DialogContent className="rounded-md border border-white/10 bg-[#07111f] text-zinc-100 shadow-2xl shadow-black/40 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base text-white">Delete file?</DialogTitle>
            <DialogDescription>
              This removes {documentToDelete?.title} from the knowledge library.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              type="button"
              variant="outline"
              onClick={() => setDocumentToDelete(null)}
            >
              Cancel
            </Button>
            <Button
              className="bg-rose-300 text-slate-950 hover:bg-rose-200"
              type="button"
              onClick={handleDeleteDocument}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <LocalToastViewport toasts={toasts} />
    </>
  );
}
