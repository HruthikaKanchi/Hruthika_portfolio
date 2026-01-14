import Link from "next/link";

export function PrimaryButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 font-medium text-white hover:opacity-95 transition"
    >
      {label}
    </Link>
  );
}

export function SecondaryButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-2xl border border-border bg-card px-5 py-3 font-medium hover:bg-white/5 transition"
    >
      {label}
    </Link>
  );
}
