import { sameOrigin, unsubscribeByEmail } from "@/lib/forms";

export const runtime = "nodejs";

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 180;
}

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) {
      return Response.json({ ok: false, message: "Unable to update the email list. Please try again." }, { status: 403 });
    }
    const body = (await request.json()) as Record<string, unknown>;
    if (text(body.company, 80)) {
      return Response.json({ ok: false, message: "Unable to update the email list. Please try again." }, { status: 400 });
    }
    const email = text(body.email, 180).toLowerCase();
    if (!validEmail(email)) {
      return Response.json({ ok: false, message: "Please add a valid email." }, { status: 400 });
    }
    await unsubscribeByEmail(email);
    return Response.json({
      ok: true,
      message: "If that address is on the email list, it has been unsubscribed.",
    });
  } catch {
    return Response.json(
      { ok: false, message: "Unable to update the email list. Please try again." },
      { status: 500 },
    );
  }
}
