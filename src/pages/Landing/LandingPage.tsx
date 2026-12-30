import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  ClipboardCheck,
  Cpu,
  FileBarChart2,
  Gauge,
  Headphones,
  Moon,
  ShieldCheck,
  SmilePlus,
  Sun,
  TicketCheck,
  TriangleAlert,
  Shuffle,
} from 'lucide-react';
import { Logo } from '../../components/common/Logo';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const HERO_BG =
  'radial-gradient(circle at 15% 20%, rgba(52, 10, 14, 0.55) 0%, transparent 45%), radial-gradient(circle at 85% 75%, rgba(129, 129, 93, 0.18) 0%, transparent 45%), linear-gradient(155deg, #020c45 0%, #05114d 60%, #340A0E 100%)';

const highlights = [
  { value: '3', label: 'Specialist AI agents per call' },
  { value: '100%', label: 'Deterministic, repeatable scoring' },
  { value: '< 50%', label: 'Auto-flagged for QC review' },
  { value: 'PDF', label: 'Weekly and monthly reports, ready to share' },
];

const features = [
  {
    icon: ShieldCheck,
    title: 'SOP compliance checks',
    body: 'Every sampled call is checked against the SOP for its category, retrieved from your banking knowledge base.',
  },
  {
    icon: SmilePlus,
    title: 'Customer sentiment',
    body: 'A dedicated agent reads how the customer felt across the call, not just how it ended.',
  },
  {
    icon: TicketCheck,
    title: 'Ticket validation',
    body: 'Confirms the ticket that was logged matches what actually happened on the call.',
  },
  {
    icon: Cpu,
    title: 'Live pipeline monitoring',
    body: 'Follow each call through every stage, see what is queued, running or failed, and why.',
  },
  {
    icon: TriangleAlert,
    title: 'Low-score QC queue',
    body: 'Calls scoring below 50% land in a review queue with the recording, transcript findings and ticket.',
  },
  {
    icon: FileBarChart2,
    title: 'Executive reporting',
    body: 'Weekly per-employee and monthly organization reports with trends, exported as PDF.',
  },
];

const steps = [
  {
    icon: Shuffle,
    title: 'Sample',
    body: 'Calls are sampled daily from the application database.',
  },
  {
    icon: BookOpenCheck,
    title: 'Ground',
    body: 'The right SOP and banking knowledge are retrieved for each call category.',
  },
  {
    icon: ClipboardCheck,
    title: 'Evaluate',
    body: 'Compliance, Sentiment and Ticket Validation agents analyze the call in parallel.',
  },
  {
    icon: Gauge,
    title: 'Score & report',
    body: 'A deterministic engine scores the call, flags low scores and feeds scheduled reports.',
  },
];

const sampleBars = [
  { label: '90–100%', width: '72%', color: 'bg-[#4b61b8]' },
  { label: '80–89%', width: '58%', color: 'bg-[#7a8ee0]' },
  { label: '70–79%', width: '30%', color: 'bg-[#81815D]' },
  { label: '50–69%', width: '20%', color: 'bg-[#b5b592]' },
  { label: 'Below 50%', width: '14%', color: 'bg-[#c2414d]' },
];

/** Static product preview for the hero. Clearly marked as sample data. */
const ProductPreview: React.FC = () => (
  <div
    className="w-full max-w-md rounded-2xl border border-white/15 bg-white/[0.06] p-5 text-white shadow-2xl backdrop-blur-sm"
    aria-label="Preview of the RAQEEB dashboard with sample data"
    role="img"
  >
    <div className="flex items-center justify-between">
      <span className="text-sm font-semibold">Quality overview</span>
      <span className="rounded-md border border-white/20 px-2 py-0.5 text-xs text-white/80">Sample data</span>
    </div>

    <div className="mt-4 grid grid-cols-2 gap-3">
      <div className="rounded-xl bg-white/[0.08] p-3">
        <span className="block text-xs text-white/70">Average quality score</span>
        <span className="mt-1 block text-2xl font-bold">78.7%</span>
      </div>
      <div className="rounded-xl bg-white/[0.08] p-3">
        <span className="block text-xs text-white/70">Flagged for QC</span>
        <span className="mt-1 block text-2xl font-bold">7 calls</span>
      </div>
    </div>

    <div className="mt-4 space-y-2">
      {sampleBars.map((bar) => (
        <div key={bar.label} className="flex items-center gap-3 text-xs">
          <span className="w-20 shrink-0 whitespace-nowrap text-white/75">{bar.label}</span>
          <div className="h-2 flex-1 rounded-full bg-white/10">
            <div className={`h-2 rounded-full ${bar.color}`} style={{ width: bar.width }} />
          </div>
        </div>
      ))}
    </div>

    <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-xs">
      <div className="flex items-center gap-2">
        <Headphones className="h-4 w-4 text-white/70" aria-hidden="true" />
        <span className="font-mono">CALL-9048</span>
        <span className="text-white/70">Complaint escalation</span>
      </div>
      <span className="rounded-full bg-[#c2414d]/25 px-2 py-0.5 font-semibold text-[#ffb3ba]">34%</span>
    </div>
  </div>
);

export const LandingPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const primaryHref = isAuthenticated ? '/dashboard' : '/login';
  const primaryLabel = isAuthenticated ? 'Open dashboard' : 'Sign in to dashboard';

  return (
    <div className="min-h-screen bg-[var(--surface-page)] text-[var(--text-900)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#020c45]"
      >
        Skip to content
      </a>

      {/* Hero (always dark, matches the Login panel) */}
      <header className="relative overflow-hidden text-white" style={{ background: HERO_BG }}>
        <nav
          className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
          aria-label="Primary"
        >
          <Link to="/" aria-label="RAQEEB home">
            <Logo variant="light" className="h-12 w-auto sm:h-14" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-6">
            <a href="#features" className="hidden text-sm font-medium text-white/80 hover:text-white md:inline">
              Features
            </a>
            <a href="#how-it-works" className="hidden text-sm font-medium text-white/80 hover:text-white md:inline">
              How it works
            </a>
            <button
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white/85 transition-colors hover:bg-white/10"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <Link
              to={primaryHref}
              className="inline-flex h-11 items-center rounded-xl bg-white px-4 text-sm font-semibold text-[#020c45] transition-colors hover:bg-white/90"
            >
              {isAuthenticated ? 'Dashboard' : 'Sign in'}
            </Link>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b5b592]" aria-hidden="true" />
              AI call quality assurance for banking contact centers
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Every sampled call, scored with deterministic precision.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              RAQEEB (رقيب) evaluates your calls with three specialist AI agents, flags the ones
              that need a human, and turns the results into reports your managers can act on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={primaryHref}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#020c45] transition-colors hover:bg-white/90"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center rounded-xl border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <ProductPreview />
          </div>
        </div>
      </header>

      <main id="main">
        {/* Highlights */}
        <section aria-label="Highlights" className="border-b border-[var(--border-subtle)] bg-[var(--surface-card)]">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 sm:px-8 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="text-2xl font-bold text-[var(--text-950)] sm:text-3xl">{h.value}</dd>
                <dd className="mt-1 text-sm text-[var(--text-600)]">{h.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-6">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent-600)]">Features</p>
              <h2 id="features-title" className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-950)]">
                One console for call quality, from sample to report
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-600)]">
                Replace manual spot checks with consistent, explainable evaluations across every agent and
                every category.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, body }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-50)] text-[var(--primary-500)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--text-950)]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-600)]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          aria-labelledby="how-title"
          className="scroll-mt-6 border-y border-[var(--border-subtle)] bg-[var(--surface-card)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent-600)]">How it works</p>
              <h2 id="how-title" className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-950)]">
                Four steps, fully automated
              </h2>
            </div>

            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ icon: Icon, title, body }, i) => (
                <li key={title}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-500)] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-[var(--text-500)]">Step {i + 1}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--text-950)]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-600)]">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Final CTA */}
        <section aria-labelledby="cta-title" className="px-5 py-20 sm:px-8">
          <div
            className="mx-auto max-w-6xl rounded-3xl px-6 py-14 text-center text-white sm:px-12"
            style={{ background: HERO_BG }}
          >
            <h2 id="cta-title" className="text-3xl font-bold tracking-tight">
              See your call quality at a glance
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80">
              Sign in to the administrator console to explore the dashboard, the agent pipeline and the QC queue.
            </p>
            <Link
              to={primaryHref}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#020c45] transition-colors hover:bg-white/90"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-[var(--text-600)] sm:flex-row sm:px-8">
          <Logo className="h-10 w-auto" />
          <span>RAQEEB (رقيب) — AI Call Quality Monitoring</span>
        </div>
      </footer>
    </div>
  );
};
