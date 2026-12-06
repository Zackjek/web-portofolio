"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { contact, mailto } from "@/lib/profile";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portofolio", label: "Work" },
  { href: "/sertifikat", label: "Credentials" },
  { href: "/jurnal", label: "Journal" },
];

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let wasScrolled: boolean | null = null;
    let ticking = false;
    let frame = 0;

    const update = () => {
      ticking = false;
      const isScrolled = window.scrollY > 16;
      if (isScrolled !== wasScrolled) {
        wasScrolled = isScrolled;
        header.dataset.scrolled = isScrolled ? "true" : "false";
      }
    };

    update();
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header ref={headerRef} data-scrolled="false" className="site-header no-print fixed inset-x-0 top-0 z-50">
      <nav className="page-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <Link href="/" className="group inline-flex items-center gap-3" aria-label="Back to home">
          <span className="brand-mark grid h-10 w-10 place-items-center rounded-full border border-white/15 font-mono text-xs font-black transition-transform duration-200 group-hover:rotate-6 group-hover:border-lime-300/50">
            ZM
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-bold tracking-tight text-white">Muhammad Zaky</span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.19em] text-zinc-600">Web Developer</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.035] p-1.5 md:flex">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active ? "nav-active" : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={mailto("Let's work together")}
            className="hidden items-center gap-2 rounded-full bg-lime-300 px-4 py-2.5 text-xs font-extrabold text-[#17140f] transition-all hover:-translate-y-0.5 hover:bg-lime-200 sm:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative h-4 w-5">
              <span className={`absolute left-0 top-1 h-px w-5 bg-current transition-transform ${open ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`absolute bottom-1 left-0 h-px w-5 bg-current transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`absolute left-4 right-4 top-[4.75rem] overflow-hidden rounded-2xl border border-white/10 bg-[#0a1015]/95 shadow-2xl backdrop-blur-md transition-[opacity,transform,visibility] duration-200 md:hidden ${
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }`}
        >
          <div className="p-2">
            {links.map((link, index) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold ${
                    active ? "nav-active" : "text-zinc-300 hover:bg-white/[0.06]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[10px] opacity-60">0{index + 1}</span>
                </Link>
              );
            })}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/[0.08] p-2 pt-4">
              <a
                href={mailto("Let's work together")}
                className="rounded-xl bg-lime-300 px-4 py-3 text-center text-sm font-extrabold text-[#17140f]"
              >
                Email me
              </a>
              <Link
                href="/cv"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-white/10 px-4 py-3 text-center text-sm font-bold text-zinc-200"
              >
                View CV
              </Link>
            </div>
            <p className="px-4 pb-3 pt-1 text-center font-mono text-[10px] text-zinc-600">{contact.email}</p>
          </div>
        </div>
      </nav>
    </header>
  );
}
