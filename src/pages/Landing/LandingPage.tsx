import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  ClipboardCheck,
  Cpu,
  FileBarChart2,
  Gauge,
  Headphones,
  Languages,
  Moon,
  ShieldCheck,
  SmilePlus,
  Sun,
  TicketCheck,
  TriangleAlert,
  Shuffle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Logo } from '../../components/common/Logo';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { onSplashDone } from '../../utils/splashSignal';
import { Tilt } from './Tilt';

/** Inline style that sets the stagger delay used by the landing animations. */
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts from 0 to `target` once `start` is true (final value right away under reduced motion). */
function useCountUp(target: number, start: boolean, durationMs = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start || prefersReducedMotion()) return;
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      setValue(target * (1 - Math.pow(1 - p, 3))); // ease-out cubic
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, durationMs]);
  return start && prefersReducedMotion() ? target : value;
}

type Lang = 'en' | 'ar';
const LANG_STORAGE_KEY = 'raqeeb_landing_lang';

// Dark Neon: charcoal, faint neon grid, soft navy glow, a touch of burgundy.
const HERO_BG_DARK =
  'radial-gradient(ellipse 60% 55% at 80% 30%, rgba(74, 94, 224, 0.22) 0%, transparent 70%), radial-gradient(ellipse 45% 40% at 10% 90%, rgba(52, 10, 14, 0.55) 0%, transparent 70%), linear-gradient(rgba(123, 140, 255, 0.045) 1px, transparent 1px) 0 0 / 48px 48px, linear-gradient(90deg, rgba(123, 140, 255, 0.045) 1px, transparent 1px) 0 0 / 48px 48px, linear-gradient(160deg, #16181c 0%, #111214 60%, #0d0e10 100%)';
const HERO_BG_LIGHT =
  'radial-gradient(circle at 12% 15%, rgba(2, 12, 69, 0.06) 0%, transparent 45%), radial-gradient(circle at 88% 80%, rgba(129, 129, 93, 0.16) 0%, transparent 45%), linear-gradient(160deg, #ffffff 0%, #eef0f8 55%, #f3f1ea 100%)';

const featureIcons: LucideIcon[] = [ShieldCheck, SmilePlus, TicketCheck, Cpu, TriangleAlert, FileBarChart2];
const stepIcons: LucideIcon[] = [Shuffle, BookOpenCheck, ClipboardCheck, Gauge];

const copy = {
  en: {
    navFeatures: 'Features',
    navHow: 'How it works',
    signIn: 'Sign in',
    dashboard: 'Dashboard',
    switchLang: 'العربية',
    switchLangLabel: 'Switch to Arabic',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    badge: 'AI call quality assurance for banking contact centers',
    title: 'Every sampled call, scored with deterministic precision.',
    subtitle:
      'RAQEEB evaluates your calls with three specialist AI agents, flags the ones that need a human, and turns the results into reports your managers can act on.',
    ctaSignIn: 'Sign in to dashboard',
    ctaDashboard: 'Open dashboard',
    ctaHow: 'See how it works',
    preview: {
      title: 'Quality overview',
      sample: 'Sample data',
      aria: 'Preview of the RAQEEB dashboard with sample data',
      avg: 'Average quality score',
      flagged: 'Flagged for QC',
      flaggedValue: '7 calls',
      below: 'Below 50%',
      category: 'Complaint escalation',
    },
    highlightsLabel: 'Highlights',
    highlights: [
      { value: '3', label: 'Specialist AI agents per call' },
      { value: '100%', label: 'Deterministic, repeatable scoring' },
      { value: '< 50%', label: 'Auto-flagged for QC review' },
      { value: 'PDF', label: 'Weekly and monthly reports, ready to share' },
    ],
    featuresEyebrow: 'Features',
    featuresTitle: 'One console for call quality, from sample to report',
    featuresIntro:
      'Replace manual spot checks with consistent, explainable evaluations across every agent and every category.',
    features: [
      {
        title: 'SOP compliance checks',
        body: 'Every sampled call is checked against the SOP for its category, retrieved from your banking knowledge base.',
      },
      {
        title: 'Customer sentiment',
        body: 'A dedicated agent reads how the customer felt across the call, not just how it ended.',
      },
      {
        title: 'Ticket validation',
        body: 'Confirms the ticket that was logged matches what actually happened on the call.',
      },
      {
        title: 'Live pipeline monitoring',
        body: 'Follow each call through every stage, see what is queued, running or failed, and why.',
      },
      {
        title: 'Low-score QC queue',
        body: 'Calls scoring below 50% land in a review queue with the recording, transcript findings and ticket.',
      },
      {
        title: 'Executive reporting',
        body: 'Weekly per-employee and monthly organization reports with trends, exported as PDF.',
      },
    ],
    howEyebrow: 'How it works',
    howTitle: 'Four steps, fully automated',
    stepLabel: 'Step',
    steps: [
      { title: 'Sample', body: 'Calls are sampled daily from the application database.' },
      { title: 'Ground', body: 'The right SOP and banking knowledge are retrieved for each call category.' },
      {
        title: 'Evaluate',
        body: 'Compliance, Sentiment and Ticket Validation agents analyze the call in parallel.',
      },
      {
        title: 'Score & report',
        body: 'A deterministic engine scores the call, flags low scores and feeds scheduled reports.',
      },
    ],
    ctaTitle: 'See your call quality at a glance',
    ctaBody: 'Sign in to the administrator console to explore the dashboard, the agent pipeline and the QC queue.',
    footer: 'RAQEEB (رقيب) — AI Call Quality Monitoring',
    skip: 'Skip to content',
    home: 'RAQEEB home',
  },
  ar: {
    navFeatures: 'المميزات',
    navHow: 'كيف يعمل',
    signIn: 'تسجيل الدخول',
    dashboard: 'لوحة التحكم',
    switchLang: 'English',
    switchLangLabel: 'التبديل إلى الإنجليزية',
    themeToDark: 'التبديل إلى الوضع الداكن',
    themeToLight: 'التبديل إلى الوضع الفاتح',
    badge: 'ضمان جودة المكالمات بالذكاء الاصطناعي لمراكز اتصال البنوك',
    title: 'كل مكالمة في العينة تُقيَّم بدقة ثابتة.',
    subtitle:
      'يقيّم رقيب مكالماتك عبر ثلاثة وكلاء ذكاء اصطناعي متخصصين، ويحدد المكالمات التي تحتاج إلى مراجعة بشرية، ويحوّل النتائج إلى تقارير يستطيع مديروك العمل بها.',
    ctaSignIn: 'الدخول إلى لوحة التحكم',
    ctaDashboard: 'فتح لوحة التحكم',
    ctaHow: 'تعرّف على طريقة العمل',
    preview: {
      title: 'نظرة عامة على الجودة',
      sample: 'بيانات تجريبية',
      aria: 'معاينة للوحة تحكم رقيب ببيانات تجريبية',
      avg: 'متوسط درجة الجودة',
      flagged: 'محالة لمراجعة الجودة',
      flaggedValue: '7 مكالمات',
      below: 'أقل من \u206650%\u2069',
      category: 'تصعيد شكوى',
    },
    highlightsLabel: 'أبرز النقاط',
    highlights: [
      { value: '3', label: 'وكلاء ذكاء اصطناعي متخصصون لكل مكالمة' },
      { value: '100%', label: 'تقييم ثابت يعطي النتيجة نفسها في كل مرة' },
      { value: '< 50%', label: 'تُحال تلقائيًا لمراجعة الجودة' },
      { value: 'PDF', label: 'تقارير أسبوعية وشهرية جاهزة للمشاركة' },
    ],
    featuresEyebrow: 'المميزات',
    featuresTitle: 'منصة واحدة لجودة المكالمات، من العينة حتى التقرير',
    featuresIntro: 'استبدل الفحص اليدوي العشوائي بتقييمات ثابتة وقابلة للتفسير لكل موظف ولكل فئة.',
    features: [
      {
        title: 'التحقق من الالتزام بالإجراءات',
        body: 'تُراجَع كل مكالمة في العينة مقابل إجراءات التشغيل الخاصة بفئتها، المستخرجة من قاعدة المعرفة المصرفية.',
      },
      {
        title: 'مشاعر العميل',
        body: 'وكيل مخصص يقرأ شعور العميل على امتداد المكالمة، لا في نهايتها فقط.',
      },
      {
        title: 'التحقق من التذاكر',
        body: 'يتأكد من أن التذكرة المسجلة تطابق ما حدث فعلًا في المكالمة.',
      },
      {
        title: 'متابعة مسار المعالجة لحظيًا',
        body: 'تابع كل مكالمة عبر جميع المراحل، واعرف ما هو في الانتظار أو قيد التشغيل أو ما فشل ولماذا.',
      },
      {
        title: 'قائمة مراجعة الدرجات المنخفضة',
        body: 'المكالمات الأقل من 50% تدخل قائمة مراجعة مع التسجيل الصوتي ونتائج التحليل والتذكرة.',
      },
      {
        title: 'تقارير للإدارة',
        body: 'تقارير أسبوعية لكل موظف وتقارير شهرية للمؤسسة مع الاتجاهات، بصيغة PDF.',
      },
    ],
    howEyebrow: 'كيف يعمل',
    howTitle: 'أربع خطوات مؤتمتة بالكامل',
    stepLabel: 'الخطوة',
    steps: [
      { title: 'اختيار العينة', body: 'تُختار عينة من المكالمات يوميًا من قاعدة بيانات النظام.' },
      { title: 'تجهيز المرجع', body: 'تُستخرج الإجراءات والمعرفة المصرفية المناسبة لفئة كل مكالمة.' },
      { title: 'التقييم', body: 'يحلل وكلاء الالتزام والمشاعر والتحقق من التذاكر المكالمة بالتوازي.' },
      {
        title: 'الدرجة والتقارير',
        body: 'يمنح محرك ثابت المكالمة درجتها، ويحدد الدرجات المنخفضة، ويغذي التقارير الدورية.',
      },
    ],
    ctaTitle: 'اطّلع على جودة مكالماتك بنظرة واحدة',
    ctaBody: 'سجّل الدخول إلى لوحة الإدارة لاستكشاف لوحة التحكم ومسار الوكلاء وقائمة مراجعة الجودة.',
    footer: 'رقيب (RAQEEB) — مراقبة جودة المكالمات بالذكاء الاصطناعي',
    skip: 'تخطَّ إلى المحتوى',
    home: 'الصفحة الرئيسية لرقيب',
  },
} as const;

const sampleBars = [
  { label: '90–100%', width: '72%', color: 'bg-[var(--success-solid)]' },
  { label: '80–89%', width: '58%', color: 'bg-[var(--info-solid)]' },
  { label: '70–79%', width: '30%', color: 'bg-[var(--text-400)]' },
  { label: '50–69%', width: '20%', color: 'bg-[var(--warning-solid)]' },
  { label: 'below', width: '14%', color: 'bg-[var(--danger-solid)]' },
];

function readInitialLang(): Lang {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

/** Static product preview for the hero. Clearly marked as sample data. */
const ProductPreview: React.FC<{ isDark: boolean; ready: boolean; t: (typeof copy)[Lang]['preview'] }> = ({
  isDark,
  ready,
  t,
}) => {
  const avg = useCountUp(78.7, ready);
  const card = isDark
    ? 'border-white/15 bg-white/[0.06] text-white backdrop-blur-sm'
    : 'border-[var(--border-subtle)] bg-white text-[var(--text-950)]';
  const tile = isDark ? 'bg-white/[0.08]' : 'bg-[var(--surface-muted)]';
  const muted = isDark ? 'text-white/75' : 'text-[var(--text-600)]';
  const track = isDark ? 'bg-white/10' : 'bg-[var(--surface-muted)]';

  return (
    <div
      className={`landing-enter w-full max-w-md rounded-2xl border p-5 shadow-2xl ${card}`}
      style={delay(350)}
      aria-label={t.aria}
      role="img"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold">{t.title}</span>
        <span className={`rounded-md border px-2 py-0.5 text-xs ${isDark ? 'border-white/20' : 'border-[var(--border-default)]'} ${muted}`}>
          {t.sample}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className={`rounded-xl p-3 ${tile}`}>
          <span className={`block text-xs ${muted}`}>{t.avg}</span>
          <span className="mt-1 block text-2xl font-bold tabular-nums" dir="ltr">
            {avg.toFixed(1)}%
          </span>
        </div>
        <div className={`rounded-xl p-3 ${tile}`}>
          <span className={`block text-xs ${muted}`}>{t.flagged}</span>
          <span className="mt-1 block text-2xl font-bold">{t.flaggedValue}</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {sampleBars.map((bar, i) => (
          <div key={bar.label} className="flex items-center gap-3 text-xs">
            <span className={`w-20 shrink-0 whitespace-nowrap ${muted}`}>
              {bar.label === 'below' ? t.below : <span dir="ltr">{bar.label}</span>}
            </span>
            <div className={`h-2 flex-1 rounded-full ${track}`}>
              <div
                className={`landing-bar h-2 rounded-full ${bar.color}`}
                style={{ width: bar.width, ...delay(650 + i * 90) }}
              />
            </div>
          </div>
        ))}
      </div>

      <div
        className={`mt-4 flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-xs ${
          isDark ? 'border-white/10 bg-white/[0.05]' : 'border-[var(--border-subtle)] bg-[var(--surface-page)]'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Headphones className={`h-4 w-4 shrink-0 ${muted}`} aria-hidden="true" />
          <span className="font-mono" dir="ltr">CALL-9048</span>
          <span className={`truncate ${muted}`}>{t.category}</span>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 font-semibold ${
            'bg-[var(--danger-bg)] text-[var(--danger-fg)]'
          }`}
          dir="ltr"
        >
          34%
        </span>
      </div>
    </div>
  );
};

export const LandingPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const t = copy[lang];
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  // Start the hero entrance once the splash screen (if any) is fading out.
  useEffect(() => onSplashDone(() => requestAnimationFrame(() => setReady(true))), []);

  // Reveal sections as they scroll into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'));
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      /* storage unavailable: keep the choice for this visit only */
    }
  }, [lang]);

  const primaryHref = isAuthenticated ? '/dashboard' : '/login';
  const primaryLabel = isAuthenticated ? t.ctaDashboard : t.ctaSignIn;
  const arrow = (
    <ArrowRight
      className={`h-4 w-4 transition-transform duration-200 ${
        isAr ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
      }`}
      aria-hidden="true"
    />
  );

  // Hero colors follow the theme: navy gradient in dark mode, soft light gradient in light mode.
  const heroText = isDark ? 'text-white' : 'text-[var(--text-950)]';
  const heroMuted = isDark ? 'text-white/80' : 'text-[var(--text-600)]';
  const navLink = isDark ? 'text-white/80 hover:text-white' : 'text-[var(--text-700)] hover:text-[var(--text-950)]';
  const ghostBtn = isDark
    ? 'border-white/15 bg-white/[0.03] text-[#f2f2f2] hover:border-[#7b8cff]/50 hover:bg-white/[0.06]'
    : 'border-[var(--border-default)] bg-white/70 text-[var(--text-900)] hover:bg-white';
  const solidBtn = isDark
    ? 'bg-[#4a5ee0] text-white hover:bg-[#5a6dea] hover:shadow-[0_0_24px_-6px_rgba(123,140,255,0.7)]'
    : 'bg-[#020c45] text-white hover:bg-[#0b1654]';

  return (
    <div
      ref={rootRef}
      lang={lang}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[var(--surface-page)] text-[var(--text-900)] ${ready ? 'landing-ready' : ''}`}
      style={isAr ? { fontFamily: "'Noto Sans Arabic', 'Inter', sans-serif" } : undefined}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#020c45]"
      >
        {t.skip}
      </a>

      <header className={`relative overflow-hidden ${heroText}`} style={{ background: isDark ? HERO_BG_DARK : HERO_BG_LIGHT }}>
        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8" aria-label="Primary">
          <Link to="/" aria-label={t.home} className="shrink-0">
            <Logo className="h-12 w-auto sm:h-14" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-5">
            <a href="#features" className={`hidden text-sm font-medium md:inline ${navLink}`}>
              {t.navFeatures}
            </a>
            <a href="#how-it-works" className={`hidden text-sm font-medium md:inline ${navLink}`}>
              {t.navHow}
            </a>
            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className={`inline-flex h-11 items-center gap-1.5 rounded-xl border px-3 text-sm font-semibold transition duration-200 ease-out hover:scale-105 hover:shadow-xl active:scale-95 motion-reduce:hover:scale-100 ${ghostBtn}`}
              aria-label={t.switchLangLabel}
              lang={isAr ? 'en' : 'ar'}
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              {t.switchLang}
            </button>
            <button
              onClick={toggleTheme}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition duration-200 ease-out hover:scale-105 hover:shadow-xl active:scale-95 motion-reduce:hover:scale-100 ${ghostBtn}`}
              aria-label={isDark ? t.themeToLight : t.themeToDark}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              to={primaryHref}
              className={`hidden h-11 items-center rounded-xl px-4 text-sm font-semibold transition-colors sm:inline-flex ${solidBtn}`}
            >
              {isAuthenticated ? t.dashboard : t.signIn}
            </Link>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-16">
          <div>
            <span
              style={delay(0)}
              className={`landing-enter inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                isDark ? 'border-white/20 bg-white/10' : 'border-[var(--border-default)] bg-white/70 text-[var(--text-700)]'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-[#b5b592]' : 'bg-[#81815D]'}`} aria-hidden="true" />
              {t.badge}
            </span>
            <h1
              style={delay(90)}
              className={`landing-enter mt-5 text-4xl font-bold tracking-tight sm:text-5xl ${isAr ? 'leading-snug' : 'leading-tight'}`}
            >
              {t.title}
            </h1>
            <p style={delay(180)} className={`landing-enter mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${heroMuted}`}>
              {t.subtitle}
            </p>
            <div style={delay(270)} className="landing-enter mt-8 flex flex-wrap gap-3">
              <Link
                to={primaryHref}
                className={`group inline-flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition duration-200 ease-out hover:scale-105 hover:shadow-xl active:scale-95 motion-reduce:hover:scale-100 ${solidBtn}`}
              >
                {primaryLabel}
                {arrow}
              </Link>
              <a
                href="#how-it-works"
                className={`inline-flex h-12 items-center rounded-xl border px-5 text-sm font-semibold transition duration-200 ease-out hover:scale-105 hover:shadow-xl active:scale-95 motion-reduce:hover:scale-100 ${ghostBtn}`}
              >
                {t.ctaHow}
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Tilt max={8} scale={1.04} className="w-full max-w-md rounded-2xl">
              <ProductPreview isDark={isDark} ready={ready} t={t.preview} />
            </Tilt>
          </div>
        </div>
      </header>

      <main id="main">
        <section aria-label={t.highlightsLabel} className="border-y border-[var(--border-subtle)] bg-[var(--surface-card)]">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-5 py-6 sm:px-8 lg:grid-cols-4">
            {t.highlights.map((h, i) => (
              <div key={i} data-reveal style={delay(i * 80)}>
                <Tilt max={14} scale={1.08} className="rounded-2xl p-4 hover:bg-[var(--surface-page)]">
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="tilt-pop text-2xl font-bold text-[var(--text-950)] sm:text-3xl">
                    {/* Isolate so "100%" and "< 50%" keep their order in Arabic */}
                    <bdi dir="ltr">{h.value}</bdi>
                  </dd>
                  <dd className="tilt-pop-sm mt-1 text-sm text-[var(--text-600)]">{h.label}</dd>
                </Tilt>
              </div>
            ))}
          </dl>
        </section>

        <section id="features" aria-labelledby="features-title" className="scroll-mt-6">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="max-w-2xl" data-reveal>
              <p className={`text-sm font-semibold text-[var(--accent-600)] ${isAr ? '' : 'uppercase tracking-wider'}`}>
                {t.featuresEyebrow}
              </p>
              <h2 id="features-title" className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-950)]">
                {t.featuresTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-600)]">{t.featuresIntro}</p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.features.map(({ title, body }, i) => {
                const Icon = featureIcons[i];
                return (
                  <div key={i} data-reveal style={delay((i % 3) * 90)}>
                  <Tilt
                    as="article"
                    className="landing-card h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6"
                  >
                    <div className="tilt-pop flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-50)] text-[var(--primary-500)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="tilt-pop-sm mt-4 text-base font-semibold text-[var(--text-950)]">{title}</h3>
                    <p className="tilt-pop-sm mt-2 text-sm leading-relaxed text-[var(--text-600)]">{body}</p>
                  </Tilt>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          aria-labelledby="how-title"
          className="scroll-mt-6 border-y border-[var(--border-subtle)] bg-[var(--surface-card)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="max-w-2xl" data-reveal>
              <p className={`text-sm font-semibold text-[var(--accent-600)] ${isAr ? '' : 'uppercase tracking-wider'}`}>
                {t.howEyebrow}
              </p>
              <h2 id="how-title" className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-950)]">
                {t.howTitle}
              </h2>
            </div>

            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.map(({ title, body }, i) => {
                const Icon = stepIcons[i];
                return (
                  <li key={i} data-reveal style={delay(i * 110)}>
                    <Tilt className="h-full rounded-2xl border border-transparent p-5 hover:border-[var(--border-subtle)] hover:bg-[var(--surface-page)]">
                    <div className="tilt-pop flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-500)] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-500)]">
                        {t.stepLabel} {i + 1}
                      </span>
                    </div>
                    <h3 className="tilt-pop-sm mt-4 text-lg font-semibold text-[var(--text-950)]">{title}</h3>
                    <p className="tilt-pop-sm mt-2 text-sm leading-relaxed text-[var(--text-600)]">{body}</p>
                    </Tilt>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section aria-labelledby="cta-title" className="px-5 py-20 sm:px-8">
          <div data-reveal className="mx-auto max-w-6xl">
          <Tilt
            max={4}
            scale={1.02}
            className={`rounded-3xl border px-6 py-14 text-center sm:px-12 ${
              isDark ? 'border-transparent text-white' : 'border-[var(--border-subtle)] text-[var(--text-950)]'
            }`}
            style={{ background: isDark ? HERO_BG_DARK : HERO_BG_LIGHT }}
          >
            <h2 id="cta-title" className="tilt-pop-sm text-3xl font-bold tracking-tight">
              {t.ctaTitle}
            </h2>
            <p className={`tilt-pop-sm mx-auto mt-4 max-w-xl text-base leading-relaxed ${heroMuted}`}>{t.ctaBody}</p>
            <Link
              to={primaryHref}
              className={`tilt-pop group mt-8 inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-semibold transition duration-200 ease-out hover:scale-105 hover:shadow-xl active:scale-95 motion-reduce:hover:scale-100 ${solidBtn}`}
            >
              {primaryLabel}
              {arrow}
            </Link>
          </Tilt>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-[var(--text-600)] sm:flex-row sm:px-8">
          <Logo className="h-10 w-auto" />
          <span>{t.footer}</span>
        </div>
      </footer>
    </div>
  );
};
