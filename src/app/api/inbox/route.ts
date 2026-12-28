import { cookies } from "next/headers";
import { sql } from "@/lib/db";
import {
  clearInboxLoginFailures,
  clientIp,
  inboxCookieValue,
  inboxLoginBlocked,
  inboxPasswordConfigured,
  ipHash,
  passwordMatches,
  recordInboxLoginFailure,
  sameOrigin,
} from "@/lib/forms";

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
  if (!sameOrigin(request)) {
    return Response.json({ ok: false, message: "Unable to open the inbox." }, { status: 403 });
  }
  const hash = ipHash(clientIp(request));
  if (await inboxLoginBlocked(hash)) {
    return Response.json(
      { ok: false, message: "Please wait a little while before trying again." },
      { status: 429 },
    );
  }
  const body = (await request.json()) as { password?: string };
  if (!passwordMatches(String(body.password ?? ""))) {
    await recordInboxLoginFailure(hash);
    return Response.json({ ok: false, message: "That password did not match." }, { status: 401 });
  }
  await clearInboxLoginFailures(hash);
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
    "select id, name, email, created_at, unsubscribed_at from subscribers order by created_at desc limit 500",
  );
  return Response.json({ ok: true, submissions, subscribers }, { headers: { "cache-control": "no-store" } });
}
