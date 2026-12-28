import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { sql } from "@/lib/db";
import { siteConfig } from "@/lib/site-config";

const inquiries = new Set([
  "Speaking",
  "Sales training",
  "Confident Communication with Crystal course",
  "Media inquiry",
  "Book reading or signing",
  "Other",
]);

const subjects = new Set([
  "Signed copy request",
  "Reading or event",
  "Speaking inquiry",
  "Sales training inquiry",
  "Confident Communication with Crystal course",
  "More Than The Mic",
  "Choosing Texas Real Estate Group",
  "Media inquiry",
  "Something else",
]);

export type FormResult =
  | { ok: true; message: string; unsubscribePath?: string }
  | { ok: false; status: number; message: string };

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 180;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

export function ipHash(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

const allowedOrigins = new Set([
  `https://${siteConfig.domain}`,
  `https://www.${siteConfig.domain}`,
  "https://crystalragsdale.apps.grok.bot",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

export function siteOrigin(): string {
  return `https://www.${siteConfig.domain}`;
}

export function sameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") return false;
  try {
    return allowedOrigins.has(new URL(origin).origin);
  } catch {
    return false;
  }
}

async function tooMany(hash: string): Promise<boolean> {
  const rows = await sql<{ count: string }>(
    "select count(*)::text as count from submissions where ip_hash = $1 and created_at > now() - interval '1 hour'",
    [hash],
  );
  return Number(rows[0]?.count ?? 0) >= 8;
}

async function store(kind: string, payload: Record<string, unknown>, hash: string): Promise<number> {
  const rows = await sql<{ id: string }>(
    "insert into submissions (kind, payload, ip_hash) values ($1, $2::jsonb, $3) returning id::text as id",
    [kind, JSON.stringify(payload), hash],
  );
  const id = Number(rows[0]?.id);
  if (!id) throw new Error("Submission was not stored");
  return id;
}

async function sendEmail(to: string, subject: string, text: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  if (!apiKey) return false;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.FORM_FROM_EMAIL?.trim() || "Crystal Ragsdale-Haudek <website@crystalragsdale.com>",
      to: [to],
      subject,
      text,
    }),
  });
  if (!response.ok) {
    console.error("form email failed");
    return false;
  }
  return true;
}

async function notify(kind: string, payload: Record<string, unknown>, id: number): Promise<void> {
  const sent = await sendEmail(
    siteConfig.publicEmail,
    `Website ${kind} #${id}`,
    JSON.stringify(payload, null, 2),
  );
  if (sent) await sql("update submissions set emailed = true where id = $1", [id]);
}

async function currentUnsubscribeToken(email: string): Promise<string | null> {
  const rows = await sql<{ unsubscribe_token: string }>(
    "select unsubscribe_token from subscribers where email = $1 and unsubscribed_at is null",
    [email],
  );
  return rows[0]?.unsubscribe_token ?? null;
}

export async function unsubscribeByEmail(email: string): Promise<void> {
  await sql(
    "update subscribers set unsubscribed_at = now() where email = $1 and unsubscribed_at is null",
    [email],
  );
}

export async function handleForm(request: Request, body: Record<string, unknown>): Promise<FormResult> {
  if (!sameOrigin(request)) {
    return { ok: false, status: 403, message: "Your message could not be saved. Please try again." };
  }
  if (text(body.company, 80)) {
    return { ok: false, status: 400, message: "Your message could not be saved. Please try again." };
  }
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  const elapsed = Date.now() - startedAt;
  if (!startedAt || elapsed < 1500 || elapsed > 1000 * 60 * 60 * 6) {
    return { ok: false, status: 400, message: "Please wait a moment and try again." };
  }

  const hash = ipHash(clientIp(request));
  if (await tooMany(hash)) {
    return { ok: false, status: 429, message: "Please wait a little while before sending another message." };
  }

  const kind = text(body.kind, 20);
  if (kind === "booking") {
    const name = text(body.name, 120);
    const email = text(body.email, 180);
    const inquiry = Array.isArray(body.inquiry) ? body.inquiry.map((item) => text(item, 80)).filter((item) => inquiries.has(item)) : [];
    if (!name || !validEmail(email) || inquiry.length === 0) {
      return { ok: false, status: 400, message: "Please add your name, a valid email, and at least one type of inquiry." };
    }
    const payload = {
      name,
      organization: text(body.organization, 160),
      email,
      inquiry,
      dates: text(body.dates, 160),
      location: text(body.location, 160),
      audience: text(body.audience, 200),
      notes: text(body.notes, 4000),
    };
    const id = await store("booking", payload, hash);
    await notify("booking request", payload, id).catch(() => undefined);
    return { ok: true, message: "Thank you for reaching out! I'll be in touch soon." };
  }

  if (kind === "contact") {
    const name = text(body.name, 120);
    const email = text(body.email, 180);
    const subject = text(body.subject, 80);
    const message = text(body.message, 4000);
    if (!name || !validEmail(email) || !subjects.has(subject) || message.length < 2) {
      return { ok: false, status: 400, message: "Please add your name, a valid email, a subject, and a message." };
    }
    const payload = { name, email, subject, message };
    const id = await store("contact", payload, hash);
    await notify("contact message", payload, id).catch(() => undefined);
    return { ok: true, message: "Thank you for reaching out! I'll be in touch soon." };
  }

  if (kind === "signup") {
    const name = text(body.name, 120);
    const email = text(body.email, 180).toLowerCase();
    if (!name || !validEmail(email)) {
      return { ok: false, status: 400, message: "Please add your name and a valid email." };
    }
    const token = randomBytes(24).toString("hex");
    await sql(
      `insert into subscribers (name, email, unsubscribe_token)
       values ($1, $2, $3)
       on conflict (email) do update
         set name = excluded.name,
             unsubscribed_at = null,
             unsubscribe_token = case
               when subscribers.unsubscribed_at is null then subscribers.unsubscribe_token
               else excluded.unsubscribe_token
             end`,
      [name, email, token],
    );
    const saved = await sql<{ id: string }>("select id::text as id from subscribers where email = $1 and unsubscribed_at is null", [email]);
    if (!saved[0]?.id) throw new Error("Signup was not stored");
    const payload = { name, email };
    const id = await store("signup", payload, hash);
    await notify("email signup", payload, id).catch(() => undefined);
    const savedToken = await currentUnsubscribeToken(email);
    if (savedToken) {
      await sendEmail(
        email,
        "You are on Crystal Ragsdale-Haudek's email list",
        `Thank you for joining the email list.\n\nTo unsubscribe, open this link:\n${siteOrigin()}/unsubscribe?token=${savedToken}\n`,
      ).catch(() => undefined);
    }
    return {
      ok: true,
      message: "Thank you for joining the email list.",
      unsubscribePath: savedToken ? `/unsubscribe?token=${savedToken}` : undefined,
    };
  }

  return { ok: false, status: 400, message: "Your message could not be saved. Please try again." };
}

export function inboxPasswordConfigured(): boolean {
  return (process.env.INBOX_PASSWORD?.trim() ?? "") !== "";
}

export function passwordMatches(candidate: string): boolean {
  const expected = process.env.INBOX_PASSWORD?.trim() ?? "";
  if (!expected) return false;
  const left = createHash("sha256").update(candidate).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

export function inboxCookieValue(): string {
  const expected = process.env.INBOX_PASSWORD?.trim() ?? "";
  return createHash("sha256").update(`inbox:${expected}`).digest("hex");
}

const inboxAttemptWindow = "15 minutes";
const inboxAttemptLimit = 5;

export async function inboxLoginBlocked(hash: string): Promise<boolean> {
  const rows = await sql<{ count: string }>(
    `select count(*)::text as count from inbox_login_attempts where ip_hash = $1 and attempted_at > now() - interval '${inboxAttemptWindow}'`,
    [hash],
  );
  return Number(rows[0]?.count ?? 0) >= inboxAttemptLimit;
}

export async function recordInboxLoginFailure(hash: string): Promise<void> {
  await sql("insert into inbox_login_attempts (ip_hash) values ($1)", [hash]);
}

export async function clearInboxLoginFailures(hash: string): Promise<void> {
  await sql("delete from inbox_login_attempts where ip_hash = $1", [hash]);
}
