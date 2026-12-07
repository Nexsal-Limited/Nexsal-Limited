export type ProductVisual = "window" | "nodes" | "shield";

export const products: Array<{
  slug: string;
  name: string;
  label: string;
  description: string;
  features: string[];
  visual: ProductVisual;
}> = [
  {
    slug: "merchantcore",
    name: "MerchantCore",
    label: "Business operations",
    description: "A merchant command center that brings sales, inventory, point of sale, credit, and customer relationships into one clear operating view.",
    features: ["Inventory & POS", "Credit ledger", "Customer directory"],
    visual: "window" as const,
  },
  {
    slug: "thesisflow",
    name: "ThesisFlow",
    label: "Academic writing",
    description: "A focused workspace for planning, researching, writing, and submitting a thesis — structured, cited, and tracked from start to finish.",
    features: ["Structured outline", "Smart citations", "Progress tracking"],
    visual: "nodes" as const,
  },
];

export const processSteps = [
  ["01", "Discover the signal", "We map the work, constraints, and outcomes that matter before deciding what to build."],
  ["02", "Design the system", "Product, engineering, and operations shape one focused solution around real users."],
  ["03", "Deliver in slices", "Small, testable releases create momentum and reduce risk across the rollout."],
  ["04", "Improve with evidence", "Usage data and team feedback guide every refinement after launch."],
];

export const faqs = [
  ["Can NexSal work with our current tools?", "Yes. NexSal products are designed to connect with existing platforms through APIs, webhooks, and purpose-built connectors."],
  ["Do you support growing teams?", "Our modular products can start with one workflow and expand across teams, regions, and operational use cases."],
  ["How quickly can we launch?", "A focused first release typically takes a few weeks. Timing depends on integrations, scope, and governance requirements."],
  ["Is the information on this site final?", "No. Product capabilities and business metrics shown here are simplified summaries. Talk to us for the latest scope, availability, and implementation details."],
];
