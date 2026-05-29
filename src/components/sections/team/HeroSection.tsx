import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "526px", marginTop: "-112px" }}>
      <Image src="/images/team/team-hero.jpg" alt="Meet the team" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-[1440px] mx-auto px-6 lg:px-[100px] py-[160px] lg:py-0 lg:pt-[230px] lg:pb-[80px]">
        <p
          className="text-[#FD710A] text-[18px] lg:text-[25px] font-medium mb-4"
          style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
        >
          Meet the Team
        </p>
        <h1
          className="text-white leading-[0.88] mb-6"
          style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(40px, 6.25vw, 90px)" }}
        >
          A Department Of Coaches.<br />Not A Bench Of Trainers.
        </h1>
        <p
          className="text-white text-[16px] lg:text-[20px] leading-[1.5] mb-8 max-w-[875px]"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          A team of specialists working across three paths. Performance, Resilience, Longevity.
          Coordinated so your training evolves as you do.
        </p>
        <Link
          href="#consult"
          className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-8 py-[14px] uppercase tracking-widest transition-colors"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          Book A Free Consult
        </Link>
      </div>
    </section>
  );
}
