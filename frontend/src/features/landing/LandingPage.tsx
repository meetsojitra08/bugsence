import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Loader2,
  Menu,
  Moon,
  Pause,
  Play,
  Sparkles,
  Star,
  Sun,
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
  DEMO_STAGES,
  FEATURES,
  HOW_IT_WORKS_STEPS,
  METRICS,
  NAV_ITEMS,
  PRICING_PLANS,
  RAW_REPORT_SAMPLE,
  STRUCTURED_TICKET_SAMPLE,
  TESTIMONIAL,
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

function AnimatedCounter({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

// ─── Interactive triage demo ──────────────────────────────────────────────────

function InteractiveTriageDemo({ id }: { id?: string }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStageIndex((p) => (p + 1) % DEMO_STAGES.length), 3333);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeStage = DEMO_STAGES[stageIndex];

  return (
    <div
      id={id}
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Chrome bar */}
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
                onClick={() => { setStageIndex(idx); setPaused(true); }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active ? "bg-accent text-white" : "text-text-muted hover:bg-background hover:text-text"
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
          <div key={stage.step} className={`h-0.5 rounded-full transition-colors duration-300 ${idx <= stageIndex ? "bg-accent" : "bg-border"}`} />
        ))}
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="mb-3 text-xs font-medium text-text-muted">{activeStage.caption}</p>

        {activeStage.step === "paste" && (
          <div className="space-y-3 rounded-lg border border-border bg-background p-4">
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span className="font-mono uppercase tracking-wider">Capture · Raw paste</span>
              <span className="inline-flex items-center gap-1 text-accent"><Sparkles className="h-3 w-3" /> Preparing triage…</span>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-text">{RAW_REPORT_SAMPLE}</pre>
          </div>
        )}

        {activeStage.step === "triaged" && (
          <div className="space-y-3 rounded-lg border border-accent/40 bg-accent/[0.04] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                <Sparkles className="h-3.5 w-3.5" /> Drafted from report
              </span>
              <span className="rounded bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-muted">No duplicates found</span>
            </div>
            <div className="text-sm font-semibold text-text">{STRUCTURED_TICKET_SAMPLE.title}</div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 text-text">{STRUCTURED_TICKET_SAMPLE.type}</span>
              <span className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-2 py-0.5 text-text">
                <PriorityIcon priority="high" />{STRUCTURED_TICKET_SAMPLE.priority}
              </span>
              <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 text-text-muted">{STRUCTURED_TICKET_SAMPLE.environment}</span>
            </div>
            <ol className="list-decimal space-y-1 pl-4 text-xs text-text-muted">
              {STRUCTURED_TICKET_SAMPLE.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        )}

        {activeStage.step === "assigned" && (
          <div className="space-y-3 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.06] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-accent">{STRUCTURED_TICKET_SAMPLE.key}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="h-3 w-3" /> Accepted to Todo
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-text">
                <UserCheck className="h-3.5 w-3.5 text-accent" /> Assigned to {STRUCTURED_TICKET_SAMPLE.assignee}
              </span>
            </div>
            <p className="text-sm font-medium text-text">{STRUCTURED_TICKET_SAMPLE.title}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <GitBranch className="h-3.5 w-3.5" /> fix/web-48-checkout-gift-card
              </span>
              <span>Reporter notified on resolution</span>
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
            <PriorityIcon priority="high" />{STRUCTURED_TICKET_SAMPLE.priority}
          </span>
        </div>
        <h3 className="text-base font-semibold text-text">{STRUCTURED_TICKET_SAMPLE.title}</h3>
        <div className="mt-3 space-y-2.5 text-xs text-text-muted">
          <div>
            <span className="font-semibold text-text">Drafted steps (editable):</span>
            <ol className="mt-1 list-decimal space-y-0.5 pl-4">
              {STRUCTURED_TICKET_SAMPLE.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
          <p><span className="font-semibold text-text">Expected:</span> {STRUCTURED_TICKET_SAMPLE.expected}</p>
          <p><span className="font-semibold text-text">Actual:</span> {STRUCTURED_TICKET_SAMPLE.actual}</p>
          <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
            <span className="rounded bg-surface-elevated px-2 py-0.5 text-text">Assignee: {STRUCTURED_TICKET_SAMPLE.assignee}</span>
            <span className="rounded bg-surface-elevated px-2 py-0.5 text-text">Reporter: {STRUCTURED_TICKET_SAMPLE.reporter}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Reusable CTA button ──────────────────────────────────────────────────────

interface DemoButtonProps { onClick: () => void; loading: boolean; size?: "default" | "sm"; }

function DemoButton({ onClick, loading, size = "default" }: DemoButtonProps) {
  if (size === "sm") {
    return (
      <button type="button" onClick={onClick} disabled={loading}
        className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-60">
        {loading ? "Loading…" : "Try demo"}
      </button>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={loading}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.98] disabled:opacity-60">
      {loading ? (<><Loader2 className="h-4 w-4 animate-spin" />Preparing demo…</>) : (<>Try Demo Workspace<ArrowRight className="h-4 w-4" /></>)}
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

  const handleTryDemo = useCallback(async () => {
    setStartingDemo(true);
    try {
      const demoProject = await startDemo();
      if (demoProject?.id) setCurrentProjectId(demoProject.id);
      navigate("/today");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not launch the demo project right now.");
    } finally {
      setStartingDemo(false);
    }
  }, [startDemo, setCurrentProjectId, navigate]);

  const toggleTheme = useCallback(
    () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    [resolvedTheme, setTheme],
  );

  return (
    <div className="min-h-screen bg-background text-text antialiased">

      {/* ── Navbar ──────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link to="/" className="shrink-0"><BrandMark /></Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-text-muted md:flex">
            {NAV_ITEMS.map((item) =>
              item.external ? (
                <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-text">
                  {item.label}<ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <a key={item.id} href={item.href} className="transition-colors hover:text-text">{item.label}</a>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button type="button" onClick={toggleTheme}
              className="rounded-md p-1.5 text-text-muted transition-colors hover:bg-surface-elevated hover:text-text"
              aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}>
              {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            {isAuthenticated ? (
              <Link to="/today" className="rounded-md px-3 py-1.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-elevated hover:text-text">Open app</Link>
            ) : (
              <Link to="/login" className="rounded-md px-3 py-1.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-elevated hover:text-text">Sign in</Link>
            )}
            <DemoButton onClick={handleTryDemo} loading={startingDemo} size="sm" />
          </div>

          <button type="button" onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-md p-1.5 text-text-muted hover:bg-surface-elevated hover:text-text md:hidden"
            aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
            <nav className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) =>
                item.external ? (
                  <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 text-sm text-text-muted hover:bg-surface-elevated hover:text-text"
                    onClick={() => setMobileMenuOpen(false)}>
                    {item.label}<ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <a key={item.id} href={item.href}
                    className="rounded-md px-3 py-2.5 text-sm text-text-muted hover:bg-surface-elevated hover:text-text"
                    onClick={() => setMobileMenuOpen(false)}>
                    {item.label}
                  </a>
                ),
              )}
              <div className="mt-2 flex items-center gap-2 border-t border-border pt-3">
                <button type="button" onClick={toggleTheme} className="rounded-md p-1.5 text-text-muted hover:bg-surface-elevated">
                  {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                {isAuthenticated
                  ? <Link to="/today" className="text-sm text-text-muted hover:text-text">Open app</Link>
                  : <Link to="/login" className="text-sm text-text-muted hover:text-text">Sign in</Link>}
                <DemoButton onClick={handleTryDemo} loading={startingDemo} size="sm" />
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          {/* Dot-grid */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-fade bg-[size:28px_28px] opacity-40" />
          {/* Glow — accent/[0.10] is visible without being garish */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[800px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/[0.10] blur-3xl" />

          <div className="relative mx-auto max-w-[1200px] px-4 pb-20 pt-16 sm:px-6 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6">
                <motion.div variants={fadeUp}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.10] px-3.5 py-1.5 text-xs font-semibold text-accent">
                    <Zap className="h-3.5 w-3.5" />
                    Powered by Groq — sub-2s AI triage
                  </span>
                </motion.div>

                <motion.h1 variants={fadeUp}
                  className="text-balance text-4xl font-bold tracking-tight text-text sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem]">
                  Bug tracking built for small teams who actually ship.
                </motion.h1>

                <motion.p variants={fadeUp} className="max-w-lg text-base leading-relaxed text-text-muted sm:text-lg">
                  Paste a raw stack trace or support email. BugSense turns it into a structured ticket
                  in under 2 seconds — with repro steps, priority, and duplicate detection built in.
                  No setup ceremony.
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-1">
                  <DemoButton onClick={handleTryDemo} loading={startingDemo} />
                  <a href="https://github.com/meetsojitra08/bugsence" target="_blank" rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:bg-surface-elevated">
                    <Star className="h-4 w-4" />Star on GitHub<ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
                  </a>
                </motion.div>

                <motion.p variants={fadeUp} className="text-xs text-text-muted">
                  No sign-up required &nbsp;·&nbsp; MIT open source &nbsp;·&nbsp; Works in 2 minutes
                </motion.p>
              </motion.div>

              <FadeIn delay={0.2}>
                <InteractiveTriageDemo id="demo" />
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Social proof strip ────────────────────────────────────────────── */}
        {/*
          FIX: was just plain floating text. Now uses pipe separators + slightly
          stronger background so it reads as a proper trust band.
        */}
        <section className="border-y border-border bg-surface-elevated py-4">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-center gap-0 text-xs font-medium text-text-muted">
              {[
                <span key="github" className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-accent text-accent" />Open source on GitHub</span>,
                <span key="stack" className="font-mono">React 18 + Django 5</span>,
                <span key="groq" className="inline-flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-accent" />Groq LLM &lt; 2s</span>,
                <span key="pg" className="font-mono">pgvector · PostgreSQL 16</span>,
                <span key="tests" className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />130+ tests</span>,
              ].map((item, i, arr) => (
                <span key={i} className="flex items-center">
                  <span className="px-4 sm:px-6">{item}</span>
                  {i < arr.length - 1 && <span className="text-border" aria-hidden>|</span>}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works ─────────────────────────────────────────────────── */}
        {/*
          FIX: was on raw bg-background making cards invisible in dark mode.
          Now uses bg-surface-elevated as the section bg so cards (bg-surface) stand out.
        */}
        <section id="how-it-works" className="bg-surface-elevated py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-12 max-w-xl space-y-2">
              <SectionLabel>How it works</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">From raw report to shipped fix</h2>
              <p className="text-base text-text-muted">Three steps. No configuration. Works with your existing tools.</p>
            </FadeIn>

            <div className="grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <FadeIn key={step.number} delay={i * 0.12}>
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
                        <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.description}</p>
                      </div>
                      <p className="mt-auto border-t border-border/60 pt-3 font-mono text-[11px] text-text-muted">{step.detail}</p>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Features grid ────────────────────────────────────────────────── */}
        {/*
          FIX: was bg-surface-elevated/30 (too transparent → invisible in dark).
          Now uses bg-background so the section is clearly distinct from the
          surface-elevated How-It-Works above it.
        */}
        <section id="features" className="border-y border-border bg-background py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-12 max-w-xl space-y-2">
              <SectionLabel>Features</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">
                Everything a small team needs. Nothing they don't.
              </h2>
              <p className="text-base text-text-muted">Built with the same craft as Linear — without the enterprise tax.</p>
            </FadeIn>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <FadeIn key={feature.id} delay={i * 0.08}>
                    {/*
                      FIX: cards were bg-surface on bg-background in dark mode
                      (barely distinguishable). Added shadow-card + explicit border
                      so they read as distinct cards on the dark background.
                    */}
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
                        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{feature.description}</p>
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── AI triage deep-dive ───────────────────────────────────────────── */}
        <section className="bg-surface-elevated py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid items-start gap-12 lg:grid-cols-2">
              <FadeIn className="space-y-5">
                <SectionLabel>AI triage</SectionLabel>
                <h2 className="text-3xl font-bold tracking-tight text-text">
                  Stop translating vague reports by hand.
                </h2>
                <p className="text-base leading-relaxed text-text-muted">
                  Keep the original report attached for reference while working from an editable,
                  AI-drafted, reproducible ticket. BugSense checks for duplicates before you even save.
                </p>
                <ul className="space-y-2.5 text-sm">
                  {[
                    "Title, priority & severity extracted automatically",
                    "Repro steps numbered and editable",
                    "Duplicate banner before saving",
                    "Accepts stack traces, emails, Slack threads",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2 text-text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={handleTryDemo} disabled={startingDemo}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline disabled:opacity-60">
                  See it live in the demo →
                </button>
              </FadeIn>
              <FadeIn delay={0.15}>
                <BeforeAfterComparison />
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Metrics bar ───────────────────────────────────────────────────── */}
        {/*
          FIX: previously used bg-surface-elevated/40 which is essentially invisible
          in dark mode and had no visual differentiation. Now uses a vivid accent-tinted
          background + contrasting border so it reads as a prominent "highlight strip".
        */}
        <section className="border-y border-accent/20 bg-accent/[0.07] py-14">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {METRICS.map((metric, i) => (
                <FadeIn key={metric.label} delay={i * 0.08} className="text-center">
                  <div className="text-3xl font-black tracking-tight text-accent sm:text-4xl">
                    <AnimatedCounter target={metric.numericValue} prefix={metric.prefix} suffix={metric.suffix} />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-text-muted">{metric.label}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonial ───────────────────────────────────────────────────── */}
        {/*
          FIX: card had almost zero contrast (bg-surface on bg-background in dark = #121212 on #000).
          Testimonial section now sits on bg-background, card uses bg-surface with shadow-card
          and a subtle accent border to lift it off the page.
        */}
        <section className="bg-background py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn>
              <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-surface p-8 shadow-card sm:p-10">
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: TESTIMONIAL.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="text-lg font-medium leading-relaxed text-text sm:text-xl">
                  &ldquo;{TESTIMONIAL.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/[0.15] text-sm font-bold text-accent">
                    {TESTIMONIAL.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text">{TESTIMONIAL.name}</p>
                    <p className="text-xs text-text-muted">{TESTIMONIAL.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Pricing ───────────────────────────────────────────────────────── */}
        <section id="pricing" className="border-t border-border bg-surface-elevated py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <FadeIn className="mb-12 max-w-xl space-y-2">
              <SectionLabel>Pricing</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-text">Open source. Self-host free, forever.</h2>
              <p className="text-base text-text-muted">MIT licensed. Run it yourself or wait for our managed cloud (coming soon).</p>
            </FadeIn>

            {/*
              FIX: pricing cards had different heights. Outer grid items now use h-full
              so all cards stretch equally. "Most Popular" badge uses padding-top on the
              highlighted card content rather than relying on overflow-visible + negative margin.
            */}
            <div className="grid items-stretch gap-5 md:grid-cols-3">
              {PRICING_PLANS.map((plan, i) => (
                <FadeIn key={plan.id} delay={i * 0.1} className="flex">
                  <div className={`relative flex w-full flex-col overflow-visible rounded-2xl border shadow-card ${
                    plan.highlighted
                      ? "border-accent/50 bg-surface ring-2 ring-accent/20"
                      : "border-border bg-surface"
                  }`}>
                    {plan.highlighted && (
                      <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3 py-1 text-[11px] font-bold leading-none text-white shadow">
                        Most Popular
                      </span>
                    )}
                    <div className={`flex flex-1 flex-col p-6 ${plan.highlighted ? "pt-8" : ""}`}>
                      <div className="mb-5">
                        <h3 className="text-base font-bold text-text">{plan.name}</h3>
                        <div className="mt-2">
                          <span className="text-3xl font-black tracking-tight text-text">{plan.price}</span>
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-text-muted">{plan.priceDetail}</p>
                        <p className="mt-3 text-sm text-text-muted">{plan.description}</p>
                      </div>

                      <ul className="mb-6 flex-1 space-y-2.5">
                        {plan.features.map((feature) => (
                          <li key={feature.text} className="flex items-start gap-2 text-sm">
                            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${feature.included ? "text-accent" : "text-border"}`} />
                            <span className={feature.included ? "text-text" : "text-text-muted line-through"}>
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {plan.ctaVariant === "primary" ? (
                        <button type="button" onClick={handleTryDemo} disabled={startingDemo}
                          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-60">
                          {startingDemo ? <Loader2 className="h-4 w-4 animate-spin" /> : plan.cta}
                        </button>
                      ) : (
                        <a href="https://github.com/meetsojitra08/bugsence" target="_blank" rel="noopener noreferrer"
                          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface-elevated text-sm font-medium text-text transition-colors hover:border-border/80 hover:bg-background">
                          {plan.cta}<ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA banner ──────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-t border-border bg-background py-24">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-3xl" />
          <FadeIn className="relative mx-auto max-w-[1200px] px-4 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Ready to fix bugs faster?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-text-muted">
              Launch the demo workspace now — no signup, no credit card. See real sample bugs,
              the Kanban board, and AI triage in action.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <DemoButton onClick={handleTryDemo} loading={startingDemo} />
              <a href="https://github.com/meetsojitra08/bugsence" target="_blank" rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:bg-surface-elevated">
                <Star className="h-4 w-4" />Star on GitHub<ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
              </a>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              No sign-up required &nbsp;·&nbsp; MIT open source &nbsp;·&nbsp; Self-host in 2 minutes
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
              <p className="leading-relaxed">AI-native bug tracking for small dev teams. MIT open source.</p>
              <p>© {new Date().getFullYear()} BugSense</p>
            </div>

            <div>
              <p className="mb-3 font-semibold text-text">Product</p>
              <ul className="space-y-2">
                {[{ label: "Features", href: "#features" }, { label: "How it works", href: "#how-it-works" }, { label: "Demo", href: "#demo" }, { label: "Pricing", href: "#pricing" }].map((link) => (
                  <li key={link.href}><a href={link.href} className="hover:text-text">{link.label}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-semibold text-text">Account</p>
              <ul className="space-y-2">
                <li><Link to="/login" className="hover:text-text">Sign in</Link></li>
                <li><Link to="/register" className="hover:text-text">Create account</Link></li>
              </ul>
            </div>

            <div>
              <p className="mb-3 font-semibold text-text">Open Source</p>
              <ul className="space-y-2">
                <li><a href="https://github.com/meetsojitra08/bugsence" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-text">GitHub <ArrowUpRight className="h-3 w-3" /></a></li>
                <li><a href="https://github.com/meetsojitra08/bugsence/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-text">MIT License <ArrowUpRight className="h-3 w-3" /></a></li>
                <li><a href="https://github.com/meetsojitra08/bugsence/issues" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-text">Report a Bug <ArrowUpRight className="h-3 w-3" /></a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
