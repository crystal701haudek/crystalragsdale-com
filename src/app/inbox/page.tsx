"use client";

import { FormEvent, useEffect, useState } from "react";

type Submission = {
  id: number;
  kind: string;
  payload: Record<string, unknown>;
  emailed: boolean;
  created_at: string;
};

type Subscriber = {
  id: number;
  name: string;
  email: string;
  created_at: string;
  unsubscribed_at: string | null;
};

export default function InboxPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submissions, setSubmissions] = useState<Submission[] | null>(null);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  async function load() {
    const response = await fetch("/api/inbox", { cache: "no-store" });
    if (!response.ok) {
      setSubmissions(null);
      return false;
    }
    const data = (await response.json()) as { submissions: Submission[]; subscribers: Subscriber[] };
    setSubmissions(data.submissions);
    setSubscribers(data.subscribers);
    return true;
  }

  useEffect(() => {
    void load();
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/inbox", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setError(data.message || "Unable to open the inbox.");
      return;
    }
    setPassword("");
    await load();
  }

  return (
    <section className="inbox">
      <div className="wrap">
        <h1>Private inbox</h1>
        <p style={{ margin: "12px 0 20px" }}>This page is only for Crystal. Visitor messages are not listed publicly.</p>
        {submissions === null ? (
          <form className="form" onSubmit={onSubmit} style={{ maxWidth: 420 }}>
            <div className="fl">
              <label htmlFor="inbox-password">Password</label>
              <input
                id="inbox-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
            </div>
            <button className="btn primary" type="submit">
              Open inbox
            </button>
            {error ? <p className="form-status err">{error}</p> : null}
          </form>
        ) : (
          <>
            <h2>Messages</h2>
            <table>
              <thead>
                <tr>
                  <th>When</th>
                  <th>Type</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((item) => (
                  <tr key={item.id}>
                    <td>{new Date(item.created_at).toLocaleString()}</td>
                    <td>{item.kind}</td>
                    <td>
                      <pre>{JSON.stringify(item.payload, null, 2)}</pre>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h2 style={{ marginTop: 32 }}>Email list</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.unsubscribed_at ? "Unsubscribed" : "Subscribed"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </section>
  );
}
