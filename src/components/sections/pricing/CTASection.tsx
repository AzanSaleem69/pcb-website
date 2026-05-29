import CTASection from "@/components/shared/CTASection";

export default function PricingCTASection() {
  return (
    <CTASection
      bgImage="/images/pricing/pricing-cta-bg.jpg"
      headline="Not ready to apply? Start with the pricing."
      subtitle="Full rates, inclusions, and specialty add-ons — one PDF. No phone call required."
      buttonText="Download Pricing Guide"
      buttonHref="#pricing-guide"
      buttonVariant="white"
    />
  );
}
