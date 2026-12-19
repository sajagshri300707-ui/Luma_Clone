import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, LogIn, Mail } from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import { AVATAR_PALETTES, LumaFaceAvatar } from "../components/LumaIcons";
import { SubpageNav } from "../components/SubpageNav";

export function SignInPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nextPath = searchParams.get("next") || "/home";

  const {
    authConfig,
    sendLoginCode,
    verifyLoginCode,
    verifyGoogleIdToken,
    signIn,
  } = useLumaStore();

  const [step, setStep] = useState("entry"); // "entry" | "verify" | "setup"
  const [email, setEmail] = useState("");
  const [challengeToken, setChallengeToken] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [submitting, setSubmitting] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  // First-time profile setup (email is already verified by server!)
  const [verifiedEmail, setVerifiedEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [palette, setPalette] = useState("classic");

  const googleBtnRef = useRef(null);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = window.setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [resendCooldown]);

  // Real Google Identity Services OAuth button when GOOGLE_CLIENT_ID is configured
  useEffect(() => {
    const clientId = authConfig?.googleClientId;
    if (step !== "entry" || !clientId || !googleBtnRef.current) return;

    const renderGoogle = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          setErrorMsg("");
          const res = await verifyGoogleIdToken(response.credential);
          if (res?.ok) {
            navigate(nextPath);
          } else {
            setErrorMsg(res?.error || "Google sign-in failed.");
          }
        },
      });
      googleBtnRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "filled_black",
        size: "large",
        shape: "pill",
        width: 332,
      });
    };

    if (window.google?.accounts?.id) {
      renderGoogle();
      return;
    }

    const scriptId = "google-gsi-client";
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", renderGoogle);
    return () => script.removeEventListener("load", renderGoogle);
  }, [authConfig?.googleClientId, navigate, nextPath, step, verifyGoogleIdToken]);

  const cleanedEmail = email.trim().toLowerCase();

  const requestCode = async (targetEmail) => {
    setSubmitting(true);
    setErrorMsg("");
    setStatusMsg("");
    const res = await sendLoginCode(targetEmail);
    setSubmitting(false);

    if (!res?.ok) {
      setErrorMsg(res?.error || "Unable to send verification code. Please try again.");
      return false;
    }
    setChallengeToken(res.challengeToken);
    setResendCooldown(45);
    setStatusMsg(`We sent a 6-digit code to ${targetEmail}.`);
    return true;
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!cleanedEmail || !cleanedEmail.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    const sent = await requestCode(cleanedEmail);
    if (sent) {
      setCode(["", "", "", "", "", ""]);
      setStep("verify");
    }
  };

  const handleCodeChange = (idx, val) => {
    const clean = val.replace(/\D/g, "").slice(-1);
    setCode((prev) => {
      const next = [...prev];
      next[idx] = clean;
      return next;
    });
    if (clean && idx < 5) {
      const nextInput = document.getElementById(`otp-box-${idx + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleCodePaste = (e) => {
    const pasted = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      e.preventDefault();
      setCode(pasted.split(""));
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    const joined = code.join("");
    if (joined.length !== 6) {
      setErrorMsg("Enter all 6 digits from your email inbox.");
      return;
    }
    setSubmitting(true);
    const res = await verifyLoginCode(cleanedEmail, joined, challengeToken);
    setSubmitting(false);

    if (!res?.ok) {
      setErrorMsg(res?.error || "Incorrect or expired code.");
      return;
    }

    if (res.existingUser) {
      navigate(nextPath);
      return;
    }

    setVerifiedEmail(res.user.email);
    const fallbackName = res.user.email
      .split("@")[0]
      .replace(/\d+$/, "")
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
    setFullName(fallbackName);
    setStep("setup");
  };

  const handleCompleteSetup = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setErrorMsg("Please enter your name so hosts recognise your registration.");
      return;
    }
    signIn(verifiedEmail, {
      name: trimmedName,
      phone: phone.trim(),
      avatarPalette: palette,
      provider: "email",
      verified: true,
    });
    fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "update-session-name", name: trimmedName }),
    }).catch(() => {});
    navigate(nextPath);
  };

  return (
    <div className="auth-page">
      <SubpageNav activeRoute="signin" transparent />

      <main className="auth-center">
        <div className="auth-card" style={{ maxWidth: 380 }}>
          {step === "entry" && (
            <>
              <div className="auth-icon-circle">
                <LogIn size={20} />
              </div>

              <h1 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 4px" }}>
                Welcome to Luma
              </h1>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--tertiary-color-alpha)",
                  margin: "0 0 1.25rem",
                }}
              >
                Please sign in or sign up below.
              </p>

              <form
                onSubmit={handleSendOtp}
                className="flex-column"
                style={{ gap: "0.75rem" }}
              >
                <div className="flex-center spread" style={{ fontSize: 13 }}>
                  <label htmlFor="signin-input" style={{ fontWeight: 500 }}>
                    Email
                  </label>
                  <span
                    className="flex-center"
                    style={{
                      gap: 4,
                      fontSize: 12,
                      color: "var(--tertiary-color-alpha)",
                    }}
                  >
                    <Mail size={12} /> Verified Sign-In Code
                  </span>
                </div>

                <input
                  id="signin-input"
                  type="email"
                  className="auth-input"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                  required
                />

                {errorMsg && (
                  <div style={{ fontSize: 12.5, color: "#ff7f7f" }}>{errorMsg}</div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="lux-button medium primary solid"
                  style={{ width: "100%", borderRadius: 10 }}
                >
                  {submitting ? "Sending Code..." : "Continue with Email"}
                </button>
              </form>

              {authConfig?.googleClientId && (
                <>
                  <div
                    style={{
                      height: 1,
                      background: "var(--divider-color)",
                      margin: "1rem 0",
                    }}
                  />
                  <div
                    ref={googleBtnRef}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      minHeight: 40,
                    }}
                  />
                </>
              )}
            </>
          )}

          {step === "verify" && (
            <>
              <button
                type="button"
                onClick={() => {
                  setStep("entry");
                  setErrorMsg("");
                }}
                className="flex-center"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--tertiary-color-alpha)",
                  cursor: "pointer",
                  padding: 0,
                  marginBottom: 14,
                  gap: 6,
                  fontSize: 13,
                }}
              >
                <ArrowLeft size={14} /> Back
              </button>

              <h1 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 6px" }}>
                Enter Code
              </h1>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--tertiary-color-alpha)",
                  margin: "0 0 1.25rem",
                  lineHeight: 1.45,
                }}
              >
                {statusMsg || (
                  <>
                    Please enter the 6-digit verification code sent to{" "}
                    <strong style={{ color: "#fff", fontWeight: 500 }}>
                      {cleanedEmail}
                    </strong>
                    .
                  </>
                )}
              </p>

              <form
                onSubmit={handleVerifySubmit}
                className="flex-column"
                style={{ gap: "0.875rem" }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
                    gap: 8,
                  }}
                >
                  {code.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-box-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleCodeChange(i, e.target.value)}
                      onPaste={handleCodePaste}
                      className="auth-input"
                      style={{
                        textAlign: "center",
                        fontSize: 18,
                        fontWeight: 600,
                        padding: 0,
                      }}
                    />
                  ))}
                </div>

                <div className="flex-center spread" style={{ fontSize: 12.5 }}>
                  <span style={{ color: "rgba(255,255,255,0.48)" }}>
                    Check your inbox (and spam folder)
                  </span>
                  <button
                    type="button"
                    disabled={resendCooldown > 0 || submitting}
                    onClick={() => requestCode(cleanedEmail)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color:
                        resendCooldown > 0
                          ? "rgba(255,255,255,0.35)"
                          : "#f5a58d",
                      fontSize: 12.5,
                      cursor: resendCooldown > 0 ? "default" : "pointer",
                      padding: 0,
                    }}
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
                  </button>
                </div>

                {errorMsg && (
                  <div style={{ fontSize: 12.5, color: "#ff7f7f" }}>{errorMsg}</div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="lux-button medium primary solid"
                  style={{ width: "100%", borderRadius: 10 }}
                >
                  {submitting ? "Verifying..." : "Continue"}
                </button>
              </form>
            </>
          )}

          {step === "setup" && (
            <>
              <div className="flex-center" style={{ gap: 14, marginBottom: 14 }}>
                <LumaFaceAvatar size={48} palette={palette} />
                <div style={{ minWidth: 0 }}>
                  <h1 style={{ fontSize: 19, fontWeight: 600, margin: 0 }}>
                    Complete Your Profile
                  </h1>
                  <div
                    className="flex-center"
                    style={{
                      gap: 5,
                      fontSize: 13,
                      color: "#7ee296",
                      marginTop: 2,
                    }}
                  >
                    <CheckCircle2 size={13} />
                    <span
                      style={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {verifiedEmail}
                    </span>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleCompleteSetup}
                className="flex-column"
                style={{ gap: "0.875rem" }}
              >
                <div>
                  <label className="luma-field-label" htmlFor="setup-name">
                    Full Name
                  </label>
                  <input
                    id="setup-name"
                    type="text"
                    className="auth-input"
                    placeholder="Your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoFocus
                  />
                </div>

                <div>
                  <label className="luma-field-label" htmlFor="setup-phone">
                    Phone Number (for SMS event reminders)
                  </label>
                  <input
                    id="setup-phone"
                    type="tel"
                    className="auth-input"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div>
                  <div className="luma-field-label">Account Face Style</div>
                  <div className="flex-center" style={{ gap: 10 }}>
                    {Object.keys(AVATAR_PALETTES).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPalette(key)}
                        aria-label={AVATAR_PALETTES[key].label}
                        style={{
                          padding: 2,
                          borderRadius: "50%",
                          background: "transparent",
                          border:
                            palette === key
                              ? "2px solid #ffffff"
                              : "2px solid transparent",
                          cursor: "pointer",
                        }}
                      >
                        <LumaFaceAvatar size={30} palette={key} />
                      </button>
                    ))}
                  </div>
                </div>

                {errorMsg && (
                  <div style={{ fontSize: 12.5, color: "#ff7f7f" }}>{errorMsg}</div>
                )}

                <button
                  type="submit"
                  className="lux-button medium primary solid"
                  style={{ width: "100%", borderRadius: 10 }}
                >
                  Continue to Luma
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
