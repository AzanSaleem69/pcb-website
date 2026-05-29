import HeroSection       from "@/components/sections/pricing/HeroSection";
import InTheGuideSection from "@/components/sections/pricing/InTheGuideSection";
import ComparisonSection from "@/components/sections/pricing/ComparisonSection";
import ResultsSection    from "@/components/sections/pricing/ResultsSection";
import HonestNoteSection from "@/components/sections/pricing/HonestNoteSection";
import CTASection        from "@/components/sections/pricing/CTASection";

export const metadata = {
  title: "Pricing | Physical Culture Brooklyn",
  description: "Membership starts at $500 per month. Download the full pricing guide — no phone call required.",
};

export default function PricingPage() {
  return (
    <main>
      <HeroSection />
      <InTheGuideSection />
      <ComparisonSection />
      <ResultsSection />
      <HonestNoteSection />
      <CTASection />
    </main>
  );
}
