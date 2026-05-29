import Image from "next/image";
import Link from "next/link";

const amenities = [
  "InBody 570",
  "Full amenities",
  "Floor Coaching",
  "Secure lockers",
  "Showers",
  "No drop-ins",
];

export default function FacilitySection() {
  return (
    <section className="bg-[#FAF6F2]" id="about">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        <div className="grid lg:grid-cols-[642fr_531fr] gap-16 items-start">

          {/* Left: stacked images â€” large top + two smaller below */}
          <div className="flex flex-col gap-5">
            {/* Large image: 642Ã—306 */}
            <div className="relative overflow-hidden w-full" style={{ height: "306px" }}>
              <Image
                src="/images/home/facility-1.jpg"
                alt="Training floor"
                fill
                className="object-cover"
              />
            </div>

            {/* Two smaller images side by side: 316Ã—247 each */}
            <div className="grid grid-cols-2 gap-5">
              <div className="relative overflow-hidden" style={{ height: "247px" }}>
                <Image
                  src="/images/home/facility-3.jpg"
                  alt="Facility detail"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative overflow-hidden" style={{ height: "247px" }}>
                <Image
                  src="/images/home/facility-2.jpg"
                  alt="Facility detail"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: label + headline + body + amenities + CTA */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-4"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              The Facility
            </p>

            <h2
              className="text-black leading-[0.88] mb-8 text-[clamp(52px,5.5vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              3,000+ square feet. Gowanus. Private. Focused.
            </h2>

            <p
              className="text-[#474747] text-[14px] leading-[22px] mb-8"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Open-concept training floor. Free weights, barbells, kettlebells, squat racks.
              No crowds. No egos. No waiting for equipment. Just the room you need to do the work.
            </p>

            {/* Amenity tags â€” 3Ã—2 grid, each 155px Ã— 40px */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {amenities.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-center bg-[#2C2B2B] px-3"
                  style={{ height: "40px" }}
                >
                  <span
                    className="text-white text-[15px] font-medium text-center"
                    style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "13.8px" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="#consult"
              className="inline-flex items-center rounded-[10px] bg-[#FD710A] hover:bg-[#e0620a] text-white text-[13px] font-bold px-8 py-[15px] uppercase tracking-widest transition-colors"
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


