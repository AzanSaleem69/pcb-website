import FAQSection from "@/components/shared/FAQSection";

const faqs = [
  {
    q: "Can I join Physical Culture Brooklyn without a dedicated coach?",
    a: "Yes, we offer an Unlimited Open Gym membership for $200 every 4 weeks, available only to experienced clients who follow their own training program. This is subject to owner approval.",
  },
  {
    q: "What are your pricing plans?",
    a: "Our membership options are designed around your coaching needs — from open gym access to fully managed programming. Pricing is shared during your free consultation so we can match the right package to your goals.",
    cta: "View detailed pricing →",
  },
  {
    q: "What should I do if I need to pause or cancel my membership?",
    a: "Life happens. We offer flexible pause options for existing members. Simply contact your Results Manager at least 7 days before your billing cycle and they will handle everything.",
  },
  {
    q: "Do you offer discounts for couples joining together?",
    a: "Yes — we have a couples membership option that provides a meaningful saving versus two individual memberships. Ask about it during your consultation.",
  },
];

export default function HomeFAQSection() {
  return (
    <FAQSection
      label="FAQ"
      heading="Frequently Asked Questions"
      items={faqs}
      bgColor="#E2E2E2"
    />
  );
}
