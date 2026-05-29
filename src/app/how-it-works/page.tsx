import HeroSection from "@/components/sections/how-it-works/HeroSection";
import ProcessSection from "@/components/sections/how-it-works/ProcessSection";
import ChartSection from "@/components/sections/how-it-works/ChartSection";
import PathwaysSection from "@/components/sections/how-it-works/PathwaysSection";
import WhyItWorksSection from "@/components/sections/how-it-works/WhyItWorksSection";
import FAQSection from "@/components/sections/how-it-works/FAQSection";
import CTASection from "@/components/sections/home/CTASection";

export const metadata = {
  title: "How It Works | Physical Culture Brooklyn",
  description:
    "A system, not a schedule. Discover the Physical Culture Brooklyn process — from free consult to personalised coaching.",
};

export default function HowItWorksPage() {
  return (
    <>
      <HeroSection />
      <ProcessSection />
      <ChartSection />
      <PathwaysSection />
      <WhyItWorksSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
