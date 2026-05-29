import Link from "next/link";

const cards = [
  {
    num: "01",
    title: "Time-poor",
    body: "Career, family, and leadership leave no room — health is the first thing sacrificed.",
    bg: "#FD710A",
    numColor: "#FFFFFF",
    titleColor: "#FFFFFF",
    bodyColor: "#FFFFFF",
  },
  {
    num: "02",
    title: "Stuck without progress",
    body: "Years of effort with no coherent system or meaningful progression to show for it.",
    bg: "#333333",
    numColor: "#FFFFFF",
    titleColor: "#FFFFFF",
    bodyColor: "#FFFFFF",
  },
  {
    num: "03",
    title: "Information overload",
    body: "Modern fitness advice is abundant, conflicting, and shallow.",
    bg: "#E3E3E3",
    numColor: "#333333",
    titleColor: "#333333",
    bodyColor: "#333333",
  },
];

export default function ProblemSection() {
  return (
    <section id="how-it-works" className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        <div className="grid lg:grid-cols-[643fr_531fr] gap-16 items-start">

          {/* Left column */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-4"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              Who It&rsquo;s For
            </p>
            <h2
              className="text-black leading-[0.88] mb-6 text-[clamp(52px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Built for the life you actually have.
            </h2>
            <p
              className="text-black text-[20px] font-medium mb-5"
              style={{ fontFamily: "var(--font-dm-sans)", lineHeight: "25px" }}
            >
              &ldquo;You&rsquo;re not broken. Modern life is.&rdquo;
            </p>
            <p
              className="text-[#474747] text-[14px] leading-[22px] mb-10"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              You&rsquo;re busy. You&rsquo;ve tried. You know training matters. But between work,
              family, and the sheer weight of modern life, consistency slips. So does progress.
              We&rsquo;ve worked with hundreds of professionals in this exact spot &mdash; and we&rsquo;ve
              built our entire operation around getting them unstuck.
            </p>
            <Link
              href="#consult"
              className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-8 py-[15px] uppercase tracking-widest transition-colors"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              Book A Free Consult
            </Link>
          </div>

          {/* Right column — 3 cards with correct Figma bg colors */}
          <div className="space-y-[20px]">
            {cards.map(({ num, title, body, bg, numColor, titleColor, bodyColor }) => (
              <div
                key={num}
                className="flex items-stretch overflow-hidden"
                style={{ height: "130px", backgroundColor: bg }}
              >
                {/* Number */}
                <div className="flex items-center justify-center w-[90px] shrink-0 h-full">
                  <span
                    className="leading-none"
                    style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "75px", color: numColor }}
                  >
                    {num}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center h-full px-4 py-4">
                  <h3
                    className="text-[25px] font-medium mb-1"
                    style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px", color: titleColor }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-[14px] leading-[22px]"
                    style={{ fontFamily: "var(--font-dm-sans)", color: bodyColor }}
                  >
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
