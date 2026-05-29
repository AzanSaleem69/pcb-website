import HeroSection      from "@/components/sections/team/HeroSection";
import StatsBar         from "@/components/sections/team/StatsBar";
import StructureSection from "@/components/sections/team/StructureSection";
import CoachesSection   from "@/components/sections/team/CoachesSection";
import PairingSection   from "@/components/sections/team/PairingSection";
import FounderSection   from "@/components/sections/team/FounderSection";
import CTASection       from "@/components/shared/CTASection";

export const metadata = {
  title: "Meet the Team | Physical Culture Brooklyn",
  description: "A department of coaches — not a bench of trainers. Meet the Performance, Resilience, and Longevity specialists at Physical Culture Brooklyn.",
};

export default function MeetTheTeamPage() {
  return (
    <main>
      <HeroSection />
      <StatsBar />
      <StructureSection />
      <CoachesSection />
      <PairingSection />
      <FounderSection />
      <CTASection
        id="consult"
        bgImage="/images/team/team-cta-bg.jpg"
        headline="Ready To Meet Your Team?"
        subtitle="Start with a free consult. We'll learn your situation, then pair you with the coach who's right for it."
        buttonText="Book A Free Consult"
        buttonHref="#"
        buttonVariant="orange"
        cardHeight={358}
      />
    </main>
  );
}
