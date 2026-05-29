import Image from "next/image";

export default function ChartSection() {
  return (
    <section style={{ backgroundColor: "#000000" }}>
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[107px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        {/* Header — centered */}
        <div className="text-center mb-12">
          <p
            className="text-[#FD710A] text-[25px] font-medium mb-4"
            style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
          >
            Why This Matters
          </p>
          <h2
            className="text-white leading-[0.88] mb-6 text-[clamp(52px,6vw,85px)]"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            Age Is Inevitable. Decline Is Optional.
          </h2>
          <p
            className="text-white/70 text-[18px] leading-[1.5] max-w-[800px] mx-auto"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Modern life is a disease. Sedentary work. Processed food. Constant stimulation. Chronic stress.
            Training is the counterbalance. Without it, decline. With it, decades of capacity.
          </p>
        </div>

        {/* Chart — full width, pure black bg to blend seamlessly */}
        <div className="w-full" style={{ backgroundColor: "#000000" }}>
          <Image
            src="/images/how-it-works/hiw-chart.png"
            alt="Longevity chart — trained vs untrained capacity over decades"
            width={2496}
            height={983}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
