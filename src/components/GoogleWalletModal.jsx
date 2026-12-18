import React, { useState } from "react";
import { Check, CheckCircle2, ShieldCheck, X } from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import { GoogleWalletIcon } from "./LumaIcons";

export function GoogleWalletModal({ event, onClose }) {
  const { user, walletAccount, addedToWallet, connectGoogleWallet, addPassToWallet } =
    useLumaStore();

  const [googleEmail, setGoogleEmail] = useState(
    walletAccount?.email || user?.email || ""
  );
  const [googleName, setGoogleName] = useState(
    walletAccount?.name || user?.name || ""
  );
  const [step, setStep] = useState(walletAccount ? "confirm" : "signin");
  const [errorMsg, setErrorMsg] = useState("");

  const isSaved = Boolean(addedToWallet[event.slug]);

  const handleGoogleLogin = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const email = googleEmail.trim();
    if (!email || !email.includes("@")) {
      setErrorMsg("Enter your Google account email address.");
      return;
    }
    connectGoogleWallet(email, googleName.trim() || "Google Account");
    setStep("confirm");
  };

  const handleSavePass = () => {
    if (!walletAccount) {
      connectGoogleWallet(googleEmail.trim() || user?.email, googleName.trim() || user?.name);
    }
    addPassToWallet(event.slug);
    setStep("done");
  };

  return (
    <div
      className="luma-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Add to Google Wallet"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="luma-modal-card" style={{ maxWidth: 420 }}>
        <div className="flex-center spread" style={{ marginBottom: "1rem" }}>
          <div className="flex-center" style={{ gap: 10 }}>
            <GoogleWalletIcon size={24} />
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>
              Google Wallet
            </h2>
          </div>
          <button type="button" onClick={onClose} className="nav-icon-btn" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {step === "signin" && (
          <form onSubmit={handleGoogleLogin} className="flex-column" style={{ gap: "0.9rem" }}>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 12,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                Sign in with Google to attach pass
              </div>
              <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.6)" }}>
                Connect your Google account to save <strong>{event.title}</strong> (.pkpass) directly into your Google Wallet.
              </div>
            </div>

            <div>
              <label className="luma-field-label" htmlFor="gw-email">
                Google Account Email *
              </label>
              <input
                id="gw-email"
                type="email"
                className="luma-field-input"
                placeholder="you@gmail.com"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                autoFocus
              />
            </div>

            <div>
              <label className="luma-field-label" htmlFor="gw-name">
                Pass Holder Name
              </label>
              <input
                id="gw-name"
                type="text"
                className="luma-field-input"
                placeholder="Your full name"
                value={googleName}
                onChange={(e) => setGoogleName(e.target.value)}
              />
            </div>

            {errorMsg && <div style={{ fontSize: 12.5, color: "#ff7f7f" }}>{errorMsg}</div>}

            <button
              type="submit"
              className="lux-button medium primary solid"
              style={{
                width: "100%",
                height: 42,
                borderRadius: 100,
                backgroundColor: "#ffffff",
                color: "#111111",
                gap: 8,
              }}
            >
              <GoogleWalletIcon size={18} />
              <span>Continue &amp; Attach Google Account</span>
            </button>
          </form>
        )}

        {step === "confirm" && (
          <div className="flex-column" style={{ gap: "1rem" }}>
            <div
              style={{
                padding: "14px",
                borderRadius: 14,
                background: "linear-gradient(135deg, #272220 0%, #1b191a 100%)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <div className="flex-center spread" style={{ marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: "#d97757", fontWeight: 600 }}>
                  CLAUDE COMMUNITY EVENTS
                </span>
                <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.55)" }}>
                  EVENT PASS
                </span>
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 600, marginBottom: 6 }}>
                {event.title}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.72)" }}>
                {event.dateLabel} · {event.timeLabel}
              </div>
              <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.55)", marginTop: 4 }}>
                {event.revealedVenue || event.venue}
              </div>
              <div
                style={{
                  borderTop: "1px dashed rgba(255,255,255,0.12)",
                  marginTop: 10,
                  paddingTop: 10,
                  fontSize: 12.5,
                  color: "rgba(255,255,255,0.78)",
                }}
              >
                Google Wallet: <strong>{walletAccount?.email || googleEmail}</strong>
              </div>
            </div>

            {isSaved ? (
              <div
                className="flex-center center-justify"
                style={{
                  gap: 8,
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "rgba(82,204,113,0.14)",
                  color: "#7ee296",
                  fontSize: 13.5,
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={16} /> Pass already added to Google Wallet
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSavePass}
                className="lux-button medium"
                style={{
                  width: "100%",
                  height: 44,
                  borderRadius: 100,
                  background: "#ffffff",
                  color: "#111111",
                  fontWeight: 600,
                  gap: 8,
                }}
              >
                <GoogleWalletIcon size={19} />
                <span>Add to Google Wallet</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setStep("signin")}
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(255,255,255,0.55)",
                fontSize: 12.5,
                cursor: "pointer",
              }}
            >
              Switch Google Account
            </button>
          </div>
        )}

        {step === "done" && (
          <div className="text-center flex-column" style={{ gap: "1rem", padding: "0.5rem 0" }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: "rgba(82,204,113,0.16)",
                color: "#6ee787",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
              }}
            >
              <Check size={26} />
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>
                Added to Google Wallet
              </div>
              <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.68)" }}>
                Pass attached to <strong>{walletAccount?.email || googleEmail}</strong> for {event.title}.
              </div>
            </div>
            <div
              className="flex-center"
              style={{
                gap: 6,
                justifyContent: "center",
                fontSize: 12.5,
                color: "rgba(255,255,255,0.5)",
              }}
            >
              <ShieldCheck size={14} /> Ready for tap / QR check-in
            </div>
            <button
              type="button"
              onClick={onClose}
              className="lux-button medium primary solid"
              style={{ width: "100%", borderRadius: 10 }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
