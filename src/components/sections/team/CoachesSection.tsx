import Image from "next/image";

interface Coach {
  name: string;
  primary: string;
  secondary: string;
  specialties: string;
  bio: string;
  photo?: string;
}

interface Pathway {
  id: string;
  heading: string;
  description: string;
  bg: string;
  headingColor: string;
  descColor: string;
  nameColor: string;
  infoColor: string;
  tagStyle: "white-outline" | "white-fill-orange" | "gray-outline";
  coaches: Coach[];
}

const pathways: Pathway[] = [
  {
    id: "performance",
    heading: "Performance",
    description: "For athletes, competitors, and high-output professionals who train to be the best.",
    bg: "#FD710A",
    headingColor: "#000000",
    descColor: "#FFFFFF",
    nameColor: "#FFFFFF",
    infoColor: "rgba(255,255,255,0.85)",
    tagStyle: "white-outline",
    coaches: [
      {
        name: "Zack Zweifel, MS, CSCS",
        primary: "Performance", secondary: "Resilience",
        specialties: "Sport-specific conditioning · Power development · Return-to-sport protocols",
        bio: "Bio copy to come. Zack brings elite-level programming experience across professional and collegiate athletes. His methods prioritize peak output without compromising structural integrity over time.",
        photo: "/images/team/team-zack.jpg",
      },
      {
        name: "Steve Reyes",
        primary: "Performance", secondary: "Resilience",
        specialties: "Sport-specific conditioning · Power development · Return-to-sport protocols",
        bio: "Bio copy to come. Steve brings elite-level programming experience across professional and collegiate athletes. His methods prioritize peak output without compromising structural integrity over time.",
        photo: "/images/team/team-steve.jpg",
      },
    ],
  },
  {
    id: "resilience",
    heading: "Resilience",
    description: "For coming back stronger than ever. Injury, surgery, chronic conditions, life transitions.",
    bg: "#000000",
    headingColor: "#FD710A",
    descColor: "#FFFFFF",
    nameColor: "#FFFFFF",
    infoColor: "rgba(255,255,255,0.85)",
    tagStyle: "white-fill-orange",
    coaches: [
      {
        name: "Rivera, MS, ATC, CSCS",
        primary: "Resilience", secondary: "Longevity",
        specialties: "Post-surgical rehab · Chronic pain · Movement re-education",
        bio: "Bio copy to come. Alicia bridges clinical physical therapy and performance coaching — a rare combination that allows her to take clients from post-op clearance all the way to peak function.",
        photo: "/images/team/team-rivera.jpg",
      },
      {
        name: "Sixth Coach — To Be Confirmed",
        primary: "Resilience", secondary: "Longevity",
        specialties: "Athletic training · Chronic injury management · Functional movement screening",
        bio: "Bio copy to come. With a background rooted in athletic training, this coach specializes in keeping high-demand individuals training through adversity intelligently, not just harder.",
        photo: undefined,
      },
    ],
  },
  {
    id: "longevity",
    heading: "Longevity",
    description: "For the long game. Strong, lean, energized across decades.",
    bg: "#EAEAEA",
    headingColor: "#000000",
    descColor: "#474747",
    nameColor: "#000000",
    infoColor: "#474747",
    tagStyle: "gray-outline",
    coaches: [
      {
        name: "John Tracey",
        primary: "Longevity", secondary: "Resilience",
        specialties: "Muscle preservation · Metabolic health · 40+ population",
        bio: "Bio copy to come. John works primarily with clients in their 40s, 50s, and beyond — designing programs that maintain lean mass, protect joints, and sustain energy across decades of active living.",
        photo: "/images/team/team-john.jpg",
      },
      {
        name: "Chantel Bermejo",
        primary: "Longevity", secondary: "Resilience",
        specialties: "Women's health · Prenatal, postpartum, perimenopause",
        bio: "Bio copy to come. Chantel's practice centers on the hormonal, structural, and life-stage factors that make women's longevity training uniquely complex — and uniquely powerful when done right.",
        photo: "/images/team/team-chantel.jpg",
      },
    ],
  },
];

function TagPill({ label, style }: { label: string; style: Pathway["tagStyle"] }) {
  if (style === "white-fill-orange") {
    return (
      <span
        className="px-3 py-[8px] text-[12px] bg-white"
        style={{ fontFamily: "var(--font-league-spartan)", color: "#FD710A" }}
      >
        {label}
      </span>
    );
  }
  if (style === "white-outline") {
    return (
      <span
        className="px-3 py-[8px] text-[12px] border border-white/70 text-white"
        style={{ fontFamily: "var(--font-league-spartan)" }}
      >
        {label}
      </span>
    );
  }
  return (
    <span
      className="px-3 py-[8px] text-[12px] border border-[#2C2E3A]/40"
      style={{ fontFamily: "var(--font-league-spartan)", color: "#474747" }}
    >
      {label}
    </span>
  );
}

export default function CoachesSection() {
  return (
    <section>
      {/* Section header */}
      <div className="bg-white">
        <div
          className="max-w-[1440px] mx-auto px-6 lg:px-[107px]"
          style={{ paddingTop: "60px", paddingBottom: "40px" }}
        >
          <p
            className="text-[#FD710A] text-[20px] lg:text-[25px] font-medium mb-3"
            style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
          >
            The Coaches
          </p>
          <h2
            className="text-[#2C2E3A] leading-[0.88] mb-4 text-[clamp(40px,6vw,85px)]"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            Three Paths. One Coaching Team.
          </h2>
          <p
            className="text-[#474747] text-[14px]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Each coach leads one path and covers a second. The team handles the rest.
          </p>
        </div>
      </div>

      {/* Pathway blocks */}
      {pathways.map(({ id, heading, description, bg, headingColor, descColor, nameColor, infoColor, tagStyle, coaches }) => (
        <div key={id} style={{ backgroundColor: bg }}>
          <div
            className="max-w-[1440px] mx-auto px-6 lg:px-[107px]"
            style={{ paddingTop: "50px", paddingBottom: "60px" }}
          >

            {/* Top row: heading + description — stacked on mobile, side-by-side on desktop */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-10">
              <h3
                className="leading-[0.88] text-[clamp(40px,5vw,85px)]"
                style={{ fontFamily: "var(--font-bebas-neue)", color: headingColor }}
              >
                {heading}
              </h3>
              <p
                className="text-[16px] lg:text-[20px] leading-[1.4] md:text-right md:max-w-[526px]"
                style={{ fontFamily: "var(--font-league-spartan)", color: descColor }}
              >
                {description}
              </p>
            </div>

            {/* Coach cards */}
            <div className="flex flex-col gap-10 lg:gap-[58px]">
              {coaches.map((coach) => (
                <div key={coach.name} className="flex flex-col md:grid md:grid-cols-[260px_1fr] md:gap-10 lg:gap-[120px] items-start gap-6">

                  {/* Photo */}
                  <div className="relative overflow-hidden w-full h-[240px] md:h-[256px] md:w-[260px] shrink-0">
                    {coach.photo ? (
                      <Image src={coach.photo} alt={coach.name} fill className="object-cover" />
                    ) : (
                      <div
                        className="w-full h-full flex flex-col items-center justify-center gap-3"
                        style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                      >
                        <span
                          className="text-[60px] leading-none"
                          style={{ fontFamily: "var(--font-bebas-neue)", color: "rgba(255,255,255,0.25)" }}
                        >
                          ?
                        </span>
                        <span
                          className="text-[15px]"
                          style={{ fontFamily: "var(--font-league-spartan)", color: "rgba(255,255,255,0.3)" }}
                        >
                          Photo not available
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div>
                    <p
                      className="text-[26px] lg:text-[30px] leading-tight mb-3"
                      style={{ fontFamily: "var(--font-bebas-neue)", color: nameColor }}
                    >
                      {coach.name}
                    </p>
                    <div className="flex gap-2 flex-wrap mb-4">
                      <TagPill label={`Primary: ${coach.primary}`} style={tagStyle} />
                      <TagPill label={`Secondary: ${coach.secondary}`} style={tagStyle} />
                    </div>
                    <p
                      className="text-[13px] leading-[1.7]"
                      style={{ fontFamily: "var(--font-dm-sans)", color: infoColor }}
                    >
                      <span className="font-semibold">{coach.specialties}</span>
                      <br /><br />
                      {coach.bio}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
