import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "526px", marginTop: "-112px" }}>
      <Image
        src="/images/how-it-works/hiw-hero.jpg"
        alt="How It Works hero"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/65" />

      <div
        className="relative z-10 flex flex-col items-center justify-center text-center max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "220px", paddingBottom: "100px" }}
      >
        <p
          className="text-[#FD710A] text-[25px] font-medium mb-4"
          style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
        >
          How it Works
        </p>
        <h1
          className="text-white leading-[0.88] mb-6 text-[clamp(60px,7vw,100px)]"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          A System, Not a Schedule.
        </h1>
        <p
          className="text-white text-[20px] leading-[1.4] mb-8 max-w-[756px]"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          From first conversation to steady practice â€” here&rsquo;s exactly what working with us looks like.
        </p>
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

