import "./AdminRegister.css";

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
} from "react-icons/fa";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

async function postRegistration(path, body) {
  const response = await fetch(`${API_URL}/admin-registration/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Request failed.");
  }

  return result;
}

export default function AdminRegister() {
  const [step, setStep] = useState("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [requestId, setRequestId] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleRegister(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 12) {
      setError("Use a password with at least 12 characters.");
      return;
    }

    setBusy(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      const result = await postRegistration("send-code", {
        email: normalizedEmail,
      });

      setEmail(normalizedEmail);
      setRequestId(result.requestId);
      setOtp("");
      setStep("verify");
      setMessage("Enter the verification code sent to your email.");
    } catch (err) {
      setError(err.message || "Unable to send the code.");
    } finally {
      setBusy(false);
    }
  }

  async function handleVerify(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Enter the six-digit code from your email.");
      return;
    }

    setBusy(true);

    try {
      await postRegistration("verify", {
        email,
        requestId,
        code: otp.trim(),
        password,
      });

      setPassword("");
      setConfirmPassword("");
      setOtp("");
      setRequestId("");
      setStep("complete");
    } catch (err) {
      setError(err.message || "Unable to verify the code.");
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    setError("");
    setMessage("");
    setBusy(true);

    try {
      const result = await postRegistration("send-code", {
        email,
      });

      setRequestId(result.requestId);
      setOtp("");
      setMessage("A new verification code has been sent.");
    } catch (err) {
      setError(err.message || "Unable to resend the code.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="cms-register-page">
      <div className="cms-register-shell">
        <aside className="cms-register-intro">
          <Link to="/" className="cms-register-brand">
            <span className="cms-register-brand-mark">A</span>
            <span>AGAPE TOURS &amp; TRAVELS</span>
          </Link>

          <div className="cms-register-intro-copy">
            <span className="cms-register-eyebrow">
              CONTENT MANAGEMENT SYSTEM
            </span>

            <h1>
              Start managing
              <br />
              your journeys.
            </h1>

            <p>
              Create an account and verify your email to
              request CMS access.
            </p>
          </div>

          <span className="cms-register-intro-footer">
            Discover the Pearl of Africa
          </span>
        </aside>

        <section className="cms-register-panel">
          <div className="cms-register-card">
            <span className="cms-register-icon" aria-hidden="true">
              <FaUserPlus />
            </span>

            <p className="cms-register-kicker">
              {step === "verify"
                ? "VERIFY EMAIL"
                : step === "complete"
                  ? "REQUEST RECEIVED"
                  : "REQUEST ACCESS"}
            </p>

            {step === "register" && (
              <>
                <h2>Create your account</h2>
                <p className="cms-register-description">
                  You’ll receive a code by email. A project owner
                  must approve CMS access after verification.
                </p>

                <form onSubmit={handleRegister}>
                  <label htmlFor="register-email">
                    Email address
                  </label>
                  <input
                    id="register-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    required
                  />

                  <label htmlFor="register-password">
                    Password
                  </label>
                  <div className="cms-register-password">
                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 12 characters"
                      minLength={12}
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      required
                    />

                    <button
                      type="button"
                      className="cms-register-visibility"
                      onClick={() =>
                        setShowPassword((current) => !current)
                      }
                      aria-label={
                        showPassword
                          ? "Hide passwords"
                          : "Show passwords"
                      }
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  <label htmlFor="register-confirm-password">
                    Confirm password
                  </label>
                  <input
                    id="register-confirm-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter your password again"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    required
                  />

                  {error && (
                    <p className="cms-register-error" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="cms-register-submit"
                    disabled={busy}
                  >
                    <span>
                      {busy ? "Sending code..." : "Send code"}
                    </span>
                    {!busy && <FaArrowRight />}
                  </button>
                </form>
              </>
            )}

            {step === "verify" && (
              <>
                <h2>Check your email</h2>
                <p className="cms-register-description">
                  Enter the six-digit code sent to{" "}
                  <strong>{email}</strong>.
                </p>

                <form onSubmit={handleVerify}>
                  <label htmlFor="register-otp">
                    Verification code
                  </label>
                  <input
                    id="register-otp"
                    className="cms-register-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="000000"
                    value={otp}
                    onChange={(event) =>
                      setOtp(
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6)
                      )
                    }
                    required
                  />

                  {error && (
                    <p className="cms-register-error" role="alert">
                      {error}
                    </p>
                  )}

                  {message && (
                    <p className="cms-register-success" role="status">
                      {message}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="cms-register-submit"
                    disabled={busy}
                  >
                    {busy ? "Verifying..." : "Verify email"}
                  </button>
                </form>

                <button
                  type="button"
                  className="cms-register-resend"
                  onClick={handleResend}
                  disabled={busy}
                >
                  Send a new code
                </button>
              </>
            )}

            {step === "complete" && (
              <>
                <h2>Email verified</h2>
                <p className="cms-register-description">
                  Your account is registered. A project owner
                  must approve it before you can use the CMS.
                </p>
                <Link
                  to="/admin/login"
                  className="cms-register-submit cms-register-finish"
                >
                  Go to login <FaArrowRight />
                </Link>
              </>
            )}

            {step !== "complete" && (
              <p className="cms-register-login">
                Already registered?{" "}
                <Link to="/admin/login">Sign in</Link>
              </p>
            )}

            <Link to="/" className="cms-register-back">
              ← Back to website
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}