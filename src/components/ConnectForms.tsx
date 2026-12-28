"use client";

import { FormEvent, useMemo, useState } from "react";

const inquiries = [
  "Speaking",
  "Sales training",
  "Confident Communication with Crystal course",
  "Media inquiry",
  "Book reading or signing",
  "Other",
];

const subjects = [
  "Signed copy request",
  "Reading or event",
  "Speaking inquiry",
  "Sales training inquiry",
  "Confident Communication with Crystal course",
  "More Than The Mic",
  "Choosing Texas Real Estate Group",
  "Media inquiry",
  "Something else",
];

async function postForm(payload: Record<string, unknown>) {
  const response = await fetch("/api/forms", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as { ok?: boolean; message?: string };
  if (!response.ok || !result.ok) {
    throw new Error(result.message || "Your message could not be saved. Please try again.");
  }
  return result.message || "Thank you for reaching out! I'll be in touch soon.";
}

export function BookingForm({ initialInquiry }: { initialInquiry?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");
  const [startedAt] = useState(() => Date.now());
  const preselected = useMemo(
    () => (initialInquiry && inquiries.includes(initialInquiry) ? initialInquiry : ""),
    [initialInquiry],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const selected = data.getAll("inquiry").map(String);
    setStatus("sending");
    setMessage("");
    try {
      const thanks = await postForm({
        kind: "booking",
        name: String(data.get("name") ?? ""),
        organization: String(data.get("organization") ?? ""),
        email: String(data.get("email") ?? ""),
        inquiry: selected,
        dates: String(data.get("dates") ?? ""),
        location: String(data.get("location") ?? ""),
        audience: String(data.get("audience") ?? ""),
        notes: String(data.get("notes") ?? ""),
        company: String(data.get("company") ?? ""),
        startedAt,
      });
      setStatus("ok");
      setMessage(thanks);
      form.reset();
    } catch (error) {
      setStatus("err");
      setMessage(error instanceof Error ? error.message : "Your request could not be saved. Please try again.");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-grid">
        <div className="fl">
          <label htmlFor="booking-name">Name</label>
          <input id="booking-name" name="name" autoComplete="name" required />
        </div>
        <div className="fl">
          <label htmlFor="booking-org">Organization</label>
          <input id="booking-org" name="organization" autoComplete="organization" />
        </div>
        <div className="fl">
          <label htmlFor="booking-email">Email</label>
          <input id="booking-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <fieldset className="choice">
        <legend>Type of inquiry</legend>
        {inquiries.map((item) => (
          <label key={item}>
            <input type="checkbox" name="inquiry" value={item} defaultChecked={item === preselected} />
            {item}
          </label>
        ))}
      </fieldset>
      <div className="form-grid">
        <div className="fl">
          <label htmlFor="booking-dates">Preferred date(s)</label>
          <input id="booking-dates" name="dates" />
        </div>
        <div className="fl">
          <label htmlFor="booking-location">Location / city</label>
          <input id="booking-location" name="location" />
        </div>
      </div>
      <div className="fl">
        <label htmlFor="booking-audience">Approximate audience size and age group</label>
        <input id="booking-audience" name="audience" />
      </div>
      <div className="fl">
        <label htmlFor="booking-notes">Anything else I should know?</label>
        <textarea id="booking-notes" name="notes" />
      </div>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Request"}
      </button>
      {message ? (
        <p className={`form-status ${status === "ok" ? "ok" : "err"}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}

export function ContactForm({ initialSubject }: { initialSubject?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");
  const [startedAt] = useState(() => Date.now());
  const selected = initialSubject && subjects.includes(initialSubject) ? initialSubject : "";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const thanks = await postForm({
        kind: "contact",
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        subject: String(data.get("subject") ?? ""),
        message: String(data.get("message") ?? ""),
        company: String(data.get("company") ?? ""),
        startedAt,
      });
      setStatus("ok");
      setMessage(thanks);
      form.reset();
    } catch (error) {
      setStatus("err");
      setMessage(error instanceof Error ? error.message : "Your message could not be saved. Please try again.");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="fl">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" autoComplete="name" required />
      </div>
      <div className="fl">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="fl">
        <label htmlFor="contact-subject">Subject</label>
        <select id="contact-subject" name="subject" defaultValue={selected} required>
          <option value="">Choose a subject</option>
          {subjects.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="fl">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" required />
      </div>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send"}
      </button>
      {message ? (
        <p className={`form-status ${status === "ok" ? "ok" : "err"}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
