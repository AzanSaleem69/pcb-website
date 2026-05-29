import Image from "next/image";
import Link from "next/link";

export default function WhyItWorksSection() {
  return (
    <section className="relative overflow-hidden bg-[#2C2B2B]">
      <Image
        src="/images/how-it-works/hiw-why-bg.jpg"
        alt="Why this works background"
        fill
        className="object-cover opacity-40"
      />

      <div
        className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-[107px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left â€” text */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-3"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              Why This Works
            </p>
            <h2
              className="text-white leading-[0.88] mb-8 text-[clamp(48px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              You Show Up. We Handle the Rest.
            </h2>
            <p
              className="text-white/70 text-[14px] leading-[1.7] mb-4"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              You don&rsquo;t need another app. You don&rsquo;t need another podcast. You don&rsquo;t need
              to read another article about zone 2 cardio.
            </p>
            <p
              className="text-white/70 text-[14px] leading-[1.7] mb-10"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              You need a real system with real humans who know your history and are paid to care about
              your progress. That&rsquo;s what coaching is. That&rsquo;s what we do.
            </p>
            <Link
              href="#"
              className="inline-flex items-center rounded-[10px] border border-white text-white hover:bg-white hover:text-[#0A0B0F] text-[13px] font-bold px-8 py-[15px] uppercase tracking-widest transition-colors"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              Download Pricing Guide
            </Link>
          </div>

          {/* Right â€” image */}
          <div className="relative overflow-hidden" style={{ height: "564px" }}>
            <Image
              src="/images/how-it-works/hiw-why-panel.jpg"
              alt="Coaching in action"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

