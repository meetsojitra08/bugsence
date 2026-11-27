import {
  BarChart2,
  Command,
  Copy,
  GitPullRequest,
  Inbox,
  Layers,
  LayoutGrid,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

// ─── Navbar ───────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  id: string;
  external?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "#features", id: "features" },
  { label: "How it works", href: "#how-it-works", id: "how-it-works" },
  { label: "Demo", href: "#demo", id: "demo" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  {
    label: "GitHub",
    href: "https://github.com/meetsojitra08/bugsence",
    id: "github",
    external: true,
  },
];

// ─── How It Works ─────────────────────────────────────────────────────────────

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    icon: Inbox,
    title: "Capture",
    description:
      "Paste a stack trace, forwarded support email, or Slack thread into BugSense Capture. No formatting required — raw text works perfectly.",
    detail: "Email relay · Slack /bug · Direct paste",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Triage",
    description:
      "BugSense sends the report to Groq and gets back a structured ticket in under 2 seconds: title, priority, repro steps, and duplicate check included.",
    detail: "Groq LLM · pgvector duplicate detection",
  },
  {
    number: "03",
    icon: GitPullRequest,
    title: "Ship the Fix",
    description:
      "Accept from Inbox onto the Kanban board. Open a PR mentioning the ticket key — BugSense transitions status automatically and notifies the reporter.",
    detail: "GitHub webhooks · 60 FPS Kanban · Auto-notify",
  },
];

// ─── Features ─────────────────────────────────────────────────────────────────

export interface FeatureItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: "ai-triage",
    icon: Sparkles,
    title: "AI Triage in < 2 Seconds",
    description:
      "Groq-powered structured output fills in title, severity, priority, labels, and repro steps from raw error dumps. Press ⌘J inside any report.",
    badge: "Powered by Groq",
  },
  {
    id: "kanban-board",
    icon: LayoutGrid,
    title: "60 FPS Drag-and-Drop Board",
    description:
      "Four-column Kanban built with @dnd-kit and optimistic updates. Float midpoint positioning keeps the order stable under rapid moves.",
    badge: "Zero jank",
  },
  {
    id: "duplicate-detection",
    icon: Copy,
    title: "Duplicate Detection",
    description:
      "Every incoming report runs a project-scoped trigram similarity search. Duplicates surface as a banner before you even save the ticket.",
    badge: "pgvector",
  },
  {
    id: "analytics",
    icon: BarChart2,
    title: "Team Velocity Analytics",
    description:
      "7, 30, and 90-day burnup curves, engineer workload distribution, and sub-second aggregated project overviews via cached aggregations.",
    badge: "Executive-ready",
  },
  {
    id: "command-palette",
    icon: Command,
    title: "⌘K Command Palette",
    description:
      "Sub-50ms debounced search across all issues, projects, and team members. Full keyboard navigation — no mouse needed to triage.",
    badge: "< 50ms",
  },
  {
    id: "github-slack",
    icon: GitPullRequest,
    title: "GitHub + Slack Built In",
    description:
      "Open a PR with the ticket key (e.g. WEB-48) to auto-transition status. Accept Slack /bug commands or email relay webhooks from Sentry.",
    badge: "Webhooks",
  },
];

// ─── Metrics ──────────────────────────────────────────────────────────────────

export interface MetricItem {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export const METRICS: MetricItem[] = [
  {
    value: "2",
    numericValue: 2,
    suffix: "s",
    prefix: "< ",
    label: "AI triage response",
  },
  {
    value: "60",
    numericValue: 60,
    suffix: " FPS",
    label: "Kanban board performance",
  },
  {
    value: "130",
    numericValue: 130,
    suffix: "+",
    label: "automated tests",
  },
  {
    value: "50",
    numericValue: 50,
    suffix: "ms",
    prefix: "< ",
    label: "command palette search",
  },
];

// ─── Testimonial ──────────────────────────────────────────────────────────────

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
  stars: number;
}

export const TESTIMONIAL: TestimonialItem = {
  quote:
    "BugSense replaced our entire Notion + Linear combo for bug triage. The AI fills in everything — we just review and ship. It's the first tool that actually fits a 4-person team.",
  name: "Alex Rivera",
  role: "Lead Engineer, Acme Dev",
  initials: "AR",
  stars: 5,
};

// ─── Pricing ──────────────────────────────────────────────────────────────────

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  priceDetail: string;
  description: string;
  cta: string;
  ctaVariant: "primary" | "outline";
  highlighted: boolean;
  features: PricingFeature[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "solo",
    name: "Solo",
    price: "Free",
    priceDetail: "Open source · MIT",
    description: "Perfect for a single developer or hobbyist project.",
    cta: "Clone & self-host",
    ctaVariant: "outline",
    highlighted: false,
    features: [
      { text: "1 project", included: true },
      { text: "AI triage (Groq API key required)", included: true },
      { text: "Kanban board", included: true },
      { text: "GitHub webhooks", included: true },
      { text: "Team members", included: false },
      { text: "Analytics dashboard", included: false },
    ],
  },
  {
    id: "team",
    name: "Team",
    price: "Free",
    priceDetail: "Self-hosted · MIT",
    description: "Full feature set for teams of 2–15 engineers. Self-host for free, forever.",
    cta: "Try the demo →",
    ctaVariant: "primary",
    highlighted: true,
    features: [
      { text: "Unlimited projects", included: true },
      { text: "AI triage + duplicate detection", included: true },
      { text: "60 FPS Kanban board", included: true },
      { text: "GitHub + Slack webhooks", included: true },
      { text: "Up to 15 team members", included: true },
      { text: "Analytics & burnup charts", included: true },
    ],
  },
  {
    id: "cloud",
    name: "Cloud",
    price: "Coming Soon",
    priceDetail: "Managed hosting",
    description: "We handle the infra. Early access list open — no commitment.",
    cta: "Join waitlist",
    ctaVariant: "outline",
    highlighted: false,
    features: [
      { text: "Everything in Team", included: true },
      { text: "Managed PostgreSQL + pgvector", included: true },
      { text: "Zero-setup deployment", included: true },
      { text: "Priority support", included: true },
      { text: "Custom domain", included: true },
      { text: "SSO / SAML", included: false },
    ],
  },
];

// ─── Triage Demo Data (kept from original) ────────────────────────────────────

export interface DemoStage {
  step: "paste" | "triaged" | "assigned";
  label: string;
  caption: string;
}

export const DEMO_STAGES: DemoStage[] = [
  {
    step: "paste",
    label: "1. Paste",
    caption: "Drop a stack trace, email, or screenshot straight into Capture.",
  },
  {
    step: "triaged",
    label: "2. Triaged",
    caption: "Title, type, priority, and repro steps are drafted in about a second.",
  },
  {
    step: "assigned",
    label: "3. Assigned",
    caption: "Accepted from Inbox, assigned to the active triager, and ready for a PR.",
  },
];

export const RAW_REPORT_SAMPLE = `From: support@acme.dev (forwarded)
"Customer on Safari 17 hit a blank screen applying a gift card after removing a coupon. Console shows:"

TypeError: Cannot read properties of undefined (reading 'cardBrand')
  at applyPaymentMethod (CheckoutForm.tsx:142:18)
  at handleSubmit (CheckoutForm.tsx:96:5)
  at HTMLFormElement.dispatchEvent`;

export const STRUCTURED_TICKET_SAMPLE = {
  key: "WEB-48",
  title: "Checkout crashes when applying gift card after removing coupon",
  type: "Bug",
  priority: "High",
  environment: "Safari 17 · macOS",
  reporter: "support@acme.dev",
  assignee: "Sarah Chen",
  steps: [
    "Add an item to cart and apply a discount coupon.",
    "Remove the coupon on the checkout step.",
    "Enter a gift card code and click Apply.",
  ],
  expected: "Gift card balance applies and payment total updates.",
  actual: "Checkout throws TypeError reading 'cardBrand' at CheckoutForm.tsx:142.",
};

// ─── Benefits (legacy, kept for backward compat) ──────────────────────────────

export interface BenefitItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    id: "inbox-triage",
    icon: Inbox,
    title: "Inbox with AI triage",
    description:
      "Paste a stack trace, forwarded email, or Slack thread. BugSense writes the title, pulls out steps to reproduce, suggests priority when confidence is clear, and routes the report into your triage queue.",
    detail: "Keyboard triage · Rotation built in",
  },
  {
    id: "duplicate-detection",
    icon: Layers,
    title: "Duplicate detection",
    description:
      "Every incoming report is checked against open and recent issues in the same project so repeated customer bugs merge cleanly instead of creating noise on the board.",
    detail: "One-click merge · Keeps reporter context",
  },
  {
    id: "github-slack",
    icon: GitPullRequest,
    title: "GitHub and Slack built in",
    description:
      "Open a pull request mentioning the ticket key to transition status via GitHub webhooks, accept signed Slack /bug or email-relay webhooks, and draft reporter resolution notes.",
    detail: "GitHub webhooks · /bug · Email & Sentry",
  },
];
