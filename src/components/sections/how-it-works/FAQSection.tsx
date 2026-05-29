import FAQSection from "@/components/shared/FAQSection";

const faqs = [
  {
    q: "How often do I need to train?",
    a: "Most members train 3–4 times per week. Your Results Manager will build a frequency that matches your goals, recovery capacity, and schedule.",
  },
  {
    q: "What if I travel frequently?",
    a: "We build travel-friendly programming for every client who needs it. Your coach will adapt your plan so you can train in a hotel gym, at home, or wherever you are — and pick up seamlessly when you're back.",
  },
  {
    q: "Do I have to commit long-term?",
    a: "Our memberships run on 4-week billing cycles with no lock-in contracts. Most clients stay for years because they see results — not because they have to. We earn your renewal every month.",
  },
  {
    q: "What if I'm coming back from an injury?",
    a: "Many of our clients come to us post-injury or managing chronic pain. We conduct a full movement assessment before writing any programme and work closely with physiotherapists when needed.",
  },
];

export default function HowItWorksFAQSection() {
  return (
    <FAQSection
      label="Common Questions"
      heading="Frequently Asked Questions"
      items={faqs}
      bgColor="#E6E6E6"
    />
  );
}
