import { NextResponse } from "next/server";
import sharp from "sharp";
import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";
import { ADMIN_COOKIE, isSameOriginRequest, isValidAdminSession } from "../../../../lib/admin-auth";

export const runtime = "nodejs";

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;
const ALLOWED_FORMATS = new Set(["jpeg", "png", "webp", "avif", "tiff"]);

export async function POST(request) {
  const session = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!isSameOriginRequest(request) || !isValidAdminSession(session)) {
    return NextResponse.json({ error: "Owner sign-in required." }, { status: 401 });
  }

  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_UPLOAD_BYTES + 64 * 1024) {
    return NextResponse.json({ error: "Choose an image smaller than 12 MB." }, { status: 413 });
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "A valid image upload is required." }, { status: 400 });
  }

  const file = form.get("file");
  if (!file || typeof file.arrayBuffer !== "function" || file.size < 1) {
    return NextResponse.json({ error: "Choose an image file first." }, { status: 400 });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "Choose an image smaller than 12 MB." }, { status: 413 });
  }

  try {
    const input = Buffer.from(await file.arrayBuffer());
    const image = sharp(input, { failOn: "error", limitInputPixels: 40000000 });
    const metadata = await image.metadata();
    if (!ALLOWED_FORMATS.has(metadata.format)) {
      return NextResponse.json({ error: "Supported formats: JPG, PNG, WebP, AVIF and TIFF." }, { status: 415 });
    }

    const compressed = await image
      .rotate()
      .resize({ width: 2200, height: 2200, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 78, effort: 5, smartSubsample: true })
      .toBuffer();

    const id = randomUUID();
    const blob = await put("media/" + id + ".webp", compressed, {
      access: "private",
      token: process.env.BLOB_READ_WRITE_TOKEN,
      contentType: "image/webp",
      addRandomSuffix: false,
      cacheControlMaxAge: 31536000
    });

    return NextResponse.json({
      ok: true,
      id,
      url: "/api/media/" + id,
      originalBytes: file.size,
      compressedBytes: compressed.length,
      width: metadata.width || null,
      height: metadata.height || null,
      storedAs: "WebP"
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Media image upload failed:", error);
    return NextResponse.json({ error: "Image could not be optimized and saved. Please try again." }, { status: 500 });
  }
}
