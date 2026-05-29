export default function HonestNoteSection() {
  return (
    <section className="bg-white">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[100px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="max-w-[791px]">
          <p
            className="text-[#FD710A] text-[25px] font-medium mb-3"
            style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
          >
            An honest note.
          </p>
          <h2
            className="text-[#2C2E3A] leading-[0.88] mb-8 text-[clamp(48px,5.5vw,75px)]"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            Price matters. Fit matters more.
          </h2>

          <p
            className="text-[#474747] text-[16px] leading-[1.7]"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            We don&rsquo;t lead with price because the wrong price conversation sends the wrong people in the door.
            If you&rsquo;re serious about getting unstuck, the pricing guide will make sense. If you&rsquo;re not,
            it won&rsquo;t — and that&rsquo;s fine. You&rsquo;ll get the PDF immediately. No phone call. No sales
            sequence. If it lines up with what you&rsquo;re looking for, apply. If it doesn&rsquo;t, no hard feelings.
          </p>
        </div>
      </div>
    </section>
  );
}
