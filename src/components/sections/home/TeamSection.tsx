import Image from "next/image";
import Link from "next/link";

export default function TeamSection() {
  return (
    <section id="team" className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        <div className="grid lg:grid-cols-[552fr_643fr] gap-12 items-start">

          {/* Left: large team photo — 552×430 */}
          <div className="relative overflow-hidden" style={{ height: "430px" }}>
            <Image
              src="/images/home/team-photo.jpg"
              alt="Physical Culture coaching team"
              fill
              className="object-cover"
            />
          </div>

          {/* Right: content */}
          <div className="flex flex-col justify-center h-full" style={{ paddingTop: "19px" }}>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-4"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              The Team
            </p>

            <h2
              className="leading-[0.88] mb-8 text-[clamp(52px,5.5vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)", color: "#000000" }}
            >
              A department of coaches. Not a bench of trainers.
            </h2>

            <p
              className="text-[14px] leading-[22px] mb-10 max-w-[526px]"
              style={{ fontFamily: "var(--font-dm-sans)", color: "#474747" }}
            >
              Our coaching staff includes specialists in sports medicine, strength and conditioning,
              athletic training, women&rsquo;s health, and nutrition. You work with one dedicated
              Results Manager and you have access to the full department whenever your situation
              calls for it.
            </p>

            <Link
              href="/meet-the-team"
              className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-8 py-[15px] uppercase tracking-widest transition-colors self-start"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              Meet the Team
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
