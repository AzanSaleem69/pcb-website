import Image from "next/image";
import Link from "next/link";

interface CTASectionProps {
  bgImage: string;
  headline: string;
  subtitle: string;
  buttonText: string;
  buttonHref: string;
  buttonVariant?: "orange" | "white";
  id?: string;
  cardHeight?: number;
}

export default function CTASection({
  bgImage,
  headline,
  subtitle,
  buttonText,
  buttonHref,
  buttonVariant = "orange",
  id,
  cardHeight = 462,
}: CTASectionProps) {
  return (
    <section id={id} className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        <div
          className="relative overflow-hidden w-full"
          style={{ height: `${cardHeight}px`, borderRadius: "50px 50px 0 0" }}
        >
          <Image src={bgImage} alt={headline} fill className="object-cover" />
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center max-w-[791px] mx-auto px-6">
            <h2
              className="text-white leading-[0.88] mb-6 text-[clamp(48px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              {headline}
            </h2>
            <p
              className="text-white/80 text-[22px] leading-[1.4] mb-8"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {subtitle}
            </p>
            <Link
              href={buttonHref}
              className={`inline-flex items-center rounded-[10px] text-[13px] font-bold px-10 py-[15px] uppercase tracking-widest transition-colors ${
                buttonVariant === "white"
                  ? "bg-white hover:bg-[#FAF6F2] text-[#2C2E3A]"
                  : "bg-[#FD710A] hover:bg-[#e0620a] text-white"
              }`}
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              {buttonText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

