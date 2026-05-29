"use client";

import Image from "next/image";

const logos = [
  { src: "/images/home/logo-microsoft.png", alt: "Microsoft", w: 140, h: 30 },
  { src: "/images/home/logo-google.png",    alt: "Google",    w: 100, h: 34 },
  { src: "/images/home/logo-meta.png",      alt: "Meta",      w: 148, h: 30 },
  { src: "/images/home/logo-goldman.png",   alt: "Goldman Sachs", w: 80, h: 34 },
  { src: "/images/home/logo-amazon.png",    alt: "Amazon",    w: 112, h: 34 },
];

// Duplicate for seamless loop
const track = [...logos, ...logos];

export default function TrustedBy() {
  return (
    <section className="bg-[#E2E2E2] overflow-hidden" style={{ height: "185px" }}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[107px] h-full flex flex-col items-center justify-center gap-6">

        {/* Headline */}
        <p
          className="text-[#2C2E3A] text-[30px] font-semibold text-center leading-none"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          Trusted by Professionals From Leading Companies
        </p>

        {/* Auto-scrolling logo track */}
        <div className="w-full overflow-hidden relative">
          <div
            className="flex items-center gap-16"
            style={{ animation: "logoScroll 18s linear infinite", width: "max-content" }}
          >
            {track.map(({ src, alt, w, h }, i) => (
              <div key={`${alt}-${i}`} className="shrink-0 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity">
                <Image
                  src={src}
                  alt={alt}
                  width={w}
                  height={h}
                  className="object-contain"
                  style={{ maxHeight: "34px", width: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      <style jsx global>{`
        @keyframes logoScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
