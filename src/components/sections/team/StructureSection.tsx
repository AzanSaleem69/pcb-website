import Image from "next/image";
import Link from "next/link";

export default function StructureSection() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[107px]" style={{ paddingTop: "50px", paddingBottom: "80px" }}>
        <div className="grid grid-cols-1 lg:grid-cols-[580px_1fr] gap-10 lg:gap-[57px] items-center">

          {/* LEFT - image */}
          <div className="relative overflow-hidden h-[280px] lg:h-[564px]">
            <Image
              src="/images/team/team-structure-panel.jpg"
              alt="Coaching structure"
              fill
              className="object-cover"
            />
          </div>

          {/* RIGHT - text */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-3"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              How We&rsquo;re Structured
            </p>
            <h2
              className="text-black leading-[0.88] mb-8 text-[clamp(40px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Hire A Team, Not A Trainer.
            </h2>
            <p
              className="text-[#474747] text-[14px] leading-[1.7] mb-10"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              One trainer knows one approach. A coaching department knows what to do when your
              situation changes, when you&rsquo;re hurt, when you&rsquo;re pregnant, when you&rsquo;re
              training for a sport, when your goal shifts from strength to longevity. Your Results
              Manager coordinates across the team so you always have the right coach for what&rsquo;s
              in front of you.
            </p>
            <Link
              href="#consult"
              className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-10 py-[15px] uppercase tracking-widest transition-colors"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              Book A Free Consult
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
