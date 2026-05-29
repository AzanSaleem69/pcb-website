"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Membership", href: "#membership" },
  { label: "Pricing", href: "/pricing" },
  { label: "Results", href: "#results" },
  { label: "Meet the Team", href: "/meet-the-team" },
  { label: "About", href: "#about" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Topbar â€” #FD710A, 42px */}
      <div className="bg-[#FD710A] flex items-center justify-center h-[42px] px-4">
        <p
          className="text-white text-[11px] font-semibold tracking-[0.12em] uppercase text-center"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          Now accepting applications for Q3 membership.{" "}
          <a href="#consult" className="underline underline-offset-2 font-bold hover:no-underline">
            Book A Free Consult â†’
          </a>
        </p>
      </div>

      {/* Nav â€” 70px, transparent â†’ solid on scroll */}
      <nav
        className={`h-[70px] px-6 lg:px-[100px] flex items-center justify-between transition-colors duration-300 ${
          scrolled ? "bg-[#0A0B0F]" : "bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/home/logo.png"
            alt="Physical Culture Brooklyn"
            width={300}
            height={34}
            className="h-[25px] w-auto"
            priority
          />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-white/85 hover:text-white text-[14px] font-medium tracking-wide transition-colors duration-150"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="#consult"
            className="hidden lg:inline-flex items-center rounded-[10px] border border-white text-white hover:bg-white hover:text-[#0A0B0F] text-[12px] font-bold px-5 py-2.5 uppercase tracking-widest transition-colors duration-150"
            style={{ fontFamily: "var(--font-league-spartan)" }}
          >
            Book A Free Consult
          </Link>
          <button
            className="lg:hidden text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#0A0B0F] border-t border-white/10 px-6 py-6 space-y-4">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="block text-[14px] font-medium text-white/80 hover:text-white py-1"
              style={{ fontFamily: "var(--font-league-spartan)" }}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="#consult"
            className="inline-block mt-2 border border-white text-white text-[12px] font-bold px-5 py-3 uppercase tracking-widest"
            style={{ fontFamily: "var(--font-league-spartan)" }}
            onClick={() => setOpen(false)}
          >
            Book A Free Consult
          </Link>
        </div>
      )}
    </header>
  );
}



