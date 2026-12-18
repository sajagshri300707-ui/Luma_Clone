import React, { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, KeyRound, LogIn, Mail, Smartphone } from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import { AVATAR_PALETTES, LumaFaceAvatar } from "../components/LumaIcons";
import { SubpageNav } from "../components/SubpageNav";

export function SignInPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nextPath = searchParams.get("next") || "/home";

  const { accounts, signIn } = useLumaStore();

  const [step, setStep] = useState("entry"); // "entry" | "verify" | "setup" | "google"
  const [useMobile, setUseMobile] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [errorMsg, setErrorMsg] = useState("");

  // New user / Google setup state
  const [fullName, setFullName] = useState("");
  const [googleEmail, setGoogleEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [palette, setPalette] = useState("classic");

  const savedAccounts = useMemo(() => Object.values(accounts || {}), [accounts]);

  const cleanedIdentifier = identifier.trim();

  const handleContinueEntry = (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!cleanedIdentifier) {
      setErrorMsg(
        useMobile ? "Please enter your mobile number." : "Please enter your email address."
      );
      return;
    }
    if (!useMobile && !cleanedIdentifier.includes("@")) {
      setErrorMsg("Enter a valid email address.");
      return;
    }
    setCode(["", "", "", "", "", ""]);
    setStep("verify");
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

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const joined = code.join("");
    if (joined.length < 4) {
      setErrorMsg("Enter the 6-digit verification code (or click Auto-fill).");
      return;
    }
    const existing = accounts?.[cleanedIdentifier.toLowerCase()];
    if (existing) {
      signIn(cleanedIdentifier);
      navigate(nextPath);
      return;
    }
    // Prefill friendly default display name from email
    if (!fullName && cleanedIdentifier.includes("@")) {
      const raw = cleanedIdentifier
        .split("@")[0]
        .replace(/\d+$/, "")
        .replace(/[._-]+/g, " ")
        .trim();
      if (raw) setFullName(raw);
    }
    if (useMobile) setPhone(cleanedIdentifier);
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
    signIn(cleanedIdentifier, {
      name: trimmedName,
      phone: phone.trim(),
      avatarPalette: palette,
      provider: useMobile ? "phone" : "email",
    });
    navigate(nextPath);
  };

  const handleGoogleSignIn = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const gEmail = googleEmail.trim();
    const gName = fullName.trim();
    if (!gEmail || !gEmail.includes("@")) {
      setErrorMsg("Enter your Google email address.");
      return;
    }
    signIn(gEmail, {
      name:
        gName ||
        gEmail
          .split("@")[0]
          .replace(/[._-]+/g, " ")
          .trim(),
      avatarPalette: palette,
      provider: "google",
    });
    navigate(nextPath);
  };

  const handlePasskey = () => {
    if (savedAccounts.length > 0) {
      const acc = savedAccounts[0];
      signIn(acc.email, { hasPasskey: true, provider: "passkey" });
      navigate(nextPath);
      return;
    }
    setStep("google");
    setErrorMsg("");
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
                onSubmit={handleContinueEntry}
                className="flex-column"
                style={{ gap: "0.75rem" }}
              >
                <div className="flex-center spread" style={{ fontSize: 13 }}>
                  <label htmlFor="signin-input" style={{ fontWeight: 500 }}>
                    {useMobile ? "Mobile Number" : "Email"}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setUseMobile((v) => !v);
                      setIdentifier("");
                      setErrorMsg("");
                    }}
                    className="flex-center"
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "var(--tertiary-color-alpha)",
                      cursor: "pointer",
                      gap: 4,
                      fontSize: 13,
                    }}
                  >
                    {useMobile ? <Mail size={13} /> : <Smartphone size={13} />}
                    <span>{useMobile ? "Use Email" : "Use Mobile Number"}</span>
                  </button>
                </div>

                <input
                  id="signin-input"
                  type={useMobile ? "tel" : "email"}
                  className="auth-input"
                  placeholder={useMobile ? "+91 98765 43210" : "you@email.com"}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  autoFocus
                />

                {errorMsg && (
                  <div style={{ fontSize: 12.5, color: "#ff7f7f" }}>{errorMsg}</div>
                )}

                <button
                  type="submit"
                  className="lux-button medium primary solid"
                  style={{ width: "100%", borderRadius: 10 }}
                >
                  Continue with {useMobile ? "Phone" : "Email"}
                </button>
              </form>

              <div
                style={{
                  height: 1,
                  background: "var(--divider-color)",
                  margin: "1rem 0",
                }}
              />

              <div className="flex-column" style={{ gap: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    setStep("google");
                  }}
                  className="lux-button medium light solid"
                  style={{ width: "100%", borderRadius: 10, color: "#fff" }}
                >
                  <span style={{ fontWeight: 700, marginRight: 6 }}>G</span>
                  Sign in with Google
                </button>
                <button
                  type="button"
                  onClick={handlePasskey}
                  className="lux-button medium light solid"
                  style={{ width: "100%", borderRadius: 10, color: "#fff" }}
                >
                  <KeyRound size={15} style={{ marginRight: 6 }} />
                  Sign in with Passkey
                </button>
              </div>
            </>
          )}

          {step === "verify" && (
            <>
              <button
                type="button"
                onClick={() => setStep("entry")}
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
                Please enter the 6-digit verification code sent to{" "}
                <strong style={{ color: "#fff", fontWeight: 500 }}>
                  {cleanedIdentifier}
                </strong>
                .
              </p>

              <form onSubmit={handleVerifySubmit} className="flex-column" style={{ gap: "0.875rem" }}>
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
                    Demo code: 123456
                  </span>
                  <button
                    type="button"
                    onClick={() => setCode(["1", "2", "3", "4", "5", "6"])}
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "none",
                      borderRadius: 6,
                      color: "#fff",
                      padding: "3px 9px",
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                  >
                    Auto-fill code
                  </button>
                </div>

                {errorMsg && (
                  <div style={{ fontSize: 12.5, color: "#ff7f7f" }}>{errorMsg}</div>
                )}

                <button
                  type="submit"
                  className="lux-button medium primary solid"
                  style={{ width: "100%", borderRadius: 10 }}
                >
                  Continue
                </button>
              </form>
            </>
          )}

          {step === "setup" && (
            <>
              <div className="flex-center" style={{ gap: 14, marginBottom: 14 }}>
                <LumaFaceAvatar size={48} palette={palette} />
                <div>
                  <h1 style={{ fontSize: 19, fontWeight: 600, margin: 0 }}>
                    Create Your Profile
                  </h1>
                  <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                    {cleanedIdentifier}
                  </div>
                </div>
              </div>

              <form onSubmit={handleCompleteSetup} className="flex-column" style={{ gap: "0.875rem" }}>
                <div>
                  <label className="luma-field-label" htmlFor="setup-name">
                    Full Name
                  </label>
                  <input
                    id="setup-name"
                    type="text"
                    className="auth-input"
                    placeholder="e.g. Sajag Shrivastava"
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
                  Complete Sign In
                </button>
              </form>
            </>
          )}

          {step === "google" && (
            <>
              <button
                type="button"
                onClick={() => setStep("entry")}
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

              <h1 style={{ fontSize: 19, fontWeight: 600, margin: "0 0 4px" }}>
                Sign in with Google
              </h1>
              <p
                style={{
                  fontSize: 13.5,
                  color: "var(--tertiary-color-alpha)",
                  margin: "0 0 1rem",
                }}
              >
                Choose a saved account or sign in with your Google details.
              </p>

              {savedAccounts.length > 0 && (
                <div className="flex-column" style={{ gap: 6, marginBottom: 14 }}>
                  {savedAccounts.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => {
                        signIn(acc.email, { provider: "google" });
                        navigate(nextPath);
                      }}
                      className="flex-center spread"
                      style={{
                        width: "100%",
                        padding: "9px 12px",
                        borderRadius: 10,
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "#fff",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <div className="flex-center" style={{ gap: 10 }}>
                        <LumaFaceAvatar
                          size={30}
                          palette={acc.avatarPalette || "classic"}
                        />
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 500 }}>
                            {acc.name}
                          </div>
                          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)" }}>
                            {acc.email}
                          </div>
                        </div>
                      </div>
                      <Check size={15} color="#7ee296" />
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={handleGoogleSignIn} className="flex-column" style={{ gap: "0.75rem" }}>
                <div>
                  <label className="luma-field-label" htmlFor="g-name">
                    Full Name
                  </label>
                  <input
                    id="g-name"
                    type="text"
                    className="auth-input"
                    placeholder="e.g. Sajag Shrivastava"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="luma-field-label" htmlFor="g-email">
                    Google Email
                  </label>
                  <input
                    id="g-email"
                    type="email"
                    className="auth-input"
                    placeholder="name@gmail.com"
                    value={googleEmail}
                    onChange={(e) => setGoogleEmail(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div style={{ fontSize: 12.5, color: "#ff7f7f" }}>{errorMsg}</div>
                )}

                <button
                  type="submit"
                  className="lux-button medium primary solid"
                  style={{ width: "100%", borderRadius: 10 }}
                >
                  Continue with Google
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
