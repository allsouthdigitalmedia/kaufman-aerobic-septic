export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

// Homepage FAQs — rendered visibly on `/` and injected word-for-word into FAQPage JSON-LD.
export const homepageFaqs: FaqItem[] = [
  {
    question: "Why is my aerobic septic alarm buzzing or showing a red light?",
    answer:
      "A red light and buzzer usually mean either the water level in your pump tank is too high or your air pump stopped pushing air. Start by pressing the silence button on the box, then check your home's main breaker panel for a tripped breaker. If the breaker is fine and the light stays on after pausing laundry for 10 to 15 hours, call a licensed technician to inspect the aerator, float switches, and spray pump.",
    category: "Alarms & Repairs",
  },
  {
    question: "Do I really have to keep a maintenance contract forever in Kaufman County?",
    answer:
      "Yes. Even though Texas allows homeowners in some other counties to maintain their own aerobic system after two years, Kaufman County requires a continuous maintenance contract with a TCEQ-licensed maintenance provider for the life of the system. Renewals must be filed 30 days before your current contract expires, along with a $25 county renewal fee.",
    category: "County Rules & Contracts",
  },
  {
    question: "Can I put swimming pool chlorine tablets or bleach in my septic chlorinator?",
    answer:
      "No—never use swimming pool chlorine tablets or liquid bleach in an aerobic septic system. Only use wastewater-grade calcium hypochlorite septic tablets. Pool tablets contain chemical stabilizers that can create dangerous gas inside a closed septic tube and kill the helpful bacteria cleaning your tank.",
    category: "Care & Safety",
  },
  {
    question: "How much does an aerobic septic system cost in Kaufman County?",
    answer:
      "A new aerobic septic installation in Kaufman County typically costs $10,000 to $20,000, plus roughly $1,100 to $2,700 for soil testing, system design, and county permits. Ongoing annual maintenance contracts usually run $200 to $400 per year. Common repairs run about $500 to $1,200 for an air pump replacement, $200 to $500 for control panel work, and $50 to $150 for a broken spray head.",
    category: "Costs",
  },
  {
    question: "Why do almost all homes in Kaufman County use aerobic septic instead of a regular septic tank?",
    answer:
      "Kaufman County sits on heavy Blackland Prairie clay soil that holds water and drains too slowly for old-school gravity septic fields. An aerobic treatment unit uses an air pump to help good bacteria clean wastewater inside the tank before spraying it across your yard or sending it through drip lines. County rules also generally require at least 1 usable acre to permit a new system.",
    category: "How Aerobic Septic Works",
  },
  {
    question: "I just bought a house in Forney, Terrell, or Crandall—what do I need to do with the septic permit?",
    answer:
      "Your septic permit transfers automatically with the house at closing, but the maintenance contract does not carry over automatically in your name. You must sign and file a new maintenance contract with Kaufman County Development Services—or the City of Terrell if you live inside Terrell's septic jurisdiction—right away to stay compliant.",
    category: "Buying & Selling",
  },
];

// Additional FAQs included on `/faq/` alongside `homepageFaqs`.
// Every visible FAQ on `/faq/` comes from `allFaqs` and matches `FAQPage` JSON-LD word-for-word.
export const additionalFaqs: FaqItem[] = [
  {
    question: "How often does my aerobic septic system get inspected?",
    answer:
      "Standard aerobic systems in Kaufman County must be inspected every 4 months, which equals 3 scheduled visits per year. A TCEQ-licensed individual checks your air pump, sprays, chlorine, and water clarity, leaves a service tag on-site, and files the report with Kaufman County Development Services or the City of Terrell.",
    category: "County Rules & Contracts",
  },
  {
    question: "How often do I need to pump an aerobic septic tank?",
    answer:
      "Most Kaufman County families need their aerobic tank pumped every 3 to 5 years, depending on how many people live in the home and whether you use a garbage disposal. Your technician checks the sludge level during routine 4-month visits and will tell you before it gets too full. Pumping usually costs $400 to $750.",
    category: "Care & Safety",
  },
  {
    question: "What happens if my maintenance contract lapsed or I missed the renewal deadline?",
    answer:
      "Don't panic—getting back on track is straightforward. Sign a new contract with a TCEQ-licensed provider, schedule a catch-up inspection so they can verify everything is working, and have them file your signed contract and $25 renewal fee with Kaufman County Development Services.",
    category: "County Rules & Contracts",
  },
  {
    question: "Why are my septic sprinklers spraying during the middle of the day?",
    answer:
      "Most aerobic systems are set on a timer to spray late at night or early in the morning when nobody is in the yard. If your sprinklers start running at noon, a power outage likely knocked your control panel clock out of sync, or the timer switch got flipped to manual. A technician can reset the timer or replace a worn timer module during a quick visit.",
    category: "Alarms & Repairs",
  },
  {
    question: "Why is my yard soggy or smelling bad near the septic tanks or sprinkler heads?",
    answer:
      "A soggy patch or strong odor usually points to a broken sprinkler head, a cracked PVC line under the grass, an empty chlorine tube, or an air pump that stopped feeding oxygen to the tank. Keep kids and pets away from standing water and call for service so a technician can find the leak or restore air flow.",
    category: "Alarms & Repairs",
  },
  {
    question: "Should I get a separate septic inspection before buying a home in Kaufman County?",
    answer:
      "Yes—a standard home inspector usually does not open septic tanks, test air pressure, or verify float switches and spray zones. A dedicated real estate aerobic septic inspection catches hidden issues like a failing $1,000+ pump, cracked risers, or an expired county contract before you close.",
    category: "Buying & Selling",
  },
  {
    question: "What is the difference between an aerator and a spray pump?",
    answer:
      "An aerator is simply the air pump that sits outside near your tank and pushes oxygen down to the good bacteria breaking down waste. The spray pump (also called the effluent pump) sits inside the last tank and pushes the cleaned, chlorinated water out to your yard sprinklers or drip lines.",
    category: "How Aerobic Septic Works",
  },
  {
    question: "What should I never flush or pour down the drain with an aerobic septic system?",
    answer:
      "Keep flushable wipes, feminine products, paper towels, cooking grease, paint, harsh drain openers, and antibiotics out of your drains. Even wipes labeled flushable do not break down in the tank and quickly wrap around pumps and float switches, causing expensive repairs.",
    category: "Care & Safety",
  },
];

export const allFaqs: FaqItem[] = [...homepageFaqs, ...additionalFaqs];
