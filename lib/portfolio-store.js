import { get, put } from "@vercel/blob";

const PATH = "portfolio/state-v1.json";
const DEMO_LIKE_IDS = new Set([
  "222389ee-954c-4226-b51e-8ef5f169c1e8",
  "d27efbe9-be54-444e-9184-cb4e9dc1e6ca",
  "e4419349-b6b7-4a47-9113-fc28cd54cbe4"
]);

const seed = {
  visitors: 0,
  visitorIds: [],
  likes: [],
  shares: 0,
  shareCooldowns: {},
  comments: [],
  nextCommentId: 1
};

function normalizeState(value) {
  const state = { ...structuredClone(seed), ...(value || {}) };
  state.visitorIds = Array.isArray(state.visitorIds) ? state.visitorIds : [];
  state.likes = Array.isArray(state.likes) ? state.likes : [];
  state.shares = Math.max(0, Number(state.shares) || 0);
  state.visitors = Math.max(0, Number(state.visitors) || 0);
  state.shareCooldowns =
    state.shareCooldowns && typeof state.shareCooldowns === "object"
      ? state.shareCooldowns
      : {};
  state.comments = Array.isArray(state.comments) ? state.comments : [];

  // Older builds shipped placeholder counters and sample likes/comments.
  state.likes = state.likes.filter((id) => !DEMO_LIKE_IDS.has(id));
  state.comments = state.comments.filter((comment) =>
    !(comment?.id === 1 &&
      comment?.display_name === "Mir Faisal Ahmad" &&
      comment?.message === "Hi! man how are you ?")
  );

  if (state.visitors === 156 && state.visitorIds.length === 0) {
    state.visitors = 0;
  }
  if (state.visitors === 0 && state.visitorIds.length === 0 && state.shares === 2) {
    state.shares = 0;
  }

  return state;
}

async function readState() {
  let blob;
  try {
    blob = await get(PATH, { access: "private", token: process.env.BLOB_READ_WRITE_TOKEN });
  } catch (error) {
    const missing =
      error?.status === 404 ||
      error?.statusCode === 404 ||
      error?.code === "BLOB_NOT_FOUND";
    if (!missing) throw error;
  }

  if (!blob) {
    return { state: structuredClone(seed), etag: null };
  }

  const stored = JSON.parse(await new Response(blob.stream).text());
  return { state: normalizeState(stored), etag: blob.blob.etag };
}

function stripAdminCredentials(state) {
  delete state.adminPasswordHash;
  delete state.adminRecovery;
  delete state.adminOtp;
  delete state.adminRecoveryCodeUsed;
  delete state.adminRecoveryCodeUsedAt;
  return state;
}

export async function updateState(mutator) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const { state, etag } = await readState();
    const original = JSON.stringify(state);
    stripAdminCredentials(state);
    const next = stripAdminCredentials(await mutator(state));

    if (JSON.stringify(next) === original) return next;

    try {
      await put(PATH, JSON.stringify(next), {
        access: "private",
        contentType: "application/json",
        token: process.env.BLOB_READ_WRITE_TOKEN,
        allowOverwrite: Boolean(etag),
        ...(etag ? { ifMatch: etag } : {})
      });
      return next;
    } catch (error) {
      const status = Number(error?.status || error?.statusCode || error?.cause?.status);
      const code = String(error?.code || error?.name || "");
      const isConflict =
        status === 409 ||
        status === 412 ||
        code === "BLOB_PRECONDITION_FAILED" ||
        code === "BlobPreconditionFailedError";
      // Retry only optimistic-concurrency conflicts. Retrying authorization,
      // rate-limit, or configuration errors immediately amplifies the failure.
      if (!isConflict || attempt === 5) throw error;
      await new Promise((resolve) => setTimeout(resolve, 80 * (attempt + 1)));
    }
  }

  throw new Error("Could not update portfolio data. Please retry.");
}

export async function getState() {
  const { state } = await readState();
  if ([
    "adminPasswordHash",
    "adminRecovery",
    "adminOtp",
    "adminRecoveryCodeUsed",
    "adminRecoveryCodeUsedAt"
  ].some((key) => Object.prototype.hasOwnProperty.call(state, key))) {
    return updateState((current) => current);
  }
  return state;
}
