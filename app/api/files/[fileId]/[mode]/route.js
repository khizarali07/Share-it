import { NextResponse } from "next/server";
import { createAdminClient } from "@/app/_lib/appwrite";
import { getCurrentUser } from "@/app/_lib/actions/userActions";
import { appwriteConfig } from "@/app/_lib/appwrite/config";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { fileId, mode } = await params;
    if (mode !== "view" && mode !== "download") return new Response("Not found", { status: 404 });
    const { tablesDB, storage } = await createAdminClient();
    const result = await tablesDB.listRows(appwriteConfig.databaseId, appwriteConfig.filesCollectionId, [JSON.stringify({ method: "equal", attribute: "bucketFileId", values: [fileId] }), JSON.stringify({ method: "limit", values: [1] })]);
    const file = result.rows[0];
    if (!file || (file.owner !== user.$id && file.accountId !== user.accountId && !file.users?.includes(user.email))) {
      return new Response("Not found", { status: 404 });
    }
    const [metadata, contents] = await Promise.all([
      storage.getFile(appwriteConfig.bucketId, fileId),
      storage.getFileView(appwriteConfig.bucketId, fileId),
    ]);
    return new Response(contents, { headers: {
      "Content-Type": metadata.mimeType || "application/octet-stream",
      "Content-Disposition": `${mode === "download" ? "attachment" : "inline"}; filename*=UTF-8''${encodeURIComponent(metadata.name)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    }});
  } catch (error) {
    console.error("File delivery failed", error);
    return NextResponse.json({ error: "Unable to retrieve file" }, { status: 404 });
  }
}
