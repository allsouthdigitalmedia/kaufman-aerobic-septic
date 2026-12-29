export interface AlarmRow {
  symptom: string;
  likelyCause: string;
  checkFirst: string;
  typicalFix: string;
}

export interface CostRow {
  service: string;
  costRange: string;
  details: string;
}

export interface ContractRow {
  item: string;
  included: string;
  notes: string;
}

export const alarmTroubleshootingRows: AlarmRow[] = [
  {
    symptom: "Red light & buzzer on, no hum from outside air pump",
    likelyCause: "Tripped breaker or failed air pump (aerator) diaphragm",
    checkFirst: "Press silence, then check your main house breaker panel",
    typicalFix: "Reset tripped breaker, rebuild diaphragm, or replace air pump ($500–$1,200)",
  },
  {
    symptom: "Red light comes on right after heavy rain or extra guests",
    likelyCause: "High water level in the pump tank",
    checkFirst: "Pause laundry and dishwashers for 10–15 hours",
    typicalFix: "Water clears on its own overnight; if not, test spray pump or check for groundwater leak",
  },
  {
    symptom: "Buzzer keeps going off even when water use is low",
    likelyCause: "Stuck float switch or failing control panel relay",
    checkFirst: "Check whether the alarm clears after silencing and resetting breaker once",
    typicalFix: "Replace tangled/bad float switch or repair control panel ($200–$500)",
  },
  {
    symptom: "Alarm stays on and yard sprinklers never turn on",
    likelyCause: "Failed effluent (spray) pump, bad timer, or clogged spray head",
    checkFirst: "Look for a dark, wet puddle around one sprinkler head or a silent pump tank",
    typicalFix: "Swap clogged spray head ($50–$150), reset timer, or replace spray pump",
  },
  {
    symptom: "No alarm, but yard smells like sewage when sprinklers run",
    likelyCause: "Empty chlorine tube or weak air pump",
    checkFirst: "Check if the air pump is humming softly and if septic tablets ran out",
    typicalFix: "Refill with wastewater-grade calcium hypochlorite tablets or service the aerator",
  },
];

export const costBreakdownRows: CostRow[] = [
  {
    service: "New Aerobic Septic System Install",
    costRange: "$10,000 – $20,000",
    details: "System size (bedrooms), spray vs. drip layout, trenching, and tree clearing",
  },
  {
    service: "Soil Testing, Design & County Permits",
    costRange: "$1,100 – $2,700",
    details: "Required site evaluation, Blackland clay design plan, and county permit fees",
  },
  {
    service: "Annual Maintenance Contract (3 Visits/Yr)",
    costRange: "$200 – $400 / year",
    details: "Includes 4-month TCEQ inspections, tags, and county reporting (plus $25 county renewal fee)",
  },
  {
    service: "Air Pump (Aerator) Replacement",
    costRange: "$500 – $1,200",
    details: "Depends on pump brand, capacity, and whether a diaphragm rebuild is possible",
  },
  {
    service: "Control Panel Repair",
    costRange: "$200 – $500",
    details: "Timers, relays, alarm buzzers, surge damage, or wiring repairs",
  },
  {
    service: "Spray Head Replacement",
    costRange: "$50 – $150",
    details: "Mower-damaged sprinkler heads, clogged nozzles, or riser fixes",
  },
  {
    service: "Septic Tank Pumping (Every 3–5 Years)",
    costRange: "$400 – $750",
    details: "Based on tank gallon size, access lid depth, and sludge thickness",
  },
];

export const contractComparisonRows: ContractRow[] = [
  {
    item: "Scheduled 4-Month Inspections (3x per year)",
    included: "Included",
    notes: "Required checkups spaced every 4 months by a TCEQ-licensed individual",
  },
  {
    item: "On-Site Inspection Tag & County Reporting",
    included: "Included",
    notes: "Filed with Kaufman County Development Services (or City of Terrell inside city OSSF limits)",
  },
  {
    item: "Air Pump, Float, Sprinkler & Chlorine Check",
    included: "Included",
    notes: "Verifies air pressure, spray pattern, alarm function, and water clarity",
  },
  {
    item: "County Contract Renewal Fee",
    included: "Usually Extra ($25)",
    notes: "Kaufman County charges a $25 fee when filing renewals 30 days before expiration",
  },
  {
    item: "Calcium Hypochlorite Septic Tablets",
    included: "Often Extra",
    notes: "Some plans include basic refills; most homeowners buy septic-grade buckets separately",
  },
  {
    item: "Emergency Alarm Trips & Replacement Parts",
    included: "Usually Extra",
    notes: "Air pumps, spray pumps, float switches, and broken sprinkler heads are billed separately",
  },
  {
    item: "Septic Tank Pumping (Sludge Removal)",
    included: "Not Included",
    notes: "Done every 3–5 years by a licensed pumper when your tech notes high sludge",
  },
];
