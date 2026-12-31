import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { DEMO_ADMIN_CREDENTIALS, useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Logo } from '../../components/common/Logo';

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
      <aside className="hidden w-[42%] flex-col justify-between bg-[#340A0E] p-10 text-[#f2f2f2] lg:flex">
        <Logo variant="light" className="h-20 w-auto self-start" />
        <p className="max-w-md font-mono text-3xl font-bold leading-snug tracking-tight">
          Below 50%, <span className="text-[#b9b98f]">a person listens.</span>
        </p>
        <p className="text-sm text-[#f2f2f2]/80">Call quality monitoring for banks</p>
      </aside>

      <div className="flex flex-1 flex-col items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-600)] hover:text-[var(--text-900)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>

          <div
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-7 sm:p-8"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <div className="mb-6">
              <div className="mb-5 lg:hidden">
                <Logo className="h-16 w-auto lg:hidden" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-950)]">
                Sign in
              </h1>
              <p className="mt-1 text-sm text-[var(--text-600)]">
                Enter your administrator credentials to access the monitoring console.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-xs text-[var(--danger-fg)]"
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
                        ? 'border-[var(--danger-border)]'
                        : 'border-[var(--border-default)] focus:border-[var(--primary-500)]'
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-[var(--danger-fg)]">{fieldErrors.email}</p>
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
                        ? 'border-[var(--danger-border)]'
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
                  <p className="mt-1 text-xs text-[var(--danger-fg)]">{fieldErrors.password}</p>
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
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-500)] py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--primary-hover)] disabled:opacity-60"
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
