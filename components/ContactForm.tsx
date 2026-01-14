"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    "Portfolio inquiry"
  )}&body=${encodeURIComponent(`Name: ${name}
Email: ${email}

${msg}`)}`;

  return (
    <form className="rounded-2xl border border-border bg-card p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="text-sm">
          <span className="text-muted">Name</span>
          <input
            className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted">Email</span>
          <input
            className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
          />
        </label>
      </div>

      <label className="text-sm block mt-4">
        <span className="text-muted">Message</span>
        <textarea
          className="mt-2 w-full min-h-[140px] rounded-xl border border-border bg-background px-3 py-3 outline-none"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Tell me what you're looking for..."
        />
      </label>

      <a
        href={mailto}
        className="mt-5 inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 font-medium text-white hover:opacity-95 transition"
      >
        Send message
      </a>

      <p className="mt-3 text-xs text-muted">
        This form opens your email app (no backend needed). You can also email me directly at {site.email}.
      </p>
    </form>
  );
}
