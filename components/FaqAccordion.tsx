export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I book a self-drive car or bike with N E Wonder Wheels?",
    answer:
      "You can browse our cars and Royal Enfield bikes online, select your preferred model, and submit the booking form or tap any 'Book on WhatsApp' button. Your details open directly in WhatsApp (9435037043), and our team confirms availability, rental tariff, and required documents before finalizing your booking.",
  },
  {
    question: "Is my booking confirmed immediately after submitting the website form?",
    answer:
      "No. Submitting the booking form prepares a pre-filled WhatsApp enquiry message addressed to N E Wonder Wheels. Every booking request requires direct confirmation from our team based on vehicle availability for your chosen dates.",
  },
  {
    question: "Which vehicles are currently available for self-drive rental?",
    answer:
      "Our listed car fleet includes the Tata Curvv, Hyundai Creta, and Maruti Swift Dzire. Our listed bike fleet includes the Royal Enfield 450, Royal Enfield 440, and Royal Enfield 411. Each vehicle is displayed separately on its respective rental page.",
  },
  {
    question: "Where is your pickup location in Guwahati?",
    answer:
      "N E Wonder Wheels is located at R R Palace, Silpukhuri, Behind Hotel Rhino, Guwahati, 781003, Kamrup (M), Assam. You can open our location directly in Google Maps from the Contact page.",
  },
  {
    question: "How can I check rental prices, security deposits, and fuel policies?",
    answer:
      "Current rental rates, deposit details, kilometer terms, and vehicle specifications are shared directly upon enquiry so you receive accurate information for your travel dates. Message us on WhatsApp at 9435037043 or email ne.wonderwheels@gmail.com.",
  },
  {
    question: "What documents are needed for self-drive pickup?",
    answer:
      "Requirements may vary by vehicle type and route. Please message us on WhatsApp when sending your booking request and our team will share the exact valid driving licence and ID documentation needed prior to handover.",
  },
];

export function FaqAccordion({ items = FAQ_ITEMS }: { items?: FaqItem[] }) {
  return (
    <div className="faq-accordion space-y-3.5">
      {items.map((item, idx) => (
        <details key={idx} open={idx === 0}>
          <summary>{item.question}</summary>
          <div className="px-5 sm:px-6 pb-5 pt-0.5 pl-12 sm:pl-14 text-sm sm:text-[15px] leading-relaxed text-[#445B73]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
