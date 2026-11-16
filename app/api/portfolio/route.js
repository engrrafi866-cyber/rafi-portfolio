import { NextResponse } from "next/server";
import { getState, updateState } from "../../../lib/portfolio-store";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (data, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });

export async function GET(request) {
  try {
    const state = await getState();
    const visitorId = request.nextUrl.searchParams.get("visitorId") || "";
    return json({
      stats: {
        visitors: Number(state.visitors) || 0,
        likes: Array.isArray(state.likes) ? state.likes.length : 0,
        shares: Number(state.shares) || 0
      },
      liked: UUID_PATTERN.test(visitorId) && state.likes.includes(visitorId)
    });
  } catch (error) {
    console.error("Portfolio stats read failed:", error);
    return json({ error: "Portfolio statistics are temporarily unavailable." }, 503);
  }
}

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 8192) {
    return json({ error: "Request is too large." }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "A valid JSON request is required." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Invalid request." }, 400);
  }

  const visitorId = String(body.visitorId || "");
  const action = String(body.action || "");

  if (!UUID_PATTERN.test(visitorId)) {
    return json({ error: "Invalid visitor ID." }, 400);
  }
  if (!["visit", "like", "share"].includes(action)) {
    return json({ error: "Unsupported activity action." }, 400);
  }

  const now = Date.now();
  let result = { liked: null, counted: true };

  try {
    await updateState((state) => {
      state.visitorIds = Array.isArray(state.visitorIds) ? state.visitorIds : [];
      state.likes = Array.isArray(state.likes) ? state.likes : [];
      state.visitors = Math.max(0, Number(state.visitors) || 0);
      state.shares = Math.max(0, Number(state.shares) || 0);
      state.shareCooldowns =
        state.shareCooldowns && typeof state.shareCooldowns === "object"
          ? state.shareCooldowns
          : {};

      if (action === "visit") {
        if (!state.visitorIds.includes(visitorId)) {
          state.visitorIds.push(visitorId);
          state.visitors += 1;
        }
      } else if (action === "like") {
        const index = state.likes.indexOf(visitorId);
        if (index >= 0) {
          state.likes.splice(index, 1);
        } else {
          state.likes.push(visitorId);
        }
        result.liked = state.likes.includes(visitorId);
      } else if (action === "share") {
        const lastShareAt = Number(state.shareCooldowns[visitorId]) || 0;
        if (now - lastShareAt < 30000) {
          result.counted = false;
        } else {
          state.shares += 1;
          state.shareCooldowns[visitorId] = now;
        }

        for (const [id, timestamp] of Object.entries(state.shareCooldowns)) {
          if (now - Number(timestamp) > 86400000) {
            delete state.shareCooldowns[id];
          }
        }
      }

      return state;
    });

    return json({ ok: true, ...result });
  } catch (error) {
    console.error("Portfolio activity write failed:", error);
    return json({ error: "Could not save this activity. Please try again later." }, 503);
  }
}
