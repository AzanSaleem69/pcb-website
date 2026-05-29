const bullets = [
  "Exact monthly rates for every program tier.",
  "Specialty coaching add-ons (rehab, women's health, sports performance, etc.).",
  "Assessment and onboarding fees.",
  "Pause, cancellation, and rollover policies.",
  "Accepted payment methods and processing details.",
  "Referral program structure.",
];

export default function InTheGuideSection() {
  return (
    <section id="pricing-guide" className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="grid lg:grid-cols-[1fr_580px] gap-12 items-start">

          {/* Left — label + headline + checklist */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-3"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              In The Guide
            </p>
            <h2
              className="text-[#2C2E3A] leading-[0.88] mb-10 text-[clamp(52px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Everything you need to decide.
            </h2>

            <ul className="space-y-5">
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <div className="shrink-0 w-[20px] h-[20px] rounded-full border-2 border-[#FD710A] flex items-center justify-center mt-0.5">
                    <svg width="10" height="8" viewBox="0 0 12 9" fill="none">
                      <path d="M1 4.5L4.5 8L11 1" stroke="#FD710A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p
                    className="text-[#474747] text-[16px] leading-[1.6]"
                    style={{ fontFamily: "var(--font-league-spartan)" }}
                  >
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — $500 price box + form */}
          <div className="bg-[#FAF6F2] p-10 flex flex-col gap-6">
            {/* Price display */}
            <div>
              <p
                className="text-[#8E8E8E] text-[14px] mb-1"
                style={{ fontFamily: "var(--font-league-spartan)" }}
              >
                Membership starts at
              </p>
              <p
                className="text-[#FD710A] leading-none"
                style={{ fontFamily: "var(--font-bebas-neue)", fontSize: "120px", lineHeight: "1" }}
              >
                $500
              </p>
              <p
                className="text-[#8E8E8E] text-[14px]"
                style={{ fontFamily: "var(--font-league-spartan)" }}
              >
                Per Month
              </p>
            </div>

            <p
              className="text-[#474747] text-[18px] font-semibold"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              Download Pricing Guide
            </p>

            {/* Form */}
            <form className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="First Name"
                  className="bg-[#FAF6F3] border border-[#E0DBD6] px-4 py-3 text-[15px] text-[#323232] outline-none focus:border-[#FD710A] transition-colors"
                  style={{ fontFamily: "var(--font-league-spartan)" }}
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="bg-white border border-[#E0DBD6] px-4 py-3 text-[15px] text-[#323232] outline-none focus:border-[#FD710A] transition-colors"
                  style={{ fontFamily: "var(--font-league-spartan)" }}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-white border border-[#E0DBD6] px-4 py-3 text-[15px] text-[#323232] outline-none focus:border-[#FD710A] transition-colors"
                  style={{ fontFamily: "var(--font-league-spartan)" }}
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="bg-white border border-[#E0DBD6] px-4 py-3 text-[15px] text-[#323232] outline-none focus:border-[#FD710A] transition-colors"
                  style={{ fontFamily: "var(--font-league-spartan)" }}
                />
              </div>
              <input
                type="text"
                placeholder="What are you considering? (optional)"
                className="bg-white border border-[#E0DBD6] px-4 py-3 text-[15px] text-[#323232] outline-none focus:border-[#FD710A] transition-colors"
                style={{ fontFamily: "var(--font-league-spartan)" }}
              />
              <button
                type="submit"
                className="bg-[#333333] hover:bg-[#222222] text-white text-[16px] font-semibold py-[15px] uppercase tracking-wider transition-colors mt-1"
                style={{ fontFamily: "var(--font-league-spartan)" }}
              >
                Send Me the Pricing Guide
              </button>
              <p
                className="text-center text-[12px] text-[#323232]"
                style={{ fontFamily: "var(--font-league-spartan)" }}
              >
                No phone call. No sales sequence. Just the PDF.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
