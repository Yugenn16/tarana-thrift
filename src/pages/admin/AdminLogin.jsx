import { useState } from "react";
import { Navigate, Link, useLocation, useNavigate } from "react-router-dom";
import { Loader2, Shirt } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useSettings } from "../../context/SettingsContext";
import { usePageMeta } from "../../hooks/usePageMeta";
import ErrorMessage from "../../components/ErrorMessage";
import { DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD } from "../../services/demoService";

export default function AdminLogin() {
  const { user, loading, signIn, isDemo } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  usePageMeta({ title: "Admin Login | Tara na Thrift" });

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-stone-400" aria-hidden="true" />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const from = location.state?.from?.pathname || "/admin/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err.message === "This account is not authorized to access the admin area."
          ? err.message
          : "Invalid email or password. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Shirt className="mx-auto h-8 w-8 text-brand" aria-hidden="true" />
          <h1 className="mt-3 font-display text-xl font-semibold tracking-wide text-cream">
            {settings.name.toUpperCase()}
          </h1>
          <p className="mt-1 text-xs font-bold tracking-[0.3em] text-stone-400">ADMIN LOGIN</p>
        </div>

        <form onSubmit={handleSubmit} className="card mt-8 space-y-4 p-6" noValidate>
          <div>
            <label htmlFor="admin-email" className="label">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@email.com"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="label">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <ErrorMessage message={error} />

          <button type="submit" className="btn-primary btn-block" disabled={submitting}>
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {submitting ? "SIGNING IN..." : "LOGIN"}
          </button>
        </form>

        {isDemo && (
          <p className="mt-4 rounded-lg bg-stone-800/60 px-4 py-3 text-center text-xs text-stone-300">
            Demo mode — Firebase not configured.
            <br />
            Login with <span className="font-semibold text-cream">{DEMO_ADMIN_EMAIL}</span> /{" "}
            <span className="font-semibold text-cream">{DEMO_ADMIN_PASSWORD}</span>
          </p>
        )}

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-xs font-semibold tracking-wider text-stone-400 underline-offset-4 hover:text-cream hover:underline"
          >
            ← BACK TO WEBSITE
          </Link>
        </div>
      </div>
    </div>
  );
}