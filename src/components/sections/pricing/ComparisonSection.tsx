import Image from "next/image";

const rows = [
  { feature: "Flexible Booking",             pcb: true,  other: false },
  { feature: "Long-Term Health Strategy",    pcb: true,  other: false },
  { feature: "Customised Training Program",  pcb: true,  other: false },
  { feature: "Strength & Fitness Testing",   pcb: true,  other: false },
  { feature: "Nutrition & Lifestyle Coaching", pcb: true, other: false },
  { feature: "Private Environment",          pcb: true,  other: false },
];

function Check({ on }: { on: boolean }) {
  return on ? (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <circle cx="19" cy="19" r="18" stroke="#FD710A" strokeWidth="2" />
      <path d="M11 19.5L16.5 25L27 13" stroke="#FD710A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <circle cx="19" cy="19" r="18" stroke="#474747" strokeWidth="2" />
      <path d="M13 13L25 25M25 13L13 25" stroke="#474747" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function ComparisonSection() {
  return (
    <section className="bg-[#EAEAEA]">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        {/* Header */}
        <p
          className="text-[#FD710A] text-[25px] font-medium mb-3"
          style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
        >
          discipline
        </p>
        <h2
          className="text-[#2C2E3A] leading-[0.88] mb-4 text-[clamp(52px,6vw,85px)]"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          Not just a gym. A lifelong solution for your health.
        </h2>
        <p
          className="text-[#474747] text-[16px] mb-12 max-w-[800px]"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Not all gyms are built for executive health. Discover the Physical Culture program and how it compares to commercial gyms.
        </p>

        {/* Comparison table */}
        <div className="max-w-[992px] bg-[#FAF6F2] overflow-hidden">

          {/* Header row */}
          <div className="grid grid-cols-[1fr_200px_200px] border-b border-[#E0DBD6]">
            <div className="p-6" />
            <div className="p-6 flex items-center justify-center border-l border-[#E0DBD6]">
              <Image
                src="/images/pricing/pcb-logo-table.jpg"
                alt="Physical Culture Brooklyn"
                width={166}
                height={23}
                className="object-contain h-[22px] w-auto"
              />
            </div>
            <div className="p-6 flex items-center justify-center border-l border-[#E0DBD6]">
              <span
                className="text-[#2C2E3A] text-[16px] font-semibold text-center"
                style={{ fontFamily: "var(--font-league-spartan)" }}
              >
                Commercial PT&rsquo;s
              </span>
            </div>
          </div>

          {/* Clientele row */}
          <div className="grid grid-cols-[1fr_200px_200px] border-b border-[#E0DBD6]">
            <div className="p-6">
              <p className="text-[#2C2E3A] text-[16px] font-semibold" style={{ fontFamily: "var(--font-league-spartan)" }}>
                Clientele
              </p>
            </div>
            <div className="p-6 flex items-center justify-center border-l border-[#E0DBD6]">
              <span className="text-[#FD710A] text-[14px] font-semibold text-center" style={{ fontFamily: "var(--font-league-spartan)" }}>
                For Executives &amp; Founders
              </span>
            </div>
            <div className="p-6 flex items-center justify-center border-l border-[#E0DBD6]">
              <span className="text-[#474747] text-[14px] text-center" style={{ fontFamily: "var(--font-league-spartan)" }}>
                Open to everyone
              </span>
            </div>
          </div>

          {/* Feature rows */}
          {rows.map(({ feature, pcb, other }) => (
            <div key={feature} className="grid grid-cols-[1fr_200px_200px] border-b border-[#E0DBD6] last:border-b-0">
              <div className="p-6 flex items-center">
                <p className="text-[#2C2E3A] text-[16px] font-semibold" style={{ fontFamily: "var(--font-league-spartan)" }}>
                  {feature}
                </p>
              </div>
              <div className="p-6 flex items-center justify-center border-l border-[#E0DBD6]">
                <Check on={pcb} />
              </div>
              <div className="p-6 flex items-center justify-center border-l border-[#E0DBD6]">
                <Check on={other} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
