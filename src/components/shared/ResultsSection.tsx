import Image from "next/image";

interface ResultsSectionProps {
  photo: string;
  reviewerSrc: string;
  reviewQuote: string;
  id?: string;
}

const stats = [
  { value: "2019", label: "Founded" },
  { value: "135+", label: "Five-star reviews" },
  { value: "50+",  label: "Combined years" },
  { value: "3K+",  label: "Sq ft private space" },
];

export default function ResultsSection({ photo, reviewerSrc, reviewQuote, id }: ResultsSectionProps) {
  return (
    <section id={id} className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        <div className="text-center mb-10">
          <p
            className="text-[#FD710A] text-[25px] font-medium mb-3"
            style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
          >
            Results
          </p>
          <h2
            className="text-[#2C2E3A] leading-[0.88] text-[clamp(52px,6vw,85px)] max-w-[913px] mx-auto"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            Seven years. 135+ five-star reviews. One standard.
          </h2>
        </div>

        <div className="grid lg:grid-cols-[481fr_737fr] gap-5 items-stretch">

          {/* Left — photo + stats */}
          <div className="relative overflow-hidden" style={{ minHeight: "455px" }}>
            <Image src={photo} alt="Physical Culture results" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex flex-col justify-between p-[50px]">
              <div className="grid grid-cols-2 gap-6">
                {stats.map(({ value, label }) => (
                  <div key={label}>
                    <p className="text-white text-[18px] font-medium" style={{ fontFamily: "var(--font-league-spartan)" }}>
                      {value} {label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-white/80 text-[16px] leading-[1.5]" style={{ fontFamily: "var(--font-dm-sans)" }}>
                We&rsquo;ve been coaching Brooklyn high performers since 2019. The people who stay
                &mdash; and most do stay for years.
              </p>
            </div>
          </div>

          {/* Right — review card */}
          <div className="bg-[#FAF6F2]" style={{ minHeight: "455px" }}>
            <div className="p-10 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-6">
                <Image src="/images/home/google-logo.png" alt="Google" width={39} height={39} className="object-contain" />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FD710A">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-[#2C2E3A] text-[16px] leading-[1.6] mb-6 flex-1" style={{ fontFamily: "var(--font-dm-sans)" }}>
                &ldquo;{reviewQuote}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-[57px] h-[57px] rounded-full overflow-hidden">
                    <Image src={reviewerSrc} alt="Reviewer" fill className="object-cover" />
                  </div>
                  <div style={{ fontFamily: "var(--font-league-spartan)" }}>
                    <p className="text-[#2C2E3A] text-[15px] font-semibold">Physical Culture Member</p>
                    <p className="text-[#777] text-[13px]">Brooklyn, NY</p>
                  </div>
                </div>
                <a href="#" className="text-[#FD710A] text-[24px] font-medium hover:underline" style={{ fontFamily: "var(--font-league-spartan)" }}>
                  See all results &rarr;
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
