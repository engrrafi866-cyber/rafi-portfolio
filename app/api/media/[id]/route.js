import { get } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET(_request, { params }) {
  const { id } = await params;
  if (!UUID_PATTERN.test(id || "")) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const blob = await get("media/" + id + ".webp", {
      access: "private",
      token: process.env.BLOB_READ_WRITE_TOKEN
    });
    if (!blob || blob.statusCode !== 200 || !blob.stream) {
      return new NextResponse("Not found", { status: 404 });
    }

    return new NextResponse(blob.stream, {
      headers: {
        "Content-Type": "image/webp",
        "Content-Length": String(blob.blob.size || ""),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (error) {
    console.error("Media image read failed:", error);
    return new NextResponse("Image unavailable", { status: 503 });
  }
}
