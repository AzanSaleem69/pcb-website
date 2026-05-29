import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "526px", marginTop: "-112px" }}>
      <Image
        src="/images/pricing/pricing-hero.jpg"
        alt="Pricing hero"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />

      <div
        className="relative z-10 flex flex-col items-center justify-center text-center max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "230px", paddingBottom: "100px" }}
      >
        <p
          className="text-[#FD710A] text-[25px] font-medium mb-4"
          style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
        >
          Pricing
        </p>
        <h1
          className="text-white leading-[0.88] mb-6 text-[clamp(56px,7vw,100px)] max-w-[1030px]"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          One anchor. Full details on request.
        </h1>
        <p
          className="text-white text-[20px] leading-[1.5] mb-8 max-w-[875px]"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          Membership starts at $500 per month. For complete pricing rates by program, specialty
          add&#8209;ons, pause policies, and payment structures download the pricing guide.
        </p>
        <Link
          href="#pricing-guide"
          className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-10 py-[15px] uppercase tracking-widest transition-colors"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          Download Pricing Guide
        </Link>
      </div>
    </section>
  );
}

