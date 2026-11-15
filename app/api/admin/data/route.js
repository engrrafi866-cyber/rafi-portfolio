import { NextResponse } from "next/server";
import { getState, updateState, isAdminSession } from "../../../../lib/portfolio-store";
export const runtime = "nodejs";
const denied = () => NextResponse.json({ error: "Please sign in as administrator." }, { status: 401 });
export async function GET(request) {
  if (!isAdminSession(request)) return denied();
  const s = await getState();
  return NextResponse.json({ stats: { visitors: s.visitors, likes: s.likes.length, comments: s.comments.length, shares: s.shares }, comments: s.comments }, { headers: { "Cache-Control": "no-store" } });
}
export async function PATCH(request) {
  if (!isAdminSession(request)) return denied();
  const body = await request.json();
  await updateState(s => {
    const c = s.comments.find(x => x.id === Number(body.id));
    if (!c) throw new Error("Comment not found.");
    if (body.action === "reply") { c.admin_reply = String(body.reply || "").slice(0, 1000); c.admin_replied_at = new Date().toISOString(); }
    else if (body.action === "status" && ["pending","approved","rejected"].includes(body.status)) c.status = body.status;
    else if (body.action === "delete") s.comments = s.comments.filter(x => x.id !== c.id);
    return s;
  });
  return NextResponse.json({ ok: true });
}
