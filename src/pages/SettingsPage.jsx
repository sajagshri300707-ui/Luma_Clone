import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, KeyRound, Mail } from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import { AVATAR_PALETTES, GoogleWalletIcon, LumaFaceAvatar } from "../components/LumaIcons";
import { LumaFooter } from "../components/LumaFooter";
import { SubpageNav } from "../components/SubpageNav";

export function SettingsPage() {
  const {
    user,
    updateProfile,
    signOut,
    smtpConfig,
    updateSmtpConfig,
    walletAccount,
    connectGoogleWallet,
  } = useLumaStore();

  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [palette, setPalette] = useState("classic");
  const [smsReminder, setSmsReminder] = useState(true);
  const [emailReminder, setEmailReminder] = useState(true);
  const [whatsappReminder, setWhatsappReminder] = useState(false);
  const [hasPasskey, setHasPasskey] = useState(false);
  const [smtpHost, setSmtpHost] = useState("smtp.gmail.com");
  const [smtpPort, setSmtpPort] = useState("465");
  const [smtpUser, setSmtpUser] = useState("");
  const [smtpPass, setSmtpPass] = useState("");
  const [walletEmailInput, setWalletEmailInput] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setHandle(user.handle || "");
    setBio(user.bio || "");
    setEmail(user.email || "");
    setPhone(user.phone || "");
    setPalette(user.avatarPalette || "classic");
    setSmsReminder(user.reminders?.sms ?? true);
    setEmailReminder(user.reminders?.email ?? true);
    setWhatsappReminder(user.reminders?.whatsapp ?? false);
    setHasPasskey(Boolean(user.hasPasskey));
    setSmtpHost(smtpConfig?.host || "smtp.gmail.com");
    setSmtpPort(smtpConfig?.port || "465");
    setSmtpUser(smtpConfig?.user || "");
    setSmtpPass(smtpConfig?.pass || "");
    setWalletEmailInput(walletAccount?.email || user.email || "");
  }, [user, smtpConfig, walletAccount]);

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
        <SubpageNav />
        <main className="discover-container text-center" style={{ paddingTop: "5rem" }}>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 600, marginBottom: "0.75rem" }}>
            Sign in to access Settings
          </h1>
          <Link to="/signin?next=%2Fsettings" className="lux-button medium primary solid round">
            Sign In
          </Link>
        </main>
        <LumaFooter />
      </div>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || user.name,
      handle: handle.trim() || user.handle,
      bio: bio.trim(),
      email: email.trim() || user.email,
      phone: phone.trim(),
      avatarPalette: palette,
      hasPasskey,
      reminders: {
        sms: smsReminder,
        email: emailReminder,
        whatsapp: whatsappReminder,
      },
    });
    updateSmtpConfig({
      host: smtpHost.trim() || "smtp.gmail.com",
      port: smtpPort.trim() || "465",
      user: smtpUser.trim(),
      pass: smtpPass.trim(),
    });
    if (walletEmailInput.trim().includes("@")) {
      connectGoogleWallet(walletEmailInput.trim(), name.trim() || user.name);
    }
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2600);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
      <SubpageNav />

      <main className="discover-container" style={{ maxWidth: 680 }}>
        <div className="flex-center spread" style={{ marginBottom: "1.75rem" }}>
          <div>
            <h1 style={{ fontSize: "2rem", fontWeight: 600, margin: "0 0 4px" }}>
              Settings
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: "var(--tertiary-color-alpha)" }}>
              Manage your Luma profile, account face avatar, and event reminder preferences.
            </p>
          </div>
          <Link
            to="/profile"
            className="lux-button small light solid round"
            style={{ color: "#fff" }}
          >
            View Profile
          </Link>
        </div>

        <form onSubmit={handleSave} className="flex-column" style={{ gap: "1.5rem" }}>
          {/* Avatar Card */}
          <section className="create-row-card" style={{ padding: "1.25rem" }}>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>
              Account Face Avatar
            </div>
            <div className="flex-center" style={{ gap: "1.25rem", flexWrap: "wrap" }}>
              <LumaFaceAvatar size={64} palette={palette} />
              <div className="flex-center" style={{ gap: 10, flexWrap: "wrap" }}>
                {Object.entries(AVATAR_PALETTES).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPalette(key)}
                    className="flex-center"
                    style={{
                      gap: 8,
                      padding: "6px 10px",
                      borderRadius: 100,
                      border:
                        palette === key
                          ? "1px solid #ffffff"
                          : "1px solid rgba(255,255,255,0.12)",
                      background:
                        palette === key
                          ? "rgba(255,255,255,0.12)"
                          : "rgba(255,255,255,0.03)",
                      color: "#fff",
                      fontSize: 13,
                      cursor: "pointer",
                    }}
                  >
                    <LumaFaceAvatar size={20} palette={key} />
                    <span>{cfg.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Profile Info */}
          <section className="create-row-card flex-column" style={{ padding: "1.25rem", gap: "1rem" }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Your Profile</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
              <div>
                <label className="luma-field-label" htmlFor="set-name">
                  Name
                </label>
                <input
                  id="set-name"
                  className="luma-field-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="luma-field-label" htmlFor="set-handle">
                  Username
                </label>
                <input
                  id="set-handle"
                  className="luma-field-input"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="luma-field-label" htmlFor="set-bio">
                Bio
              </label>
              <textarea
                id="set-bio"
                rows={3}
                className="luma-field-textarea"
                placeholder="Share a little about your work and interests."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
              <div>
                <label className="luma-field-label" htmlFor="set-email">
                  Email
                </label>
                <input
                  id="set-email"
                  type="email"
                  className="luma-field-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="luma-field-label" htmlFor="set-phone">
                  Mobile Number
                </label>
                <input
                  id="set-phone"
                  type="tel"
                  className="luma-field-input"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Event Reminders */}
          <section className="create-row-card flex-column" style={{ padding: "1.25rem", gap: "0.875rem" }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Event Reminders</div>

            {[
              {
                label: "Email Reminders",
                desc: "Receive confirmation, host approval, and 1-hour reminders by email.",
                checked: emailReminder,
                setChecked: setEmailReminder,
              },
              {
                label: "SMS Reminders",
                desc: "Get timely SMS alerts when venue details are shared.",
                checked: smsReminder,
                setChecked: setSmsReminder,
              },
              {
                label: "WhatsApp Notifications",
                desc: "Receive ticket QR passes and updates on WhatsApp.",
                checked: whatsappReminder,
                setChecked: setWhatsappReminder,
              },
            ].map((item) => (
              <label
                key={item.label}
                className="flex-center spread"
                style={{ cursor: "pointer", gap: "1rem" }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{item.label}</div>
                  <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                    {item.desc}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.setChecked(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: "#d97757" }}
                />
              </label>
            ))}
          </section>

          {/* Security */}
          <section className="create-row-card flex-center spread" style={{ padding: "1.25rem" }}>
            <div className="flex-center" style={{ gap: 10 }}>
              <KeyRound size={18} color="rgba(255,255,255,0.6)" />
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>Passkey Sign-In</div>
                <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                  Enable instant one-tap sign-in on trusted devices.
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={hasPasskey}
              onChange={(e) => setHasPasskey(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: "#d97757" }}
            />
          </section>

          {/* Google Wallet Account */}
          <section className="create-row-card flex-column" style={{ padding: "1.25rem", gap: "0.75rem" }}>
            <div className="flex-center" style={{ gap: 10 }}>
              <GoogleWalletIcon size={20} />
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Google Wallet</div>
                <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                  Attach a Google account for 1-tap pass saving from confirmation emails &amp; QR tickets.
                </div>
              </div>
            </div>
            <input
              type="email"
              className="luma-field-input"
              placeholder="your.google@gmail.com"
              value={walletEmailInput}
              onChange={(e) => setWalletEmailInput(e.target.value)}
            />
          </section>

          {/* Live Confirmation Email Delivery (SMTP) */}
          <section className="create-row-card flex-column" style={{ padding: "1.25rem", gap: "0.875rem" }}>
            <div className="flex-center" style={{ gap: 10 }}>
              <Mail size={18} color="rgba(255,255,255,0.65)" />
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>
                  Live Email Delivery (Optional SMTP)
                </div>
                <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                  When you click Approve in the Bell menu, Luma dispatches an HTML confirmation email with invite.ics attached via this SMTP account.
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
              <div>
                <label className="luma-field-label" htmlFor="smtp-user">
                  Sender Gmail / SMTP Email
                </label>
                <input
                  id="smtp-user"
                  type="email"
                  className="luma-field-input"
                  placeholder="sender@gmail.com"
                  value={smtpUser}
                  onChange={(e) => setSmtpUser(e.target.value)}
                />
              </div>
              <div>
                <label className="luma-field-label" htmlFor="smtp-pass">
                  Gmail App Password
                </label>
                <input
                  id="smtp-pass"
                  type="password"
                  className="luma-field-input"
                  placeholder="xxxx xxxx xxxx xxxx"
                  value={smtpPass}
                  onChange={(e) => setSmtpPass(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "0.875rem" }}>
              <div>
                <label className="luma-field-label" htmlFor="smtp-host">
                  SMTP Host
                </label>
                <input
                  id="smtp-host"
                  className="luma-field-input"
                  value={smtpHost}
                  onChange={(e) => setSmtpHost(e.target.value)}
                />
              </div>
              <div>
                <label className="luma-field-label" htmlFor="smtp-port">
                  Port
                </label>
                <input
                  id="smtp-port"
                  className="luma-field-input"
                  value={smtpPort}
                  onChange={(e) => setSmtpPass && setSmtpPort(e.target.value)}
                />
              </div>
            </div>
          </section>

          <div className="flex-center spread">
            <button
              type="button"
              onClick={signOut}
              className="lux-button medium light solid round"
              style={{ color: "#ff8f8f" }}
            >
              Sign Out
            </button>

            <button
              type="submit"
              className="lux-button medium primary solid round"
              style={{ padding: "0 20px", gap: 6 }}
            >
              {savedToast ? (
                <>
                  <Check size={15} /> Changes Saved
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </main>

      <LumaFooter />
    </div>
  );
}
