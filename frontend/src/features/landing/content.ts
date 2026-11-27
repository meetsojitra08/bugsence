import {
  BarChart2,
  Command,
  Copy,
  Database,
  GitPullRequest,
  Inbox,
  LayoutGrid,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";

// ─── Navbar ───────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  id: string;
  external?: boolean;
}

export const GITHUB_REPO_URL = "https://github.com/meetsojitra08/bugsence";

export const NAV_ITEMS: NavItem[] = [
  { label: "Workflow", href: "#how-it-works", id: "how-it-works" },
  { label: "Preview", href: "#preview", id: "preview" },
  { label: "Features", href: "#features", id: "features" },
  { label: "Architecture", href: "#architecture", id: "architecture" },
  { label: "Self-Host", href: "#self-host", id: "self-host" },
  {
    label: "GitHub",
    href: GITHUB_REPO_URL,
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
      "Paste a stack trace, forwarded support email, Sentry payload, or Slack /bug command into Inbox. Raw unstructured text works out of the box.",
    detail: "Email relay · Slack /bug · Sentry webhook · Direct paste",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Triage & Dedupe",
    description:
      "Groq parses the dump into strict Pydantic schemas in under 2 seconds while PostgreSQL trigram similarity flags likely duplicate tickets before saving.",
    detail: "Groq JSON · Pydantic validation · pg_trgm similarity",
  },
  {
    number: "03",
    icon: GitPullRequest,
    title: "Ship the Fix",
    description:
      "Accept onto the 60 FPS Kanban board. Open a GitHub PR mentioning the ticket key — signed webhooks link the PR and transition status automatically.",
    detail: "HMAC GitHub webhooks · @dnd-kit Kanban · Activity timeline",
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
      "Groq-powered structured output extracts title, severity, priority, labels, and repro steps from raw error dumps, with heuristic fallback if offline. Press ⌘J anytime.",
    badge: "Groq + Pydantic",
  },
  {
    id: "kanban-board",
    icon: LayoutGrid,
    title: "60 FPS Drag-and-Drop Board",
    description:
      "Four-column Kanban built with @dnd-kit and optimistic updates. Float midpoint positioning with automatic 10⁻⁶ epsilon rebalancing keeps order conflict-free.",
    badge: "@dnd-kit",
  },
  {
    id: "duplicate-detection",
    icon: Copy,
    title: "Trigram Duplicate Detection",
    description:
      "Every incoming report runs a project-scoped PostgreSQL TrigramSimilarity search across titles and descriptions (with an in-memory Jaccard fallback).",
    badge: "pg_trgm",
  },
  {
    id: "analytics",
    icon: BarChart2,
    title: "Team Velocity Analytics",
    description:
      "7, 30, and 90-day created vs. resolved burnup curves, status breakdowns, and engineer workload charts powered by 60s cached aggregations.",
    badge: "Recharts + Cache",
  },
  {
    id: "command-palette",
    icon: Command,
    title: "⌘K Command Palette",
    description:
      "Sub-50ms debounced global search across issues, projects, and team members. Full Vim-style keyboard navigation (C, G D, G I, G B, ?) built in.",
    badge: "< 50ms",
  },
  {
    id: "github-slack",
    icon: GitPullRequest,
    title: "Signed Webhooks Built In",
    description:
      "HMAC-verified GitHub webhooks link PRs and auto-transition issues on merge, alongside signed Slack /bug commands, Sentry alerts, and email relays.",
    badge: "HMAC-SHA256",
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
    label: "Kanban board drag-and-drop",
  },
  {
    value: "222",
    numericValue: 222,
    suffix: "+",
    label: "automated tests (133 pytest · 89 Vitest)",
  },
  {
    value: "50",
    numericValue: 50,
    suffix: "ms",
    prefix: "< ",
    label: "command palette search",
  },
];

// ─── Triage Demo Data ─────────────────────────────────────────────────────────

export interface DemoStage {
  step: "paste" | "triaged" | "assigned";
  label: string;
  caption: string;
}

export const DEMO_STAGES: DemoStage[] = [
  {
    step: "paste",
    label: "1. Paste",
    caption: "Drop a stack trace, Sentry alert, or Slack report straight into Capture.",
  },
  {
    step: "triaged",
    label: "2. Triaged",
    caption: "Groq extracts title, priority, environment, and repro steps in under 2s.",
  },
  {
    step: "assigned",
    label: "3. Assigned",
    caption: "Accepted from Inbox, assigned to the active triager, and linked to a fix branch.",
  },
];

export interface TriageSample {
  id: string;
  tabLabel: string;
  sourceBadge: string;
  rawReport: string;
  ticket: {
    key: string;
    title: string;
    type: string;
    priority: "urgent" | "high" | "medium" | "low";
    priorityLabel: string;
    environment: string;
    reporter: string;
    assignee: string;
    branch: string;
    duplicateStatus: string;
    steps: string[];
    expected: string;
    actual: string;
  };
}

export const TRIAGE_SAMPLES: TriageSample[] = [
  {
    id: "checkout",
    tabLabel: "Stack Trace",
    sourceBadge: "Capture · Raw paste",
    rawReport: `From: support@acme.dev (forwarded)
"Customer on Safari 17 hit a blank screen applying a gift card after removing a coupon. Console shows:"

TypeError: Cannot read properties of undefined (reading 'cardBrand')
  at applyPaymentMethod (CheckoutForm.tsx:142:18)
  at handleSubmit (CheckoutForm.tsx:96:5)
  at HTMLFormElement.dispatchEvent`,
    ticket: {
      key: "WEB-48",
      title: "Checkout crashes when applying gift card after removing coupon",
      type: "Bug",
      priority: "high",
      priorityLabel: "High",
      environment: "Safari 17 · macOS",
      reporter: "support@acme.dev",
      assignee: "Sarah Chen",
      branch: "fix/web-48-checkout-gift-card",
      duplicateStatus: "No duplicates found",
      steps: [
        "Add an item to cart and apply a discount coupon.",
        "Remove the coupon on the checkout step.",
        "Enter a gift card code and click Apply.",
      ],
      expected: "Gift card balance applies and payment total updates.",
      actual: "Checkout throws TypeError reading 'cardBrand' at CheckoutForm.tsx:142.",
    },
  },
  {
    id: "stripe",
    tabLabel: "Stripe Webhook",
    sourceBadge: "Sentry · Webhook",
    rawReport: `[sentry-alert] billing-api · prod
HMACSignatureError: Webhook signature verification failed for evt_3Qx9kL
  at verify_stripe_sig (webhooks/stripe.py:47)
Note: Payload contained customer shipping name "José García" (UTF-8).`,
    ticket: {
      key: "ACME-12",
      title: "Stripe webhook fails signature check when payload contains unicode",
      type: "Bug",
      priority: "urgent",
      priorityLabel: "Urgent",
      environment: "Python 3.12 · Prod API",
      reporter: "sentry@acme.dev",
      assignee: "Alex Chen",
      branch: "fix/acme-12-stripe-unicode-hmac",
      duplicateStatus: "0.31 similarity · Unique",
      steps: [
        "Trigger a Stripe checkout.session.completed event with UTF-8 characters.",
        "Forward event to /webhooks/stripe endpoint.",
        "Observe HMAC-SHA256 verification before JSON decoding.",
      ],
      expected: "Signature validates against raw request bytes.",
      actual: "Request body is decoded to UTF-8 string before HMAC check, mismatching digest.",
    },
  },
  {
    id: "slack",
    tabLabel: "Slack /bug",
    sourceBadge: "Slack · /bug command",
    rawReport: `/bug mobile-safari users stuck in infinite /refresh loop after JWT expires overnight — happens when 2 tabs both call refresh at the exact same millisecond.`,
    ticket: {
      key: "AUTH-19",
      title: "Concurrent tab token refresh triggers infinite auth redirect loop",
      type: "Bug",
      priority: "high",
      priorityLabel: "High",
      environment: "Mobile Safari · iOS 18",
      reporter: "maya@acme.dev",
      assignee: "Maya Patel",
      branch: "fix/auth-19-refresh-mutex",
      duplicateStatus: "No duplicates found",
      steps: [
        "Open two tabs of the app and allow the access JWT to expire.",
        "Reload both tabs simultaneously.",
        "First rotated refresh token invalidates the second tab's request.",
      ],
      expected: "In-flight refresh promise is shared across requests before clearing session.",
      actual: "Second request receives 401 token_blacklisted and triggers logout loop.",
    },
  },
];

export const RAW_REPORT_SAMPLE = TRIAGE_SAMPLES[0].rawReport;
export const STRUCTURED_TICKET_SAMPLE = {
  ...TRIAGE_SAMPLES[0].ticket,
  priority: TRIAGE_SAMPLES[0].ticket.priorityLabel,
};

// ─── Interactive Product Preview Data ─────────────────────────────────────────

export type ProductPreviewTabId = "kanban" | "analytics" | "command";

export interface ProductPreviewTab {
  id: ProductPreviewTabId;
  label: string;
  subtitle: string;
  techNote: string;
}

export const PRODUCT_PREVIEW_TABS: ProductPreviewTab[] = [
  {
    id: "kanban",
    label: "Kanban Board",
    subtitle: "Optimistic @dnd-kit drag-and-drop with float midpoint ordering",
    techNote: "60 FPS · Rebalances below 10⁻⁶ epsilon",
  },
  {
    id: "analytics",
    label: "Velocity Analytics",
    subtitle: "7/30/90-day created vs. resolved burnup & engineer workload",
    techNote: "Cached 60s SQL aggregations · Recharts",
  },
  {
    id: "command",
    label: "⌘K Command Palette",
    subtitle: "Instant debounced search & keyboard-first navigation",
    techNote: "< 50ms search · Vim-style shortcuts",
  },
];

export interface KanbanPreviewColumn {
  id: string;
  title: string;
  dotClass: string;
  items: {
    key: string;
    title: string;
    priority: "urgent" | "high" | "medium" | "low";
    tag: string;
    assigneeInitials: string;
  }[];
}

export const KANBAN_PREVIEW_COLUMNS: KanbanPreviewColumn[] = [
  {
    id: "todo",
    title: "Todo",
    dotClass: "bg-status-todo",
    items: [
      {
        key: "ACME-14",
        title: "Safari 17 gift card crash after coupon removal",
        priority: "high",
        tag: "checkout",
        assigneeInitials: "SC",
      },
      {
        key: "ACME-15",
        title: "Add CSV export for 90-day triage SLA report",
        priority: "low",
        tag: "analytics",
        assigneeInitials: "MP",
      },
    ],
  },
  {
    id: "in_progress",
    title: "In Progress",
    dotClass: "bg-status-in_progress",
    items: [
      {
        key: "ACME-12",
        title: "Stripe webhook fails HMAC check on unicode payload",
        priority: "urgent",
        tag: "webhooks",
        assigneeInitials: "AC",
      },
    ],
  },
  {
    id: "in_review",
    title: "In Review",
    dotClass: "bg-status-in_review",
    items: [
      {
        key: "ACME-09",
        title: "Deduplicate concurrent JWT refresh across browser tabs",
        priority: "high",
        tag: "auth",
        assigneeInitials: "SR",
      },
    ],
  },
];

// ─── Engineering Architecture (replaces fake testimonial) ─────────────────────

export interface ArchitectureLayer {
  id: string;
  icon: LucideIcon;
  title: string;
  stack: string;
  summary: string;
  highlights: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "frontend",
    icon: LayoutGrid,
    title: "Frontend Craft",
    stack: "React 18 · TypeScript 5.7 · Vite 6",
    summary:
      "Optimistic mutations via TanStack Query v5, Zustand workspace state, @dnd-kit Kanban, and WCAG AA dark/light design tokens.",
    highlights: ["89 Vitest UI & unit tests", "Zero-flash theme boot script", "Accessible cmdk palette"],
  },
  {
    id: "backend",
    icon: Server,
    title: "Modular API & Auth",
    stack: "Django 5.1 · DRF 3.15 · SimpleJWT",
    summary:
      "Clean app boundaries (users, projects, issues, ai, notifications) with JWT token rotation, blacklisting, and OpenAPI 3 docs.",
    highlights: ["133 pytest API & service tests", "Swagger & Redoc specs", "Scoped AI rate throttling"],
  },
  {
    id: "ai-data",
    icon: Database,
    title: "AI Triage & Postgres",
    stack: "Groq LLM · PostgreSQL 16 · pg_trgm",
    summary:
      "Strict Pydantic schema parsing with heuristic fallback plus savepoint-guarded TrigramSimilarity duplicate search and cached analytics.",
    highlights: ["< 2s structured extraction", "In-memory trigram fallback", "60s cached trend rollups"],
  },
  {
    id: "quality",
    icon: ShieldCheck,
    title: "Security & CI Gates",
    stack: "GitHub Actions · Ruff · ESLint",
    summary:
      "Zero-tolerance CI enforcing formatting, type checks, and zero skipped tests, plus HMAC-SHA256 verification on inbound webhooks.",
    highlights: ["Constant-time HMAC checks", "Postman 25+ endpoint suite", "Docker Compose + Gunicorn"],
  },
];

// ─── Self-Host & Demo (replaces fake SaaS pricing) ────────────────────────────

export const QUICKSTART_SNIPPET = `git clone https://github.com/meetsojitra08/bugsence.git && cd bugsence
docker compose up -d
# Backend: cd backend && pip install -r requirements.txt && python manage.py migrate && python manage.py runserver
# Frontend: cd frontend && npm install && npm run dev`;

export interface SelfHostHighlight {
  icon: LucideIcon;
  label: string;
  detail: string;
}

export const SELF_HOST_HIGHLIGHTS: SelfHostHighlight[] = [
  {
    icon: Terminal,
    label: "Local dev in 2 minutes",
    detail: "Docker Compose boots PostgreSQL 16 + pgvector/pg_trgm out of the box.",
  },
  {
    icon: Server,
    label: "OpenAPI + Postman included",
    detail: "Interactive Swagger at /api/docs/ plus 25+ chained endpoints in docs/postman.",
  },
  {
    icon: ShieldCheck,
    label: "Production PaaS ready",
    detail: "Configured with WhiteNoise static serving, Gunicorn, and split dev/prod settings.",
  },
];
