import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Command,
  Copy,
  ExternalLink,
  GitBranch,
  Loader2,
  Menu,
  Moon,
  Pause,
  Play,
  Search,
  Sparkles,
  Star,
  Sun,
  Terminal,
  UserCheck,
  X,
  Zap,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useProjectStore } from "@/stores/useProjectStore";
import { useTheme } from "@/hooks/useTheme";
import { BrandMark } from "@/components/common/BrandMark";
import { PriorityIcon } from "@/features/issues/components/PriorityIcon";
import {
  ARCHITECTURE_LAYERS,
  DEMO_STAGES,
  FEATURES,
  GITHUB_REPO_URL,
  HOW_IT_WORKS_STEPS,
  KANBAN_PREVIEW_COLUMNS,
  METRICS,
  NAV_ITEMS,
  PRODUCT_PREVIEW_TABS,
  QUICKSTART_SNIPPET,
  RAW_REPORT_SAMPLE,
  SELF_HOST_HIGHLIGHTS,
  STRUCTURED_TICKET_SAMPLE,
  TRIAGE_SAMPLES,
  type ProductPreviewTabId,
} from "./content";

// ─── Animation helpers ────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Animated counter ─────────────────────────────────────────────────────────

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(target);
      return;
    }
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      setCount(Math.round(current));
      if (current >= target) clearInterval(timer);
    }, 1200 / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// ─── Interactive triage demo ──────────────────────────────────────────────────

function InteractiveTriageDemo({ id }: { id?: string }) {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(
      () => setStageIndex((p) => (p + 1) % DEMO_STAGES.length),
      3333,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSample = TRIAGE_SAMPLES[sampleIndex];
  const activeStage = DEMO_STAGES[stageIndex];

  return (
    <div
      id={id}
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Sample input selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/70 px-4 py-2">
        <span className="font-mono text-[11px] text-text-muted">Sample input:</span>
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Sample bug reports">
          {TRIAGE_SAMPLES.map((sample, idx) => {
            const active = idx === sampleIndex;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setSampleIndex(idx);
                  setStageIndex(0);
                }}
                aria-pressed={active}
                className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                  active
                    ? "bg-accent/15 font-semibold text-accent"
                    : "text-text-muted hover:bg-surface-elevated hover:text-text"
                }`}
              >
                {sample.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage tabs & loop control */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated px-4 py-2.5">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Demo workflow stages">
          {DEMO_STAGES.map((stage, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setStageIndex(idx);
                  setPaused(true);
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-accent text-white"
                    : "text-text-muted hover:bg-background hover:text-text"
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-text-muted hover:bg-background hover:text-text"
          aria-label={paused ? "Resume" : "Pause"}
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          {paused ? "Play" : "Looping"}
        </button>
      </div>

      {/* Progress bar */}
      <div className="grid grid-cols-3 gap-0.5 bg-border/40 px-4 pt-2">
        {DEMO_STAGES.map((stage, idx) => (
          <div
            key={stage.step}
            className={`h-0.5 rounded-full transition-colors duration-300 ${
              idx <= stageIndex ? "bg-accent" : "bg-border"
            }`}
          />
        ))}
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="mb-3 text-xs font-medium text-text-muted">{activeStage.caption}</p>

        {activeStage.step === "paste" && (
          <div className="space-y-3 rounded-lg border border-border bg-background p-4">
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span className="font-mono uppercase tracking-wider">{activeSample.sourceBadge}</span>
              <span className="inline-flex items-center gap-1 text-accent">
                <Sparkles className="h-3 w-3" /> Preparing triage…
              </span>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-text">
              {activeSample.rawReport}
            </pre>
          </div>
        )}

        {activeStage.step === "triaged" && (
          <div className="space-y-3 rounded-lg border border-accent/40 bg-accent/[0.04] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                <Sparkles className="h-3.5 w-3.5" /> Drafted from report
              </span>
              <span className="rounded bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-muted">
                {activeSample.ticket.duplicateStatus}
              </span>
            </div>
            <div className="text-sm font-semibold text-text">{activeSample.ticket.title}</div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 text-text">
                {activeSample.ticket.type}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-2 py-0.5 text-text">
                <PriorityIcon priority={activeSample.ticket.priority} />
                {activeSample.ticket.priorityLabel}
              </span>
              <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 text-text-muted">
                {activeSample.ticket.environment}
              </span>
            </div>
            <ol className="list-decimal space-y-1 pl-4 text-xs text-text-muted">
              {activeSample.ticket.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        )}

        {activeStage.step === "assigned" && (
          <div className="space-y-3 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.06] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-accent">
                  {activeSample.ticket.key}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="h-3 w-3" /> Accepted to Todo
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-text">
                <UserCheck className="h-3.5 w-3.5 text-accent" /> Assigned to{" "}
                {activeSample.ticket.assignee}
              </span>
            </div>
            <p className="text-sm font-medium text-text">{activeSample.ticket.title}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <GitBranch className="h-3.5 w-3.5" /> {activeSample.ticket.branch}
              </span>
              <span>Reporter notified on resolution</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Interactive Product Showcase (Kanban / Analytics / ⌘K) ───────────────────

function ProductPreviewShowcase() {
  const [activeTab, setActiveTab] = useState<ProductPreviewTabId>("kanban");
  const currentTab =
    PRODUCT_PREVIEW_TABS.find((t) => t.id === activeTab) ?? PRODUCT_PREVIEW_TABS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      {/* Window header + tab switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-elevated px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Product workspace views">
          {PRODUCT_PREVIEW_TABS.map((tab) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-accent text-white shadow-xs"
                    : "text-text-muted hover:bg-background hover:text-text"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px] text-text-muted">{currentTab.techNote}</span>
      </div>

      {/* View body */}
      <div className="p-5 sm:p-6">
        <p className="mb-4 text-xs text-text-muted">{currentTab.subtitle}</p>

        {activeTab === "kanban" && (
          <div className="grid gap-4 md:grid-cols-3">
            {KANBAN_PREVIEW_COLUMNS.map((col) => (
              <div
                key={col.id}
                className="flex flex-col gap-2.5 rounded-xl border border-border bg-background p-3.5"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-text">
                  <span className="inline-flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${col.dotClass}`} />
                    {col.title}
                  </span>
                  <span className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
                    {col.items.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {col.items.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-lg border border-border bg-surface p-3 shadow-xs transition-colors hover:border-accent/40"
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-accent">
                          {item.key}
                        </span>
                        <PriorityIcon priority={item.priority} />
                      </div>
                      <p className="text-xs font-medium leading-snug text-text">{item.title}</p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
                          {item.tag}
                        </span>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 font-mono text-[10px] font-bold text-accent">
                          {item.assigneeInitials}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-background p-4 lg:col-span-2">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-text">Created vs. Resolved (30 days)</p>
                  <p className="text-[11px] text-text-muted">
                    Net backlog down 34% after enabling AI auto-triage
                  </p>
                </div>
                <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-accent">
                  TTL 60s
                </span>
              </div>
              <div className="grid h-36 grid-cols-7 items-end gap-2 pt-3">
                {[
                  { day: "Mon", created: 45, resolved: 58 },
                  { day: "Tue", created: 60, resolved: 72 },
                  { day: "Wed", created: 38, resolved: 64 },
                  { day: "Thu", created: 52, resolved: 78 },
                  { day: "Fri", created: 30, resolved: 62 },
                  { day: "Sat", created: 20, resolved: 35 },
                  { day: "Sun", created: 24, resolved: 42 },
                ].map((bar) => (
                  <div key={bar.day} className="flex h-full flex-col items-center justify-end gap-1">
                    <div className="flex w-full items-end justify-center gap-1 flex-1">
                      <div
                        className="w-2.5 rounded-t bg-border"
                        style={{ height: `${bar.created}%` }}
                        title={`Created: ${bar.created}`}
                      />
                      <div
                        className="w-2.5 rounded-t bg-accent"
                        style={{ height: `${bar.resolved}%` }}
                        title={`Resolved: ${bar.resolved}`}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-text-muted">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-4">
              <div>
                <p className="text-xs font-semibold text-text">Snapshot KPIs</p>
                <p className="text-[11px] text-text-muted">Aggregated per active project</p>
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  { label: "Median time to triage", value: "1.4s" },
                  { label: "Duplicates caught pre-save", value: "18%" },
                  { label: "Mean resolution cycle", value: "19.2h" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2"
                  >
                    <span className="text-text-muted">{row.label}</span>
                    <span className="font-mono font-semibold text-text">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "command" && (
          <div className="mx-auto max-w-xl rounded-xl border border-border bg-background shadow-card">
            <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-text-muted" />
              <span className="text-xs text-text">stripe hmac</span>
              <span className="ml-auto rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
                ESC
              </span>
            </div>
            <div className="space-y-1 p-2 text-xs">
              {[
                {
                  key: "ACME-12",
                  title: "Stripe webhook fails signature check when payload contains unicode",
                  hint: "In Progress",
                },
                {
                  key: "G B",
                  title: "Jump to Kanban Board",
                  hint: "Navigation",
                },
                {
                  key: "⌘J",
                  title: "Run AI Triage Assistant on current draft",
                  hint: "AI Action",
                },
              ].map((row, idx) => (
                <div
                  key={row.key}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                    idx === 0 ? "bg-accent/10 text-text" : "text-text-muted"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                      {row.key}
                    </span>
                    <span className="text-text">{row.title}</span>
                  </div>
                  <span className="font-mono text-[10px] text-text-muted">{row.hint}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Before / After comparison ────────────────────────────────────────────────

function BeforeAfterComparison() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-surface p-5">
        <div className="mb-3 flex items-center justify-between text-xs font-medium text-text-muted">
          <span>Before · Incoming report</span>
          <span className="font-mono text-[11px]">Email / Stack trace</span>
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-background p-3.5 font-mono text-xs leading-relaxed text-text-muted">
          {RAW_REPORT_SAMPLE}
        </pre>
      </div>

      <div className="rounded-xl border border-accent/40 bg-surface p-5">
        <div className="mb-3 flex items-center justify-between text-xs font-medium text-text">
          <span className="flex items-center gap-2">
            <span className="font-mono text-accent">{STRUCTURED_TICKET_SAMPLE.key}</span>
            <span className="text-[10px] font-normal text-text-muted">After · AI structured draft</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-surface-elevated px-2 py-0.5 text-[11px] text-text">
            <PriorityIcon priority="high" />
            {STRUCTURED_TICKET_SAMPLE.priority}
          </span>
        </div>
        <h3 className="text-base font-semibold text-text">{STRUCTURED_TICKET_SAMPLE.title}</h3>
        <div className="mt-3 space-y-2.5 text-xs text-text-muted">
          <div>
            <span className="font-semibold text-text">Drafted steps (editable):</span>
            <ol className="mt-1 list-decimal space-y-0.5 pl-4">
              {STRUCTURED_TICKET_SAMPLE.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <p>
            <span className="font-semibold text-text">Expected:</span>{" "}
            {STRUCTURED_TICKET_SAMPLE.expected}
          </p>
          <p>
            <span className="font-semibold text-text">Actual:</span>{" "}
            {STRUCTURED_TICKET_SAMPLE.actual}
          </p>
          <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
            <span className="rounded bg-surface-elevated px-2 py-0.5 text-text">
              Assignee: {STRUCTURED_TICKET_SAMPLE.assignee}
            </span>
            <span className="rounded bg-surface-elevated px-2 py-0.5 text-text">
              Reporter: {STRUCTURED_TICKET_SAMPLE.reporter}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Reusable CTA button ──────────────────────────────────────────────────────

interface DemoButtonProps {
  onClick: () => void;
  loading: boolean;
  size?: "default" | "sm";
}

function DemoButton({ onClick, loading, size = "default" }: DemoButtonProps) {
  if (size === "sm") {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-60"
      >
        {loading ? "Loading…" : "Try demo"}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.98] disabled:opacity-60"
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Preparing demo…
        </>
      ) : (
        <>
          Try Demo Workspace
          <ArrowRight className="h-4 w-4" />
        </>
      )}
    </button>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
      {children}
    </p>
  );
}

// ─── Main landing page ────────────────────────────────────────────────────────

export function LandingPage() {
  const { isAuthenticated, startDemo } = useAuth();
  const { setCurrentProjectId } = useProjectStore();
  const { resolvedTheme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [startingDemo, setStartingDemo] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedQuickstart, setCopiedQuickstart] = useState(false);

  const handleTryDemo = useCallback(async () => {
    setStartingDemo(true);
    try {
      const demoProject = await startDemo();
      if (demoProject?.id) setCurrentProjectId(demoProject.id);
      navigate("/today");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not launch the demo project right now.",
      );
    } finally {
      setStartingDemo(false);
    }
  }, [startDemo, setCurrentProjectId, navigate]);

  const handleCopyQuickstart = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(QUICKSTART_SNIPPET);
      setCopiedQuickstart(true);
      toast.success("Quickstart commands copied to clipboard.");
      window.setTimeout(() => setCopiedQuickstart(false), 2000);
    } catch {
      toast.error("Could not copy automatically — please copy from the code block.");
    }
  }, []);

  const toggleTheme = useCallback(
    () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    [resolvedTheme, setTheme],
  );

  return (
    <div className="min-h-screen bg-background text-text antialiased">
      {/* ── Navbar ──────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link to="/" className="shrink-0">
            <BrandMark />
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-text-muted md:flex">
            {NAV_ITEMS.map((item) =>
              item.external ? (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-text"
                >
                  {item.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <a key={item.id} href={item.href} className="transition-colors hover:text-text">
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-md p-1.5 text-text-muted transition-colors hover:bg-surface-elevated hover:text-text"
              aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            >
              {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            {isAuthenticated ? (
              <Link
                to="/today"
                className="rounded-md px-3 py-1.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-elevated hover:text-text"
              >
                Open app
              </Link>
            ) : (
              <Link
                to="/login"
                className="rounded-md px-3 py-1.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-elevated hover:text-text"
              >
                Sign in
              </Link>
            )}
            <DemoButton onClick={handleTryDemo} loading={startingDemo} size="sm" />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-md p-1.5 text-text-muted hover:bg-surface-elevated hover:text-text md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
            <nav className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) =>
                item.external ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 text-sm text-text-muted hover:bg-surface-elevated hover:text-text"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <a
                    key={item.id}
                    href={item.href}
                    className="rounded-md px-3 py-2.5 text-sm text-text-muted hover:bg-surface-elevated hover:text-text"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ),
              )}
              <div className="mt-2 flex items-center gap-2 border-t border-border pt-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
                  className="rounded-md p-1.5 text-text-muted hover:bg-surface-elevated"
                >
                  {resolvedTheme === "dark" ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </button>
                {isAuthenticated ? (
                  <Link
                    to="/today"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-text-muted hover:text-text"
                  >
                    Open app
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-text-muted hover:text-text"
                  >
                    Sign in
                  </Link>
                )}
                <DemoButton onClick={handleTryDemo} loading={startingDemo} size="sm" />
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-grid-fade bg-[size:28px_28px] opacity-40"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[800px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/[0.10] blur-3xl"
          />

          <div className="relative mx-auto max-w-[1200px] px-4 pb-20 pt-14 sm:px-6 lg:pt-20">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="space-y-6"
              >
                <motion.div variants={fadeUp}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.10] px-3.5 py-1.5 text-xs font-semibold text-accent">
                    <Zap className="h-3.5 w-3.5" />
                    Open Source · React 18 + Django 5 + Groq AI
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="text-balance text-4xl font-bold tracking-tight text-text sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem]"
                >
                  Bug tracking built for small teams who actually ship.
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="max-w-lg text-base leading-relaxed text-text-muted sm:text-lg"
                >
                  Paste a raw stack trace, Sentry alert, or Slack report. BugSense turns it into a
                  structured ticket in under 2 seconds — with repro steps, priority, and PostgreSQL
                  trigram duplicate detection built in.
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-1">
                  <DemoButton onClick={handleTryDemo} loading={startingDemo} />
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:bg-surface-elevated"
                  >
                    <Star className="h-4 w-4" />
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
                  </a>
                </motion.div>

                <motion.p variants={fadeUp} className="text-xs text-text-muted">
                  1-click ephemeral demo (Acme Checkout) &nbsp;·&nbsp; No signup &nbsp;·&nbsp; 220+
                  automated tests
                </motion.p>
              </motion.div>

              <FadeIn delay={0.15}>
                <InteractiveTriageDemo id="demo" />
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Stack & verification strip ────────────────────────────────────── */}
        <section className="border-y border-border bg-surface-elevated py-4">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-center gap-0 text-xs font-medium text-text-muted">
              {[
                <span key="github" className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                  MIT Open Source
                </span>,
                <span key="stack" className="font-mono">
                  React 18 + TypeScript + Django 5
                </span>,
                <span key="groq" className="inline-flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-accent" />
                  Groq LLM &lt; 2s
                </span>,
                <span key="pg" className="font-mono">
                  PostgreSQL 16 · pg_trgm
                </span>,
                <span key="tests" className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  220+ tests passing
                </span>,
              ].map((item, i, arr) => (
                <span key={i} className="flex items-center">
                  <span className="px-4 py-1 sm:px-5">{item}</span>
                  {i < arr.length - 1 && (
                    <span className="hidden text-border sm:inline" aria-hidden>
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works ─────────────────────────────────────────────────── */}
        <section id="how-it-works" className="bg-surface-elevated py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-12 max-w-xl space-y-2">
              <SectionLabel>Workflow</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">
                From raw report to shipped fix
              </h2>
              <p className="text-base text-text-muted">
                Three stages designed for zero triage friction and clean GitHub integration.
              </p>
            </FadeIn>

            <div className="grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <FadeIn key={step.number} delay={i * 0.1}>
                    <article className="relative flex h-full flex-col gap-4 rounded-xl border border-border bg-surface p-6 shadow-card">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/[0.10] font-mono text-xs font-black text-accent">
                          {step.number}
                        </span>
                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface-elevated text-text-muted">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-text">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-muted">
                          {step.description}
                        </p>
                      </div>
                      <p className="mt-auto border-t border-border/60 pt-3 font-mono text-[11px] text-text-muted">
                        {step.detail}
                      </p>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Interactive Product Showcase ──────────────────────────────────── */}
        <section id="preview" className="border-t border-border bg-background py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-10 max-w-2xl space-y-2">
              <SectionLabel>Workspace Preview</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">
                Inspect the workspace before you launch the demo
              </h2>
              <p className="text-base text-text-muted">
                Switch between the optimistic Kanban board, cached velocity charts, and keyboard
                command palette.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <ProductPreviewShowcase />
            </FadeIn>
          </div>
        </section>

        {/* ── Features grid ────────────────────────────────────────────────── */}
        <section id="features" className="border-y border-border bg-surface-elevated py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-12 max-w-xl space-y-2">
              <SectionLabel>Features</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">
                Everything a small team needs. Nothing they don&apos;t.
              </h2>
              <p className="text-base text-text-muted">
                Built with Linear-grade responsiveness and strictly tested backend services.
              </p>
            </FadeIn>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <FadeIn key={feature.id} delay={i * 0.06}>
                    <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5 shadow-card transition-all hover:border-accent/30 hover:shadow-[0_4px_24px_hsl(var(--accent)/0.10)]">
                      <div className="flex items-start justify-between">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/[0.10] text-accent">
                          <Icon className="h-5 w-5" />
                        </div>
                        {feature.badge && (
                          <span className="rounded-full border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-text-muted">
                            {feature.badge}
                          </span>
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-text">{feature.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                          {feature.description}
                        </p>
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── AI triage deep-dive ───────────────────────────────────────────── */}
        <section className="bg-background py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid items-start gap-12 lg:grid-cols-2">
              <FadeIn className="space-y-5">
                <SectionLabel>AI triage</SectionLabel>
                <h2 className="text-3xl font-bold tracking-tight text-text">
                  Stop translating vague reports by hand.
                </h2>
                <p className="text-base leading-relaxed text-text-muted">
                  Keep the original report attached for reference while working from an editable,
                  AI-drafted, reproducible ticket. BugSense checks for duplicates before you even
                  save.
                </p>
                <ul className="space-y-2.5 text-sm">
                  {[
                    "Title, priority & severity extracted into strict Pydantic schemas",
                    "Repro steps numbered, editable, and fallback-safe offline",
                    "Project-scoped trigram duplicate warning before saving",
                    "Accepts stack traces, emails, Sentry alerts & Slack /bug payloads",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2 text-text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={handleTryDemo}
                  disabled={startingDemo}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline disabled:opacity-60"
                >
                  Try AI triage in the live demo →
                </button>
              </FadeIn>
              <FadeIn delay={0.12}>
                <BeforeAfterComparison />
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Metrics bar ───────────────────────────────────────────────────── */}
        <section className="border-y border-accent/20 bg-accent/[0.07] py-14">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {METRICS.map((metric, i) => (
                <FadeIn key={metric.label} delay={i * 0.08} className="text-center">
                  <div className="text-3xl font-black tracking-tight text-accent sm:text-4xl">
                    <AnimatedCounter
                      target={metric.numericValue}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-text-muted">{metric.label}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Architecture & Engineering Stack (replaces fake testimonial) ──── */}
        <section id="architecture" className="bg-background py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-12 max-w-2xl space-y-2">
              <SectionLabel>Under the hood</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">
                Engineered end-to-end with production discipline
              </h2>
              <p className="text-base text-text-muted">
                Clean domain boundaries, deterministic fallbacks, and automated CI quality gates
                across both frontend and backend.
              </p>
            </FadeIn>

            <div className="grid gap-5 md:grid-cols-2">
              {ARCHITECTURE_LAYERS.map((layer, i) => {
                const Icon = layer.icon;
                return (
                  <FadeIn key={layer.id} delay={i * 0.08}>
                    <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-6 shadow-card">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/[0.10] text-accent">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-text">{layer.title}</h3>
                            <p className="font-mono text-[11px] text-accent">{layer.stack}</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-text-muted">{layer.summary}</p>
                      <div className="mt-auto flex flex-wrap gap-2 border-t border-border/60 pt-3">
                        {layer.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Live Demo & Self-Host Quickstart (replaces fake pricing) ──────── */}
        <section id="self-host" className="border-t border-border bg-surface-elevated py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-12 max-w-2xl space-y-2">
              <SectionLabel>Try or Self-Host</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">
                Explore live in 1 click, or run locally in 2 minutes
              </h2>
              <p className="text-base text-text-muted">
                MIT open source. Launch a seeded ephemeral workspace instantly or clone the repo and
                boot with Docker Compose.
              </p>
            </FadeIn>

            <div className="grid items-stretch gap-6 lg:grid-cols-2">
              {/* Instant Ephemeral Demo */}
              <FadeIn className="flex">
                <div className="flex w-full flex-col rounded-2xl border border-accent/50 bg-surface p-6 shadow-card ring-2 ring-accent/15 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-white">
                      Instant Live Demo
                    </span>
                    <span className="font-mono text-xs text-text-muted">Zero signup</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-text">
                    Ephemeral &ldquo;Acme Checkout&rdquo; Workspace
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    Clicking below provisions an isolated demo session (`POST /api/v1/auth/demo/`)
                    with pre-seeded issues, teammates, triage rotation, and activity history.
                  </p>
                  <ul className="my-6 flex-1 space-y-2.5 text-sm">
                    {[
                      "Test AI Triage (⌘J) and duplicate detection live",
                      "Drag & drop issues across the 60 FPS Kanban board",
                      "Inspect velocity burnup charts & ⌘K command search",
                      "No email, password, or credit card required",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2 text-text">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-3">
                    <DemoButton onClick={handleTryDemo} loading={startingDemo} />
                    <Link
                      to="/login"
                      className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-4 text-sm font-medium text-text transition-colors hover:bg-background"
                    >
                      Sign in
                    </Link>
                  </div>
                </div>
              </FadeIn>

              {/* Self-Host Quickstart */}
              <FadeIn delay={0.1} className="flex">
                <div className="flex w-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
                      <Terminal className="h-3.5 w-3.5" />
                      Self-Host · MIT License
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyQuickstart}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-text-muted transition-colors hover:text-text"
                    >
                      {copiedQuickstart ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy setup
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-text">
                    {QUICKSTART_SNIPPET}
                  </pre>

                  <div className="mt-5 flex-1 space-y-3">
                    {SELF_HOST_HIGHLIGHTS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="flex items-start gap-2.5 text-xs">
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <div>
                            <span className="font-semibold text-text">{item.label}: </span>
                            <span className="text-text-muted">{item.detail}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={GITHUB_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 text-sm font-medium text-text transition-colors hover:bg-background"
                    >
                      Clone Repository
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`${GITHUB_REPO_URL}/blob/main/docs/postman/BugSense.postman_collection.json`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 text-sm font-medium text-text transition-colors hover:bg-background"
                    >
                      Postman Collection
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Final CTA banner ──────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-t border-border bg-background py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-3xl"
          />
          <FadeIn className="relative mx-auto max-w-[1200px] px-4 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Ready to see BugSense in action?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-text-muted">
              Launch the seeded demo workspace now — test AI triage, the `@dnd-kit` Kanban board,
              and analytics with zero setup.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <DemoButton onClick={handleTryDemo} loading={startingDemo} />
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:bg-surface-elevated"
              >
                <Star className="h-4 w-4" />
                Star on GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
              </a>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1">
                <Command className="h-3 w-3" /> Press <kbd className="font-mono">⌘K</kbd> inside
                the app for instant search
              </span>
            </p>
          </FadeIn>
        </section>
      </main>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="border-t border-border bg-surface-elevated py-10 text-xs text-text-muted">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <BrandMark />
              <p className="leading-relaxed">
                AI-native bug tracking built with React 18, Django 5, PostgreSQL, and Groq. MIT
                open source.
              </p>
              <p>
                © {new Date().getFullYear()} BugSense · Built by{" "}
                <a
                  href="https://github.com/meetsojitra08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-text hover:underline"
                >
                  Meet Sojitra
                </a>
              </p>
            </div>

            <div>
              <p className="mb-3 font-semibold text-text">Product</p>
              <ul className="space-y-2">
                {[
                  { label: "Workflow", href: "#how-it-works" },
                  { label: "Preview", href: "#preview" },
                  { label: "Features", href: "#features" },
                  { label: "Architecture", href: "#architecture" },
                  { label: "Self-Host", href: "#self-host" },
                ].map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-text">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-semibold text-text">Workspace</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={handleTryDemo}
                    disabled={startingDemo}
                    className="hover:text-text"
                  >
                    Launch Demo
                  </button>
                </li>
                <li>
                  <Link to="/login" className="hover:text-text">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-text">
                    Create account
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 font-semibold text-text">Engineering &amp; Docs</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-text"
                  >
                    GitHub Repository <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${GITHUB_REPO_URL}/blob/main/README.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-text"
                  >
                    Architecture &amp; Docs <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${GITHUB_REPO_URL}/blob/main/docs/postman/BugSense.postman_collection.json`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-text"
                  >
                    Postman Collection <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${GITHUB_REPO_URL}/blob/main/LICENSE`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-text"
                  >
                    MIT License <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
