import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/certifications", label: "Certifications" },
  { href: "/resume", label: "Resume" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          Hruthika<span className="text-primary">Kanchi</span>
        </Link>

        <nav className="hidden md:flex gap-6 text-sm text-muted">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-foreground transition">
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="rounded-2xl bg-card border border-border px-4 py-2 text-sm hover:bg-white/5 transition"
        >
          Let’s talk
        </Link>
      </div>
    </header>
  );
}
