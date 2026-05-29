"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  q: string;
  a: string;
  cta?: string;
}

interface FAQSectionProps {
  label: string;
  heading: string;
  items: FAQItem[];
  bgColor?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export default function FAQSection({
  label,
  heading,
  items,
  bgColor = "#E2E2E2",
  ctaHref = "#consult",
  ctaLabel = "Still Have Questions? Contact Us",
}: FAQSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section style={{ backgroundColor: bgColor }}>
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        <div className="text-center mb-10">
          <p
            className="text-[#FD710A] text-[25px] font-medium mb-3"
            style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
          >
            {label}
          </p>
          <h2
            className="text-[#2C2E3A] leading-[0.88] text-[clamp(52px,6vw,85px)]"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            {heading}
          </h2>
        </div>

        <div className="max-w-[909px] mx-auto">
          {items.map(({ q, a, cta }, i) => (
            <div key={i}>
              <div className="border-t border-[#BABABA]" />
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left gap-8"
              >
                <span
                  className="text-[#2C2E3A] text-[25px] font-semibold leading-[28px]"
                  style={{ fontFamily: "var(--font-league-spartan)" }}
                >
                  {q}
                </span>
                <div className="shrink-0 flex items-center justify-center w-[56px] h-[32px] border border-[#999]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="0" y="7" width="16" height="2" fill="#2C2E3A" />
                    {openIdx !== i && <rect x="7" y="0" width="2" height="16" fill="#2C2E3A" />}
                  </svg>
                </div>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIdx === i ? "max-h-60 pb-5" : "max-h-0"}`}>
                <p
                  className="text-[#2C2E3A] text-[16px] leading-[26.66px]"
                  style={{ fontFamily: "var(--font-league-spartan)", fontWeight: 400 }}
                >
                  {a}
                </p>
                {cta && (
                  <a
                    href="/pricing"
                    className="inline-block mt-3 text-[#FD710A] text-[15px] font-semibold hover:underline"
                    style={{ fontFamily: "var(--font-league-spartan)" }}
                  >
                    {cta}
                  </a>
                )}
              </div>
            </div>
          ))}
          <div className="border-t border-[#BABABA]" />
        </div>

        <div className="mt-10 text-center">
          <Link
            href={ctaHref}
            className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-8 py-[15px] uppercase tracking-widest transition-colors"
            style={{ fontFamily: "var(--font-league-spartan)" }}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

