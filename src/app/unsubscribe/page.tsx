import { UnsubscribeForm } from "@/components/UnsubscribeForm";
import { sql } from "@/lib/db";

export const metadata = { title: "Unsubscribe", robots: { index: false, follow: false } };

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  let message = "";
  if (token && /^[a-f0-9]{48}$/.test(token)) {
    const rows = await sql<{ id: string }>(
      "update subscribers set unsubscribed_at = now() where unsubscribe_token = $1 and unsubscribed_at is null returning id::text as id",
      [token],
    );
    if (rows[0]?.id) message = "You have been unsubscribed from the email list.";
    else {
      const existing = await sql("select id from subscribers where unsubscribe_token = $1", [token]);
      if (existing[0]) message = "You are already unsubscribed from the email list.";
      else message = "This unsubscribe link is missing or no longer valid.";
    }
  }

  return (
    <section className="inbox">
      <div className="wrap">
        <h1>Email list</h1>
        {message ? <p style={{ marginTop: 16 }}>{message}</p> : null}
        <p style={{ marginTop: 16 }}>
          Enter the email address you used to join the list. You can also use the unsubscribe link from your signup
          confirmation.
        </p>
        <UnsubscribeForm />
      </div>
    </section>
  );
}
