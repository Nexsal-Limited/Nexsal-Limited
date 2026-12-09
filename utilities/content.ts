export const products = [
  {
    slug: "merchantcore",
    name: "MerchantCore",
    label: "Business operations",
    description: "A business operations workspace that brings point of sale, inventory, customer records, credit tracking, and organisation workflows into one place.",
    features: [
      "Point-of-sale and sales workflows",
      "Inventory and stock management",
      "Customer records and credit ledger",
      "Spreadsheet and organisation workspaces",
    ],
    repositoryUrl: "https://github.com/favmaclegend-ops/MerchantCore",
    visual: "window" as const,
  },
  {
    slug: "thesisflow",
    name: "ThesisFlow",
    label: "Academic research",
    description: "A focused workspace for students and researchers to plan, research, write, review, and prepare a thesis or dissertation.",
    features: [
      "Structured chapter outlines and milestones",
      "Academic writing editor and document exports",
      "Reference management and citation tools",
      "Supervisor collaboration, comments, and progress tracking",
    ],
    repositoryUrl: "https://github.com/NexSal-Limited/thesisflow",
    visual: "nodes" as const,
  },
];

export const processSteps = [
  ["01", "Understand the problem", "Start with the people, workflow, and practical need the product should address."],
  ["02", "Design around real work", "Shape a clear experience around the tasks people need to complete."],
  ["03", "Build and improve", "Develop the product in focused steps and refine it as requirements become clearer."],
];

export const faqs = [
  ["What is MerchantCore?", "MerchantCore is NexSal's business operations application, with workflows for point of sale, inventory, customer records, credit tracking, spreadsheets, and organisation management."],
  ["What is ThesisFlow?", "ThesisFlow is an academic workspace for planning, researching, writing, reviewing, and preparing a thesis or dissertation."],
  ["Where can I learn more about each product?", "Visit the product repositories linked on this site to explore their development and technical details."],
  ["How do I enquire about using a product?", "Contact NexSal with the product you are interested in and the kind of access or support you need."],
];
