import { NextResponse } from "next/server";
import { getState, updateState } from "../../../lib/portfolio-store";

export const runtime = "nodejs";
const json = (data, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request) {
  try {
    const state = await getState();
    const visitorId = request.nextUrl.searchParams.get("visitorId") || "";
    return json({
      stats: { visitors: state.visitors, likes: state.likes.length, comments: state.comments.filter(c => c.status === "approved").length, shares: state.shares },
      comments: state.comments.filter(c => c.status === "approved"),
      liked: state.likes.includes(visitorId)
    });
  } catch { return json({ error: "Could not read portfolio data." }, 500); }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const id = String(body.visitorId || "").slice(0, 80);
    if (!/^[a-f0-9-]{16,80}$/i.test(id)) return json({ error: "Invalid visitor ID." }, 400);
    let result;
    await updateState(state => {
      if (body.action === "visit") {
        if (!state.visitorIds.includes(id)) { state.visitorIds.push(id); state.visitors += 1; }
      } else if (body.action === "like") {
        const index = state.likes.indexOf(id);
        if (index >= 0) state.likes.splice(index, 1); else state.likes.push(id);
        result = state.likes.includes(id);
      } else if (body.action === "share") {
        state.shares += 1;
      } else if (body.action === "comment") {
        const message = String(body.message || "").trim();
        if (message.length < 2 || message.length > 500) throw new Error("Comment must be 2–500 characters.");
        state.comments.push({ id: state.nextCommentId++, visitor_id: id, display_name: String(body.name || "Visitor").trim().slice(0, 40) || "Visitor", message, status: "pending", created_at: new Date().toISOString(), admin_reply: null, admin_replied_at: null });
      } else return;
      return state;
    });
    return json({ ok: true, liked: result });
  } catch (error) { return json({ error: error.message || "Could not save your request." }, 400); }
}
