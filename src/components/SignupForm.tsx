"use client";

import { FormEvent, useState } from "react";

export function SignupForm({ id }: { id?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");
  const [unsubscribePath, setUnsubscribePath] = useState("");
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    setUnsubscribePath("");
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "signup",
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          company: String(data.get("company") ?? ""),
          startedAt,
        }),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string; unsubscribePath?: string };
      if (!response.ok || !result.ok) {
        setStatus("err");
        setMessage(result.message || "Your signup could not be saved. Please try again.");
        return;
      }
      setStatus("ok");
      const thanks = result.message || "Thank you for joining the email list.";
      setMessage(
        result.unsubscribePath
          ? `${thanks} You can unsubscribe at any time from the link saved with this signup.`
          : thanks,
      );
      if (result.unsubscribePath) setUnsubscribePath(result.unsubscribePath);
      form.reset();
    } catch {
      setStatus("err");
      setMessage("Your signup could not be saved. Please try again.");
    }
  }

  return (
    <form className="form" id={id} onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="fl">
        <label htmlFor={`${id ?? "signup"}-name`}>Name</label>
        <input id={`${id ?? "signup"}-name`} name="name" autoComplete="name" required />
      </div>
      <div className="fl">
        <label htmlFor={`${id ?? "signup"}-email`}>Email</label>
        <input id={`${id ?? "signup"}-email`} name="email" type="email" autoComplete="email" required />
      </div>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Signing up…" : "Sign Up"}
      </button>
      {message ? (
        <p className={`form-status ${status === "ok" ? "ok" : "err"}`} role="status">
          {message}{" "}
          {status === "ok" && unsubscribePath ? <a href={unsubscribePath}>Unsubscribe</a> : null}
        </p>
      ) : null}
    </form>
  );
}
