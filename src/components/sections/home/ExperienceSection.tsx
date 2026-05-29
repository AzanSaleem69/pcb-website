import Image from "next/image";

const photoCards = [
  {
    src: "/images/home/experience-1.jpg",
    title: "Results Manager",
    desc: "One point of contact who owns your progress.",
  },
  {
    src: "/images/home/experience-2.jpg",
    title: "Specialist Coaches",
    desc: "Six coaches across six disciplines.",
  },
  {
    src: "/images/home/experience-3.jpg",
    title: "Your Program",
    desc: "Built for you. Adjusted as you go.",
  },
];

const avatars = [
  { src: "/images/home/avatar-1.png" },
  { src: "/images/home/avatar-2.png" },
  { src: "/images/home/avatar-3.png" },
  { src: "/images/home/avatar-4.png" },
];

export default function ExperienceSection() {
  return (
    <section className="bg-[#FAF6F2]" id="membership">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >

        {/* Top 2-col: label+headline LEFT | body+avatars RIGHT */}
        <div className="grid lg:grid-cols-[587fr_581fr] gap-16 items-start mb-12">

          {/* Left: label + headline */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-4"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              The Experience
            </p>
            <h2
              className="text-black leading-[0.88] text-[clamp(52px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Most gyms sell access. We provide coaching.
            </h2>
          </div>

          {/* Right: body text + avatar row — no justify-between, natural spacing */}
          <div className="flex flex-col gap-5">
            <p
              className="text-[#474747] text-[14px] leading-[22px]"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Every member works with a dedicated Results Manager, a specialist coaching team,
              and a personalized program that adjusts as your life does. The coaching,
              programming, and progress tracking are handled. Your job is to show up and do the work.
            </p>

            {/* Stacked avatars + badge */}
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {avatars.map((a, i) => (
                  <div
                    key={i}
                    className="w-[45px] h-[45px] rounded-full border-2 border-[#FAF6F2] overflow-hidden relative"
                    style={{ marginLeft: i === 0 ? 0 : "-10px", zIndex: 10 - i }}
                  >
                    <Image src={a.src} alt="Member" fill className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#24C690]" />
                <p
                  className="text-[#000000] text-[15px] font-semibold"
                  style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "20px" }}
                >
                  Seven Years. 135+ Five-Star Reviews. One Standard.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Photo cards row: 3 × 400×296 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {photoCards.map(({ src, title, desc }) => (
            <div key={title}>
              <div className="relative overflow-hidden" style={{ height: "296px" }}>
                <Image src={src} alt={title} fill className="object-cover" />
              </div>
              <div className="pt-5">
                <h3
                  className="text-black text-[30px] leading-[36px] mb-2"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-[#474747] text-[14px] leading-[18px]"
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
