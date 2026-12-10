import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const IMAGE_MAX_BYTES = 8 * 1024 * 1024;
const PDF_MAX_BYTES = 10 * 1024 * 1024;

function detectImageExt(bytes: Buffer): string | null {
  if (bytes.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return ".png";
  }
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return ".jpg";
  }
  // GIF87a / GIF89a
  if (
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38
  ) {
    return ".gif";
  }
  // WEBP: RIFF....WEBP
  if (
    bytes.subarray(0, 4).toString("ascii") === "RIFF" &&
    bytes.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

function isPdfBuffer(bytes: Buffer): boolean {
  return bytes.length >= 5 && bytes.subarray(0, 5).toString("ascii") === "%PDF-";
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") ?? "image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file was uploaded." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (kind === "cv") {
      if (buffer.length > PDF_MAX_BYTES) {
        return NextResponse.json(
          { error: "PDF exceeds 10MB limit." },
          { status: 400 }
        );
      }
      if (!isPdfBuffer(buffer)) {
        return NextResponse.json(
          { error: "Invalid PDF file. Please upload a real .pdf document." },
          { status: 400 }
        );
      }

      const cvDir = path.join(process.cwd(), "public", "cv");
      await fs.mkdir(cvDir, { recursive: true });
      const filename = `Mostafa-Hassan-CV-${Date.now()}.pdf`;
      await fs.writeFile(path.join(cvDir, filename), buffer);

      return NextResponse.json({ url: `/cv/${filename}` });
    }

    if (buffer.length > IMAGE_MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 8MB limit." },
        { status: 400 }
      );
    }

    const detectedExt = detectImageExt(buffer);
    if (!detectedExt) {
      return NextResponse.json(
        {
          error:
            "Unsupported or invalid image file. Allowed formats: PNG, JPG, WEBP, GIF.",
        },
        { status: 400 }
      );
    }

    const safeBase =
      path
        .basename(file.name, path.extname(file.name))
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "project-image";

    const filename = `${safeBase}-${Date.now()}${detectedExt}`;
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "images",
      "projects",
      "uploads"
    );
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, filename), buffer);

    return NextResponse.json({
      url: `/images/projects/uploads/${filename}`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
