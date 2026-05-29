import Image from "next/image";

const cards = [
  { label: "FOUNDATION", sub: "Built Physical Culture",  bg: "#FD710A", color: "#FFFFFF" },
  { label: "MISSION",    sub: "Serious Training Culture", bg: "#333333", color: "#FFFFFF" },
  { label: "JOURNEY",    sub: "Wall Street to Fitness",   bg: "#E3E3E3", color: "#333333" },
];

export default function FounderSection() {
  return (
    <section className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[107px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[580px_1fr] gap-10 lg:gap-16 items-start">

          {/* LEFT — photo */}
          <div className="relative overflow-hidden h-[300px] lg:h-[577px]">
            <Image
              src="/images/team/team-brian.jpg"
              alt="Brian Velez — Founder"
              fill
              className="object-cover"
            />
          </div>

          {/* RIGHT — content */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-3"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              The Founder
            </p>
            <h2
              className="text-black leading-[0.88] mb-4 text-[clamp(48px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Brian Velez &middot; Founder
            </h2>
            <p
              className="text-black text-[20px] font-medium mb-6"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              Brooklyn Native &middot; Wall Street Alum
            </p>
            <p
              className="text-[#474747] text-[14px] leading-[1.7] mb-10"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Former Wall Street professional. Brooklyn native. Built Physical Culture in 2019 to create
              what he couldn&rsquo;t find for himself — a gym that treated training like the serious,
              lifelong practice it is, staffed by coaches who knew what they were doing and respected
              their clients&rsquo; intelligence.
            </p>

            {/* 3 stat cards — stacked on mobile, side-by-side on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-3">
              {cards.map(({ label, sub, bg, color }) => (
                <div
                  key={label}
                  className="p-5"
                  style={{ backgroundColor: bg, minHeight: "115px" }}
                >
                  <p
                    className="leading-none mb-2"
                    style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(22px, 3vw, 28px)", color }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-[13px] lg:text-[15px] leading-tight"
                    style={{ fontFamily: "var(--font-league-spartan)", color }}
                  >
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
