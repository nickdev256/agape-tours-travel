import "./AdminLogin.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaEye, FaEyeSlash, FaLock } from "react-icons/fa";

import { supabase } from "../../lib/supabase";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError) throw signInError;

      if (!data.session?.access_token) {
        throw new Error("Unable to start a login session.");
      }

      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${data.session.access_token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        await supabase.auth.signOut();
        throw new Error(result.message || "CMS access denied.");
      }

      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="cms-login-page">
      <div className="cms-login-shell">
        <aside className="cms-login-intro">
          <Link to="/" className="cms-login-brand">
            <span className="cms-brand-mark">A</span>
            <span>AGAPE TOURS &amp; TRAVELS</span>
          </Link>

          <div className="cms-intro-copy">
            <span className="cms-eyebrow">CONTENT MANAGEMENT SYSTEM</span>

            <h1>
              Your journeys,
              <br />
              beautifully managed.
            </h1>

            <p>
              Manage the travel experiences and stories visitors see
              across your website.
            </p>
          </div>

          <span className="cms-intro-footer">
            Discover the Pearl of Africa
          </span>
        </aside>

        <section className="cms-login-panel">
          <div className="cms-login-card">
            <span className="cms-card-icon" aria-hidden="true">
              <FaLock />
            </span>

            <p className="cms-form-kicker">WELCOME BACK</p>
            <h2>Sign in to your CMS</h2>

            <p className="cms-form-description">
              Enter your approved admin account details.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="admin-email">Email address</label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <label htmlFor="admin-password">Password</label>

              <div className="cms-password-field">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                <button
                  type="button"
                  className="cms-password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {error && (
                <p className="cms-login-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="cms-login-submit"
                disabled={busy}
              >
                <span>
                  {busy ? "Signing in..." : "Sign in"}
                </span>
                {!busy && <FaArrowRight />}
              </button>
            </form>

            <p className="cms-register-link">
              Need an account?{" "}
              <Link to="/admin/register">Register here</Link>
            </p>

            <Link to="/" className="cms-back-link">
              ← Back to website
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}