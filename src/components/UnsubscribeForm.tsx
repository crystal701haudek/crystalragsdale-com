"use client";

import { FormEvent, useState } from "react";

export function UnsubscribeForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: String(data.get("email") ?? ""),
          company: String(data.get("company") ?? ""),
        }),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        setStatus("err");
        setMessage(result.message || "Unable to update the email list. Please try again.");
        return;
      }
      setStatus("ok");
      setMessage(result.message || "If that address is on the email list, it has been unsubscribed.");
      form.reset();
    } catch {
      setStatus("err");
      setMessage("Unable to update the email list. Please try again.");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate style={{ maxWidth: 420, marginTop: 20 }}>
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="fl">
        <label htmlFor="unsubscribe-email">Email</label>
        <input id="unsubscribe-email" name="email" type="email" autoComplete="email" required />
      </div>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Updating…" : "Unsubscribe"}
      </button>
      {message ? (
        <p className={`form-status ${status === "ok" ? "ok" : "err"}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
