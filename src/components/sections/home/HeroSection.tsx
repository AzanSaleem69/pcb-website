import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden min-h-[703px]"
      style={{ marginTop: "-112px" }}
    >
      <div className="absolute inset-0 bg-[#111111]">
        <Image
          src="/images/home/hero-bg.jpg"
          alt="Physical Culture Brooklyn training facility"
          fill
          className="object-cover object-[center_20%]"
          priority
          quality={90}
        />
      </div>
      <div className="absolute inset-0 bg-black/65" />

      {/* Centered content — 699px wide matching Figma canvas */}
      <div
        className="relative z-10 w-full max-w-[699px] mx-auto text-center flex flex-col items-center px-4 lg:px-0"
        style={{ paddingTop: "clamp(130px, 18vw, 216px)", paddingBottom: "clamp(60px, 8vw, 90px)" }}
      >
        <p
          className="text-white text-[25px] font-medium mb-4"
          style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
        >
          Physical Culture &middot; Brooklyn
        </p>

        <h1
          className="text-white leading-[0.88] whitespace-nowrap"
          style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "clamp(52px, 6.94vw, 100px)" }}
        >
          Train Smart. Live Strong.
        </h1>

        <p
          className="text-white text-[20px] font-medium mt-6 mb-10 max-w-[647px]"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          A Private Training Gym In Brooklyn For High Performers
        </p>

        <Link
          href="#consult"
          className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-8 py-[15px] uppercase tracking-widest transition-colors duration-150"
          style={{ fontFamily: "var(--font-league-spartan)" }}
        >
          Book A Free Consult
        </Link>
      </div>
    </section>
  );
}
