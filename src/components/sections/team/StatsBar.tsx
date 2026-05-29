const stats = [
  { value: "2019", label: "Founded" },
  { value: "135+", label: "Five-star Google reviews" },
  { value: "50+",  label: "Combined years coaching" },
  { value: "3k+",  label: "Sq ft private facility" },
];

export default function StatsBar() {
  return (
    <section className="bg-white py-8 lg:py-0" style={{ minHeight: "185px" }}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[107px] h-full flex items-center">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 w-full">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p
                className="text-[#FD710A] leading-none"
                style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(48px, 5.5vw, 80px)", lineHeight: "1" }}
              >
                {value}
              </p>
              <p
                className="text-black text-[14px] lg:text-[20px] mt-1"
                style={{ fontFamily: "var(--font-league-spartan)" }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
