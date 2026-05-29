const stats = [
  { value: "2019", label: "Founded" },
  { value: "135+", label: "Five-star Google reviews" },
  { value: "50+",  label: "Combined years coaching" },
  { value: "3k+",  label: "Sq ft private facility" },
];

export default function StatsBar() {
  return (
    <section className="bg-white" style={{ height: "185px" }}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[107px] h-full flex items-center">
        <div className="flex items-start justify-between w-full">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p
                className="text-[#FD710A] leading-none"
                style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "80px", lineHeight: "1" }}
              >
                {value}
              </p>
              <p
                className="text-black text-[20px] mt-1"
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
