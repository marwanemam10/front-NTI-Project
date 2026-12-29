import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle2,
  Cpu,
  BarChart3,
  Headphones,
} from 'lucide-react';
import { DEMO_ADMIN_CREDENTIALS, useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const LoginPage: React.FC = () => {
  const { isAuthenticated, login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const validate = () => {
    const errs: { email?: string; password?: string } = {};
    if (!email.trim()) {
      errs.email = 'Administrator email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errs.password = 'Password is required.';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const result = login(email, password, rememberMe);
      setIsSubmitting(false);
      if (result.success) {
        addToast({
          title: 'Welcome back, Sarah',
          description: 'Signed in as Call Quality Administrator.',
          type: 'success',
        });
        navigate('/dashboard');
      } else {
        setError(result.error ?? 'Authentication failed.');
      }
    }, 300);
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setFieldErrors({});
    setError(null);
  };

  return (
    <div className="flex min-h-screen bg-[var(--surface-page)]">
      {/* Left Branding Panel */}
      <div
        className="relative hidden lg:flex lg:w-[48%] flex-col justify-between overflow-hidden p-12 text-white"
        style={{
          background:
            'linear-gradient(145deg, #020c45 0%, #0b1654 55%, #340A0E 100%)',
        }}
      >
        {/* Subtle geometric decoration */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #81815D 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #340A0E 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex items-center gap-4">
          <img
            src="/raqeeb-logo.svg"
            alt="RAQEEB Logo"
            className="h-24 w-auto rounded-2xl bg-white px-4 py-2 object-contain shadow-lg border border-[#81815D]/40"
          />
          <div>
            <span className="block text-xl font-bold tracking-tight">RAQEEB (رقيب)</span>
            <span className="block text-xs text-white/75">
              Enterprise Call Quality Monitoring
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            AI-Powered Quality Assurance Platform
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
            Monitor every sampled call with deterministic precision.
          </h2>

          <p className="text-sm leading-relaxed text-white/80">
            Centralized administrator console for tracking multi-agent call evaluation pipelines,
            auditing employee SOP compliance, reviewing call recordings, and triaging low-score
            quality control cases.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
              <Cpu className="h-4 w-4 text-white/90" />
              <p className="mt-2 text-xs font-semibold">3-Agent Pipeline</p>
              <p className="mt-0.5 text-[11px] text-white/70">
                Compliance, Sentiment & Ticket Validation
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
              <BarChart3 className="h-4 w-4 text-white/90" />
              <p className="mt-2 text-xs font-semibold">Executive Reports</p>
              <p className="mt-0.5 text-[11px] text-white/70">
                Weekly Employee & Monthly QC PDFs
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
              <Headphones className="h-4 w-4 text-white/90" />
              <p className="mt-2 text-xs font-semibold">QC Call Review</p>
              <p className="mt-0.5 text-[11px] text-white/70">
                Instant triage for calls below 50%
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-white/70">
          <span>Single-Role Admin Access (ADMIN)</span>
          <span>Frontend Demo v1.0</span>
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex flex-1 flex-col items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <img
              src="/raqeeb-logo.svg"
              alt="RAQEEB Logo"
              className="h-16 w-auto rounded-xl bg-white px-3 py-1.5 object-contain border border-[var(--border-default)] shadow-xs"
            />
            <div>
              <span className="block text-lg font-bold text-[var(--text-950)]">RAQEEB (رقيب)</span>
              <span className="block text-xs text-[var(--text-500)]">
                Call Quality Monitoring Platform
              </span>
            </div>
          </div>

          <div
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-7 sm:p-8"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <div className="mb-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <img
                  src="/raqeeb-logo.svg"
                  alt="RAQEEB Logo"
                  className="h-20 w-auto rounded-xl bg-white px-3 py-1.5 object-contain border border-[var(--border-subtle)] shadow-xs"
                />
                <span className="inline-block rounded-md bg-[var(--primary-50)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--primary-700)] border border-[var(--accent-300)]/40">
                  Administrator Portal
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-950)]">
                Sign in to Dashboard
              </h1>
              <p className="mt-1 text-sm text-[var(--text-600)]">
                Enter your administrator credentials to access the monitoring console.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-800)]"
                >
                  Administrator Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-400)]" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((f) => ({ ...f, email: undefined }));
                    }}
                    placeholder="admin@raqeeb.ai"
                    className={`w-full rounded-xl border bg-[var(--surface-page)] py-2.5 pl-10 pr-3 text-sm text-[var(--text-950)] placeholder:text-[var(--text-400)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-500)]/30 ${
                      fieldErrors.email
                        ? 'border-rose-500'
                        : 'border-[var(--border-default)] focus:border-[var(--primary-500)]'
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-800)]"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-400)]" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password)
                        setFieldErrors((f) => ({ ...f, password: undefined }));
                    }}
                    placeholder="Enter administrator password"
                    className={`w-full rounded-xl border bg-[var(--surface-page)] py-2.5 pl-10 pr-10 text-sm text-[var(--text-950)] placeholder:text-[var(--text-400)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-500)]/30 ${
                      fieldErrors.password
                        ? 'border-rose-500'
                        : 'border-[var(--border-default)] focus:border-[var(--primary-500)]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-500)] hover:text-[var(--text-800)]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.password}</p>
                )}
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--text-700)]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-[var(--border-default)] accent-[var(--primary-500)]"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="text-xs font-medium text-[var(--primary-600)] hover:text-[var(--primary-700)] hover:underline"
                >
                  Use Demo Credentials
                </button>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-500)] py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--primary-600)] disabled:opacity-60"
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            {/* Demo credential box */}
            <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-page)] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-800)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--primary-500)]" />
                Demo Administrator Access
              </div>
              <div className="mt-1.5 grid grid-cols-1 gap-1 text-xs text-[var(--text-600)]">
                <div>
                  Email:{' '}
                  <code className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-900)]">
                    {DEMO_ADMIN_CREDENTIALS.email}
                  </code>
                </div>
                <div>
                  Password:{' '}
                  <code className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-900)]">
                    {DEMO_ADMIN_CREDENTIALS.password}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
