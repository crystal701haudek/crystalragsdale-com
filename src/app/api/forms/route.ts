import { handleForm } from "@/lib/forms";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const result = await handleForm(request, body);
    if (!result.ok) {
      return Response.json({ ok: false, message: result.message }, { status: result.status });
    }
    return Response.json({
      ok: true,
      message: result.message,
      unsubscribePath: result.unsubscribePath,
    });
  } catch {
    return Response.json(
      { ok: false, message: "Your message could not be saved. Please try again." },
      { status: 500 },
    );
  }
}
