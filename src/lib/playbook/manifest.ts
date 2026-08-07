export interface PlaybookLink {
  slug: string;
  title: string;
}

export interface PlaybookSection {
  key: string;
  title: string;
  description: string;
  items: PlaybookLink[];
}

export const SECTIONS: PlaybookSection[] = [
  {
    key: "roles",
    title: "Roles",
    description: "Guidance organized by the role of the person working with cold chain logistics.",
    items: [
      { slug: "cold-chain-operations", title: "Cold Chain Operations" },
      { slug: "qa-compliance", title: "QA & Compliance" },
      { slug: "distribution-3pl", title: "Distribution & 3PL" },
      { slug: "regulatory-customs", title: "Regulatory & Customs" },
    ],
  },
  {
    key: "workflows",
    title: "Workflows",
    description: "Step-by-step playbooks for common cold chain logistics tasks.",
    items: [
      { slug: "temperature-excursion-investigation", title: "Temperature Excursion Investigation" },
      { slug: "carrier-risk-assessment", title: "Carrier Risk Assessment" },
      { slug: "gdp-audit-preparation", title: "GDP Audit Preparation" },
      { slug: "deviation-capa-documentation", title: "Deviation & CAPA Documentation" },
      { slug: "import-export-compliance-review", title: "Import/Export Compliance Review" },
      { slug: "packaging-container-qualification", title: "Packaging & Container Qualification" },
      { slug: "3pl-warehouse-qualification", title: "3PL Warehouse Qualification" },
      { slug: "shipping-lane-qualification", title: "Shipping Lane Qualification" },
      { slug: "market-specific-gdp-licensing", title: "Market-Specific GDP Licensing" },
      { slug: "cold-chain-risk-monitoring", title: "Cold Chain Risk Monitoring" },
      { slug: "stability-impact-assessment", title: "Stability Impact Assessment" },
      { slug: "sop-batch-record-review", title: "SOP & Batch Record Review" },
      { slug: "supplier-vendor-quality-assessment", title: "Supplier/Vendor Quality Assessment" },
      { slug: "distribution-risk-assessment-dqpq", title: "Distribution Risk Assessment (DQ/PQ)" },
      { slug: "cross-border-regulatory-monitoring", title: "Cross-Border Regulatory Monitoring" },
      { slug: "lean-distribution-network-launch", title: "Lean Distribution Network Launch" },
    ],
  },
  {
    key: "featured-workflows",
    title: "Featured Workflows",
    description: "In-depth, high-value workflows highlighted for their strategic impact.",
    items: [
      { slug: "cold-chain-launch-readiness", title: "Cold Chain Launch Readiness" },
      { slug: "ai-training-cold-chain-operators", title: "AI Training for Cold Chain Operators" },
    ],
  },
  {
    key: "governance",
    title: "Governance",
    description: "AI governance guidance for logistics teams adopting AI tools.",
    items: [
      { slug: "validation-oversight", title: "Validation & Oversight" },
      { slug: "shadow-ai-risks", title: "Shadow AI Risks" },
      { slug: "ai-policy-template", title: "AI Policy Template" },
      { slug: "consumer-ai-limitations", title: "Consumer AI Limitations" },
      { slug: "hidden-compliance-risks", title: "Hidden Compliance Risks" },
    ],
  },
  {
    key: "stress-tests",
    title: "Stress Tests",
    description: "Worked examples that probe where AI assistance breaks down in cold chain contexts.",
    items: [
      { slug: "deviation-root-causes-invented", title: "Deviation Root Causes: Invented" },
      { slug: "disposition-boundaries-blurred", title: "Disposition Boundaries Blurred" },
      { slug: "prompting-mistakes", title: "Prompting Mistakes" },
      { slug: "carrier-risk-hallucinated-history", title: "Carrier Risk: Hallucinated History" },
      { slug: "consumer-ai-governance-problems", title: "Consumer AI Governance Problems" },
    ],
  },
  {
    key: "prompts",
    title: "Prompts",
    description: "Ready-to-use prompts organized by role.",
    items: [
      { slug: "cold-chain-operations", title: "Prompts: Cold Chain Operations" },
      { slug: "qa-compliance", title: "Prompts: QA & Compliance" },
      { slug: "distribution-3pl", title: "Prompts: Distribution & 3PL" },
      { slug: "regulatory-customs", title: "Prompts: Regulatory & Customs" },
    ],
  },
];

export const STANDALONE_PAGES: PlaybookLink[] = [
  { slug: "ai-landscape", title: "AI Landscape" },
  { slug: "about", title: "About" },
];

export function findSection(key: string): PlaybookSection | undefined {
  return SECTIONS.find((section) => section.key === key);
}

export function findSectionItem(sectionKey: string, itemSlug: string): PlaybookLink | undefined {
  return findSection(sectionKey)?.items.find((item) => item.slug === itemSlug);
}
