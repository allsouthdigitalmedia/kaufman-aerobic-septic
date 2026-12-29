export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export const serviceLinks: NavLink[] = [
  {
    label: "Aerobic Septic Installation",
    href: "/aerobic-septic-installation/",
    description: "New & replacement systems built for Kaufman County clay soil",
  },
  {
    label: "Emergency Repair & Alarm Help",
    href: "/aerobic-septic-repair/",
    description: "Red light & buzzer troubleshooting, fast local service",
  },
  {
    label: "Mandatory Maintenance Contracts",
    href: "/mandatory-maintenance-contracts/",
    description: "Stay compliant with Kaufman County's lifetime contract rule",
  },
  {
    label: "4-Month System Inspections",
    href: "/aerobic-system-inspections/",
    description: "TCEQ-licensed tagging, county reports & lapsed contract catch-up",
  },
  {
    label: "Air Pump & Control Panel Repair",
    href: "/septic-air-pump-control-panel-repair/",
    description: "Aerators, diaphragms, stuck float switches & alarm boxes",
  },
  {
    label: "Sprinkler Head & Drip Line Repair",
    href: "/sprinkler-head-drip-line-repair/",
    description: "Broken spray heads, soggy yards, timers & chlorine care",
  },
  {
    label: "Real Estate Septic Inspections",
    href: "/real-estate-septic-inspections/",
    description: "Pre-closing checks & contract transfers for home buyers",
  },
];

export const cityLinks: NavLink[] = [
  {
    label: "Forney, TX",
    href: "/forney-tx/",
    description: "Forney & Heartland lots, new-to-septic setups & alarm calls",
  },
  {
    label: "Terrell, TX",
    href: "/terrell-tx/",
    description: "City of Terrell OSSF & rural East Kaufman service",
  },
  {
    label: "Crandall, TX",
    href: "/crandall-tx/",
    description: "Crandall & Combine acreage installs & maintenance",
  },
  {
    label: "Kaufman, TX",
    href: "/kaufman-tx/",
    description: "Kaufman, Scurry, Kemp & county-seat rural properties",
  },
];

export const mainNavLinks: NavLink[] = [
  { label: "Alarm & Repair", href: "/aerobic-septic-repair/" },
  { label: "Maintenance Contracts", href: "/mandatory-maintenance-contracts/" },
  { label: "Installations", href: "/aerobic-septic-installation/" },
  { label: "Real Estate", href: "/real-estate-septic-inspections/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
];
