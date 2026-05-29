import Image from "next/image";
import Link from "next/link";

const steps = [
  { num: "1", text: "Free consult with Brian to learn your situation",        bg: "#FD710A", textColor: "#FFFFFF" },
  { num: "2", text: "Paired with your primary coach based on goals and needs", bg: "#333333", textColor: "#FFFFFF" },
  { num: "3", text: "Your team flexes as your situation changes",              bg: "#C4C4C4", textColor: "#474747" },
];

export default function PairingSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <Image src="/images/team/team-pairing-bg.jpg" alt="" fill className="object-cover opacity-10" />
      <div
        className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-[107px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        <p
          className="text-[#FD710A] text-[25px] font-medium mb-3"
          style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
        >
          How it Works
        </p>
        <h2
          className="text-black leading-[0.88] mb-12 text-[clamp(52px,6vw,85px)] max-w-[573px]"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          You Don&rsquo;t Pick A Coach. We Pair You.
        </h2>

        {/* 3 cards â€” 400px each, 20px gaps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {steps.map(({ num, text, bg, textColor }) => (
            <div
              key={num}
              className="flex flex-col justify-between p-8"
              style={{ backgroundColor: bg, minHeight: "201px" }}
            >
              <p
                style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "75px", lineHeight: "1", color: textColor }}
              >
                {num}
              </p>
              <p
                className="text-[20px] leading-[1.4] mt-4"
                style={{ fontFamily: "var(--font-league-spartan)", color: textColor }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="#consult"
          className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-10 py-[15px] uppercase tracking-widest transition-colors"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          Book A Free Consult
        </Link>
      </div>
    </section>
  );
}

