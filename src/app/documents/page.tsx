import { DocumentsWorkspace } from "@/components/documents/DocumentsWorkspace";
import { getDocumentFolders, getDocuments } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DocumentsPage() {
  const [folders, documents] = await Promise.all([getDocumentFolders(), getDocuments()]);

  return <DocumentsWorkspace documents={documents} folders={folders} />;
}
