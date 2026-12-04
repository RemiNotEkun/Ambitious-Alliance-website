"use client";

import { useState } from "react";
import { services } from "@/data/services";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-2 focus:ring-brand/20";
const label = "block text-sm font-medium text-ink";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="grid h-full min-h-[320px] place-items-center rounded-2xl bg-tint-gold p-10 text-center">
        <div>
          <h3 className="font-serif text-3xl italic text-ink">Thank you.</h3>
          <p className="mt-3 text-[16px] leading-relaxed text-ink/70">
            Your enquiry has been sent. We will review it and get back to you.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm font-medium text-brand-600 underline underline-offset-4"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5">
      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Full Name
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email Address
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Phone Number
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} />
        </label>
        <label className={label}>
          Company Name
          <input name="company" maxLength={160} autoComplete="organization" className={field} />
        </label>
      </div>

      <label className={`${label} block`}>
        Service of Interest
        <select name="service" defaultValue="" className={field}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </label>

      <label className={`${label} block`}>
        Tell Us About Your Project
        <textarea
          name="message"
          required
          rows={6}
          maxLength={4000}
          className={`${field} resize-y`}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-brand px-8 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}