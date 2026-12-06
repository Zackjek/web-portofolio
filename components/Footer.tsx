import Link from "next/link";
import { iconFor } from "@/components/Icons";
import { contact, mailto, profile, socialLinks } from "@/lib/profile";

const nav = [
  { href: "/about", label: "About" },
  { href: "/portofolio", label: "Work" },
  { href: "/sertifikat", label: "Credentials" },
  { href: "/jurnal", label: "Journal" },
  { href: "/cv", label: "CV" },
];

export default function Footer() {
  return (
    <footer className="site-footer relative z-10 border-t border-white/[0.08]">
      <div className="page-shell grid gap-10 py-14 md:grid-cols-[1.3fr_0.7fr_0.9fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="brand-mark grid h-10 w-10 place-items-center rounded-full border border-lime-300/30 font-mono text-xs font-black">
              {profile.initials}
            </span>
            <span className="font-bold tracking-tight text-white">{profile.name}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-500">
            {profile.role} based in {profile.location.split(" — ")[0]}. Building useful,
            fast, and accessible web products.
          </p>
          <a
            href={mailto()}
            className="link-underline mt-6 inline-block text-lg font-bold tracking-tight text-white"
          >
            {contact.email}
          </a>
          <a
            href={mailto("Hello Zaky", contact.campusEmail)}
            className="mt-2 block break-all text-sm text-zinc-500 transition-colors hover:text-white"
          >
            {contact.campusEmail}
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">Explore</p>
          <ul className="mt-4 grid gap-2.5 text-sm text-zinc-400">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">Elsewhere</p>
          <ul className="mt-4 grid gap-2.5 text-sm text-zinc-400">
            {socialLinks
              .filter((link) => link.label !== "Email")
              .map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    {iconFor(link.label, "h-4 w-4")}
                    {link.label}
                    <span className="text-zinc-700">{link.handle}</span>
                  </a>
                </li>
              ))}
            <li>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                {iconFor("WhatsApp", "h-4 w-4")}
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="page-shell flex flex-col gap-2 border-t border-white/[0.06] py-6 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with Next.js · Supabase · Deployed on Vercel</span>
      </div>
    </footer>
  );
}
