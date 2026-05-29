import HeroSection from "@/components/sections/home/HeroSection";
import TrustedBy from "@/components/sections/home/TrustedBy";
import ProblemSection from "@/components/sections/home/ProblemSection";
import ExperienceSection from "@/components/sections/home/ExperienceSection";
import TeamSection from "@/components/sections/home/TeamSection";
import PathwaysSection from "@/components/sections/home/PathwaysSection";
import FacilitySection from "@/components/sections/home/FacilitySection";
import ResultsSection from "@/components/sections/home/ResultsSection";
import FAQSection from "@/components/sections/home/FAQSection";
import CTASection from "@/components/sections/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustedBy />
      <ProblemSection />
      <ExperienceSection />
      <TeamSection />
      <PathwaysSection />
      <FacilitySection />
      <ResultsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
