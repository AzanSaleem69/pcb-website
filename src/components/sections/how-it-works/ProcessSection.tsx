const steps = [
  {
    title: "Step 1: Free Consult Call",
    body: "A 30-minute call with Brian, the owner. We talk through your history, goals, and what's gotten in the way. By the end of the call, we've confirmed the fit, set expectations, and matched you with the right coach for your situation.",
  },
  {
    title: "Step 2: Physical Assessment",
    body: "You come in for a full assessment with your assigned coach. InBody 570 body composition scan, movement screen, strength baseline, injury history. This is also where you meet your coach in person, get a feel for the floor, and walk out with a clear baseline.",
  },
  {
    title: "Step 3: Start Personal Training",
    body: "Your coach builds your program from the assessment data. Sessions are booked on a flexible schedule. Your coach is on the floor every session, watching the reps, making corrections, and keeping the progression honest.",
  },
  {
    title: "Step 4: Full Gym Access",
    body: "Membership includes open access to the gym outside of your coached sessions. Train on your own with additional programming from your coach if you want it. Floor coaches are available to assist when you're in.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[107px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        {/* Header row — label + headline left, subtitle right */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12 items-end">
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-3"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              The Process
            </p>
            <h2
              className="text-[#2C2E3A] leading-[0.88] text-[clamp(52px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Your Personal Roadmap
            </h2>
          </div>
          <p
            className="text-[#474747] text-[20px] leading-[1.5] lg:pb-2"
            style={{ fontFamily: "var(--font-league-spartan)" }}
          >
            Train For Performance. Train For Resilience. Train For Longevity.
            <br />A coaching system built for high performers.
          </p>
        </div>

        {/* 2×2 step cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {steps.map(({ title, body }, i) => (
            <div key={i} className="bg-[#F5F5F5] p-10 flex gap-6">
              {/* Checkmark circle */}
              <div className="shrink-0 w-[38px] h-[38px] rounded-full border-2 border-[#FD710A] flex items-center justify-center mt-1">
                <svg width="16" height="12" viewBox="0 0 20 14" fill="none">
                  <path d="M1 7L7 13L19 1" stroke="#FD710A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h3
                  className="text-[#2C2E3A] text-[22px] font-bold mb-3"
                  style={{ fontFamily: "var(--font-league-spartan)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-[#474747] text-[14px] leading-[1.6]"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
