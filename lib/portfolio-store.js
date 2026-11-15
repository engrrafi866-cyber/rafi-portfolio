import { get, put } from "@vercel/blob";
import { createHmac, timingSafeEqual } from "node:crypto";

const PATH = "portfolio/state-v1.json";
const seed = {
  visitors: 156,
  visitorIds: [],
  likes: ["222389ee-954c-4226-b51e-8ef5f169c1e8","d27efbe9-be54-444e-9184-cb4e9dc1e6ca","e4419349-b6b7-4a47-9113-fc28cd54cbe4"],
  shares: 2,
  comments: [{ id: 1, visitor_id: "222389ee-954c-4226-b51e-8ef5-f169c1e8", display_name: "Mir Faisal Ahmad", message: "Hi! man how are you ?", status: "pending", created_at: "2026-11-14T06:20:57.952652+00:00", admin_reply: null, admin_replied_at: null }],
  nextCommentId: 2,
  adminPasswordHash: null,
  adminRecovery: null
};

async function readState() {
  let blob;
  try {
    blob = await get(PATH, { access: "private", useCache: false });
  } catch (error) {
    const missing = error?.status === 404 || error?.statusCode === 404 || error?.code === "BLOB_NOT_FOUND";
    if (!missing) throw error;
  }
  if (!blob) return { state: structuredClone(seed), etag: null };
  const state = JSON.parse(await new Response(blob.stream).text());
  return { state, etag: blob.blob.etag };
}

export async function updateState(mutator) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const { state, etag } = await readState();
    const next = await mutator(state);
    try {
      await put(PATH, JSON.stringify(next), {
        access: "private",
        contentType: "application/json",
        allowOverwrite: Boolean(etag),
        ...(etag ? { ifMatch: etag } : {})
      });
      return next;
    } catch (error) {
      if (attempt === 5) throw error;
    }
  }
  throw new Error("Could not update portfolio data. Please retry.");
}

export async function getState() {
  return (await readState()).state;
}

function signature(value) {
  return createHmac("sha256", process.env.PORTFOLIO_SESSION_SECRET || "").update(value).digest("base64url");
}

export function createSession() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 1000 * 60 * 60 * 24 * 7, role: "admin" })).toString("base64url");
  return payload + "." + signature(payload);
}

export function isAdminSession(request) {
  const token = request.cookies.get("portfolio_admin")?.value || "";
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !process.env.PORTFOLIO_SESSION_SECRET) return false;
  const expected = signature(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.role === "admin" && data.exp > Date.now();
  } catch { return false; }
}
