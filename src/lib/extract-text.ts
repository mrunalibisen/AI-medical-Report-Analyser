import type { AnalyzeRequestMeta } from "./types";

const TEXT_MIME = new Set([
  "text/plain",
  "text/csv",
  "application/json",
]);

const PDF_MIME = new Set(["application/pdf"]);

const IMAGE_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export type ExtractedContent =
  | { kind: "text"; text: string; meta: AnalyzeRequestMeta }
  | { kind: "image"; base64: string; mimeType: string; meta: AnalyzeRequestMeta };

export async function extractFromUpload(
  file: File,
): Promise<ExtractedContent> {
  const mimeType = file.type || "application/octet-stream";
  const meta: AnalyzeRequestMeta = {
    fileName: file.name,
    mimeType,
    charCount: 0,
  };

  if (TEXT_MIME.has(mimeType) || file.name.endsWith(".txt")) {
    const text = await file.text();
    meta.charCount = text.length;
    return { kind: "text", text, meta };
  }

  if (PDF_MIME.has(mimeType) || file.name.toLowerCase().endsWith(".pdf")) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const pdfParse = (await import("pdf-parse")).default;
    const parsed = await pdfParse(buffer);
    const text = parsed.text?.trim() ?? "";
    meta.charCount = text.length;
    return { kind: "text", text, meta };
  }

  if (IMAGE_MIME.has(mimeType)) {
    const buffer = Buffer.from(await file.arrayBuffer());
    meta.charCount = buffer.length;
    return {
      kind: "image",
      base64: buffer.toString("base64"),
      mimeType,
      meta,
    };
  }

  throw new Error(
    "Unsupported file type. Upload PDF, plain text (.txt), or an image (JPEG/PNG/WebP).",
  );
}

export function extractFromPlainText(text: string): ExtractedContent {
  const trimmed = text.trim();
  return {
    kind: "text",
    text: trimmed,
    meta: { charCount: trimmed.length },
  };
}
