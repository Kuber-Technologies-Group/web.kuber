/**
 * Business Email Hosting pricing schedule (USD), October 2026.
 * Source: "Kuber Business Email Hosting Plans and Pricing" PDF.
 * Update the numbers here and the cards and comparison table follow.
 */

export type PlanId =
  | "starter"
  | "business"
  | "professional"
  | "business-plus"
  | "enterprise-50"
  | "enterprise-100"
  | "enterprise-250"
  | "custom";

export interface EmailPlan {
  id: PlanId;
  name: string;
  mailboxes: string;
  aliases: string;
  storage: string;
  /** Numeric prices; null for "from" pricing handled by the labels */
  monthly: number;
  annual: number;
  priceFrom?: boolean;
  /** Storage add-on ceiling (Starter to Business Plus only) */
  maxAddOn?: { label: string; totalStorage: string; monthlyWithAddOn: number; nextPlan: string };
}

export const emailPlans: EmailPlan[] = [
  {
    id: "starter",
    name: "Starter",
    mailboxes: "3",
    aliases: "None",
    storage: "3 GB",
    monthly: 3.99,
    annual: 36,
    maxAddOn: { label: "+5 GB", totalStorage: "8 GB", monthlyWithAddOn: 5.49, nextPlan: "Business" },
  },
  {
    id: "business",
    name: "Business",
    mailboxes: "5",
    aliases: "5",
    storage: "10 GB",
    monthly: 5.99,
    annual: 60,
    maxAddOn: { label: "+10 GB", totalStorage: "20 GB", monthlyWithAddOn: 8.49, nextPlan: "Professional" },
  },
  {
    id: "professional",
    name: "Professional",
    mailboxes: "10",
    aliases: "15",
    storage: "25 GB",
    monthly: 9.99,
    annual: 100,
    maxAddOn: { label: "+25 GB", totalStorage: "50 GB", monthlyWithAddOn: 14.99, nextPlan: "Business Plus" },
  },
  {
    id: "business-plus",
    name: "Business Plus",
    mailboxes: "25",
    aliases: "50",
    storage: "50 GB",
    monthly: 19.99,
    annual: 200,
    maxAddOn: { label: "+50 GB", totalStorage: "100 GB", monthlyWithAddOn: 28.99, nextPlan: "Enterprise 50" },
  },
  {
    id: "enterprise-50",
    name: "Enterprise 50",
    mailboxes: "50",
    aliases: "100",
    storage: "100 GB",
    monthly: 39.99,
    annual: 400,
  },
  {
    id: "enterprise-100",
    name: "Enterprise 100",
    mailboxes: "100",
    aliases: "200",
    storage: "250 GB",
    monthly: 69.99,
    annual: 700,
  },
  {
    id: "enterprise-250",
    name: "Enterprise 250",
    mailboxes: "250",
    aliases: "500",
    storage: "500 GB",
    monthly: 129.99,
    annual: 1300,
  },
  {
    id: "custom",
    name: "Custom Enterprise",
    mailboxes: "251+",
    aliases: "Custom",
    storage: "Custom",
    monthly: 149,
    annual: 1490,
    priceFrom: true,
  },
];

/** The three plans shown as pricing cards */
export const cardPlanIds: PlanId[] = ["starter", "business", "professional"];

export const storageAddOns = [
  { size: "+5 GB", monthly: 1.5, annual: 15 },
  { size: "+10 GB", monthly: 2.5, annual: 25 },
  { size: "+25 GB", monthly: 5, annual: 50 },
  { size: "+50 GB", monthly: 9, annual: 90 },
  { size: "+100 GB", monthly: 16, annual: 160 },
];

/** Included in every plan, per the email product brief */
export const everyPlanFeatures = [
  "Custom domain email",
  "Secure mail hosting",
  "Webmail access",
  "Mobile & desktop support",
  "Spam protection",
  "DNS configuration",
  "Mailbox management",
  "Technical support",
];

export const fmtMoney = (n: number) =>
  `$${n.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

/** Yearly saving of annual billing against twelve monthly payments */
export const annualSaving = (p: EmailPlan) =>
  Math.round((p.monthly * 12 - p.annual) * 100) / 100;
