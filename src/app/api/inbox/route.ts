import { cookies } from "next/headers";
import { sql } from "@/lib/db";
import { inboxCookieValue, inboxPasswordConfigured, passwordMatches } from "@/lib/forms";

export const runtime = "nodejs";

async function authorized(): Promise<boolean> {
  if (!inboxPasswordConfigured()) return false;
  const jar = await cookies();
  return jar.get("crystal_inbox")?.value === inboxCookieValue();
}

export async function POST(request: Request) {
  if (!inboxPasswordConfigured()) {
    return Response.json({ ok: false, message: "Inbox access is not configured." }, { status: 503 });
  }
  const body = (await request.json()) as { password?: string };
  if (!passwordMatches(String(body.password ?? ""))) {
    return Response.json({ ok: false, message: "That password did not match." }, { status: 401 });
  }
  const response = Response.json({ ok: true });
  response.headers.append(
    "set-cookie",
    `crystal_inbox=${inboxCookieValue()}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
  return response;
}

export async function GET() {
  if (!(await authorized())) {
    return Response.json({ ok: false }, { status: 401, headers: { "cache-control": "no-store" } });
  }
  const submissions = await sql(
    "select id, kind, payload, emailed, created_at from submissions order by created_at desc limit 200",
  );
  const subscribers = await sql(
    "select id, name, email, unsubscribe_token, created_at, unsubscribed_at from subscribers order by created_at desc limit 500",
  );
  return Response.json({ ok: true, submissions, subscribers }, { headers: { "cache-control": "no-store" } });
}
