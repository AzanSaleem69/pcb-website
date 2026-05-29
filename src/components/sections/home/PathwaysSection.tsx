import Image from "next/image";

const pathways = [
  {
    src: "/images/home/pathway-1.jpg",
    title: "Performance",
    desc: "For athletes, competitors, and high-output professionals who train to be the best.",
  },
  {
    src: "/images/home/pathway-2.jpg",
    title: "Rehabilitation",
    desc: "For coming back stronger than ever. Injury, surgery, chronic conditions, life transitions.",
  },
  {
    src: "/images/home/pathway-3.jpg",
    title: "Longevity",
    desc: "For the long game. Strong, lean, energized across decades.",
  },
];

export default function PathwaysSection() {
  return (
    <section className="relative overflow-hidden" id="membership">
      {/* Background image + dark overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/home/pathways-bg.jpg"
          alt="Pathways background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ background: "rgba(44,43,43,0.85)" }} />
      </div>

      <div
        className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        {/* Centered header */}
        <div className="text-center mb-10">
          <p
            className="text-[#FD710A] text-[25px] font-medium mb-3"
            style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
          >
            Pathways
          </p>
          <h2
            className="text-white leading-[0.88] text-[clamp(52px,6vw,85px)] mb-4"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            Three Paths. One System.
          </h2>
          <p
            className="text-white/70 text-[20px]"
            style={{ fontFamily: "var(--font-dm-sans)", lineHeight: "21px" }}
          >
            Pick your primary. Our coaching team handles the rest.
          </p>
        </div>

        {/* 3 photo cards â€” 400Ã—296 each, gap 19px */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pathways.map(({ src, title, desc }) => (
            <div key={title}>
              {/* Photo */}
              <div className="relative overflow-hidden" style={{ height: "296px" }}>
                <Image
                  src={src}
                  alt={title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card info below photo */}
              <div className="pt-5">
                <h3
                  className="text-white text-[30px] leading-[36px] mb-2"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-white/70 text-[14px] leading-[18px]"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

