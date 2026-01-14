"use client";

import { useEffect, useState } from "react";

export default function TestimonialCarousel({
  items
}: {
  items: { quote: string; name: string; org: string }[];
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % items.length), 4500);
    return () => clearInterval(t);
  }, [items.length]);

  const item = items[idx];

  return (
    <div className="rounded-2xl border border-border bg-card p-8">
      <p className="text-lg leading-relaxed">“{item.quote}”</p>
      <p className="mt-4 text-sm text-muted">
        — {item.name}, {item.org}
      </p>
      <div className="mt-6 flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`h-2 w-2 rounded-full ${i === idx ? "bg-primary" : "bg-white/20"}`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
