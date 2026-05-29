import CTASection from "@/components/shared/CTASection";

export default function HomeCTASection() {
  return (
    <CTASection
      id="consult"
      bgImage="/images/home/cta-bg.jpg"
      headline="Talk To The Owner. Book A Free Consult."
      subtitle="Thirty minutes with Brian. No script, no hard sell. We figure out if we're a fit."
      buttonText="Book A Free Consult"
      buttonHref="#"
      buttonVariant="orange"
    />
  );
}
