import React, { useState } from "react";
import { Calendar, Check, CheckCircle2, Mail, Phone, ShieldCheck, Sparkles, X } from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import { LumaAppQrCode, LumaFaceAvatar } from "./LumaIcons";

export function RegistrationApplyModal({ event, onClose, onSubmitted }) {
  const { user, signIn, rsvpEvent } = useLumaStore();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [selectedTicketId, setSelectedTicketId] = useState(
    event.registration.tickets?.[0]?.id || null
  );
  const [answers, setAnswers] = useState(() => {
    const initial = {};
    (event.questions || []).forEach((q) => {
      initial[q.id] = q.type === "terms" || q.type === "checkbox" ? false : "";
    });
    return initial;
  });
  const [errorMsg, setErrorMsg] = useState("");

  const handleAnswerChange = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanEmail.includes("@")) {
      setErrorMsg("Please enter your full name and a valid email address.");
      return;
    }

    if (event.requirePhone && !phone.trim()) {
      setErrorMsg("Host requires a phone number for event updates.");
      return;
    }

    for (const q of event.questions || []) {
      if (q.required) {
        const val = answers[q.id];
        if ((q.type === "terms" || q.type === "checkbox") && !val) {
          setErrorMsg(`Please accept: ${q.label}`);
          return;
        }
        if (typeof val === "string" && !val.trim()) {
          setErrorMsg(`Please complete required question: ${q.label}`);
          return;
        }
      }
    }

    // Automatically log user in if not signed in yet
    if (!user) {
      signIn(cleanEmail, {
        name: cleanName,
        phone: phone.trim(),
        avatarPalette: "classic",
      });
    }

    const chosenTicket = event.registration.tickets?.find((t) => t.id === selectedTicketId);
    const nextStatus =
      event.registration.mode === "approval"
        ? "pending"
        : event.registration.mode === "closed"
        ? "waitlist"
        : "going";

    rsvpEvent(event.slug, nextStatus, chosenTicket?.label, {
      eventTitle: event.title,
      answers: {
        name: cleanName,
        email: cleanEmail,
        phone: phone.trim(),
        ...answers,
      },
    });

    if (onSubmitted) onSubmitted();
    onClose();
  };

  return (
    <div
      className="luma-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Register for Event"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="luma-modal-card">
        <div className="flex-center spread" style={{ marginBottom: "1rem" }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>
              Your Info
            </h2>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", margin: "2px 0 0" }}>
              {event.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="nav-icon-btn"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {user && (
          <div
            className="flex-center"
            style={{
              gap: 10,
              padding: "10px 12px",
              borderRadius: 10,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              marginBottom: "1rem",
            }}
          >
            <LumaFaceAvatar size={34} palette={user.avatarPalette || "classic"} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{user.name}</div>
              <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.58)" }}>
                {user.email}
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex-column" style={{ gap: "0.95rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label className="luma-field-label" htmlFor="reg-name">
                Name *
              </label>
              <input
                id="reg-name"
                type="text"
                className="luma-field-input"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="luma-field-label" htmlFor="reg-email">
                Email *
              </label>
              <input
                id="reg-email"
                type="email"
                className="luma-field-input"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="luma-field-label" htmlFor="reg-phone">
              Phone Number {event.requirePhone ? "*" : "(Optional)"}
            </label>
            <input
              id="reg-phone"
              type="tel"
              className="luma-field-input"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          {event.registration.tickets && (
            <div>
              <div className="luma-field-label">Select Ticket</div>
              <div className="flex-column" style={{ gap: 6 }}>
                {event.registration.tickets.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTicketId(t.id)}
                    className="flex-center spread"
                    style={{
                      padding: "8px 12px",
                      borderRadius: 9,
                      border:
                        selectedTicketId === t.id
                          ? "1px solid #fff"
                          : "1px solid rgba(255,255,255,0.12)",
                      background:
                        selectedTicketId === t.id
                          ? "rgba(255,255,255,0.1)"
                          : "rgba(255,255,255,0.03)",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: 13.5,
                    }}
                  >
                    <span>
                      {t.emoji} {t.label}
                    </span>
                    <span style={{ fontWeight: 500 }}>{t.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {(event.questions || []).map((q) => (
            <div key={q.id}>
              {q.type === "terms" || q.type === "checkbox" ? (
                <label
                  className="flex-center"
                  style={{
                    gap: 10,
                    alignItems: "flex-start",
                    cursor: "pointer",
                    fontSize: 13,
                    color: "rgba(255,255,255,0.84)",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(answers[q.id])}
                    onChange={(e) => handleAnswerChange(q.id, e.target.checked)}
                    style={{ marginTop: 3, accentColor: "#d97757" }}
                  />
                  <span>
                    {q.label}
                    {q.required ? " *" : ""}{" "}
                    {q.termsUrl && (
                      <a
                        href={q.termsUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "#d97757", textDecoration: "underline" }}
                      >
                        Read Terms
                      </a>
                    )}
                  </span>
                </label>
              ) : (
                <>
                  <label className="luma-field-label" htmlFor={`q-${q.id}`}>
                    {q.label}
                    {q.required ? " *" : ""}
                  </label>
                  {q.type === "select" ? (
                    <select
                      id={`q-${q.id}`}
                      className="luma-field-select"
                      value={answers[q.id] || ""}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    >
                      <option value="">Select an option...</option>
                      {q.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : q.type === "textarea" ? (
                    <textarea
                      id={`q-${q.id}`}
                      rows={2}
                      className="luma-field-textarea"
                      placeholder={q.placeholder || "Your answer..."}
                      value={answers[q.id] || ""}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    />
                  ) : (
                    <input
                      id={`q-${q.id}`}
                      type="text"
                      className="luma-field-input"
                      placeholder={q.placeholder || "Your answer..."}
                      value={answers[q.id] || ""}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    />
                  )}
                </>
              )}
            </div>
          ))}

          {errorMsg && (
            <div style={{ fontSize: 13, color: "#ff7f7f" }}>{errorMsg}</div>
          )}

          <button
            type="submit"
            className="lux-button medium primary solid"
            style={{
              width: "100%",
              height: 40,
              borderRadius: 12,
              backgroundColor: "#ffffff",
              color: "#290700",
              fontWeight: 500,
              marginTop: 4,
            }}
          >
            {event.registration.mode === "approval"
              ? "Request to Join"
              : event.registration.mode === "closed"
              ? "Join Waitlist"
              : "Confirm Registration"}
          </button>
        </form>
      </div>
    </div>
  );
}

export function GetReadyModal({ event, existingRsvp, onClose }) {
  const { user, updateProfile, rsvpEvent, cancelRsvp } = useLumaStore();
  const [smsOn, setSmsOn] = useState(user?.reminders?.sms ?? true);
  const [emailOn, setEmailOn] = useState(user?.reminders?.email ?? true);
  const [phone, setPhone] = useState(user?.phone || existingRsvp?.answers?.phone || "");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (user) {
      updateProfile({
        phone: phone.trim(),
        reminders: { sms: smsOn, email: emailOn, whatsapp: user?.reminders?.whatsapp ?? false },
      });
    }
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const handleSimulateApproval = () => {
    rsvpEvent(event.slug, "approved", existingRsvp?.ticketLabel, {
      eventTitle: event.title,
      answers: existingRsvp?.answers,
    });
    onClose();
  };

  return (
    <div
      className="luma-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Get Ready for the Event"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="luma-modal-card" style={{ maxWidth: 440 }}>
        <div className="flex-center spread" style={{ marginBottom: "1rem" }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>
            Get Ready for the Event
          </h2>
          <button type="button" onClick={onClose} className="nav-icon-btn" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="flex-column" style={{ gap: "1rem" }}>
          <div
            className="flex-center"
            style={{
              gap: 10,
              padding: "10px 12px",
              borderRadius: 10,
              background: "rgba(82, 204, 113, 0.1)",
              border: "1px solid rgba(82, 204, 113, 0.25)",
              fontSize: 13.5,
              color: "#9ef0b2",
            }}
          >
            <CheckCircle2 size={16} />
            <span>Profile Complete · Ready for check-in</span>
          </div>

          <div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>
              Reminder Preferences
            </div>
            <div className="flex-column" style={{ gap: 8 }}>
              <label className="flex-center spread" style={{ fontSize: 13.5, cursor: "pointer" }}>
                <span className="flex-center" style={{ gap: 8 }}>
                  <Phone size={14} color="rgba(255,255,255,0.65)" /> SMS Reminders
                </span>
                <input
                  type="checkbox"
                  checked={smsOn}
                  onChange={(e) => setSmsOn(e.target.checked)}
                  style={{ accentColor: "#d97757" }}
                />
              </label>
              <label className="flex-center spread" style={{ fontSize: 13.5, cursor: "pointer" }}>
                <span className="flex-center" style={{ gap: 8 }}>
                  <Mail size={14} color="rgba(255,255,255,0.65)" /> Email Reminders
                </span>
                <input
                  type="checkbox"
                  checked={emailOn}
                  onChange={(e) => setEmailOn(e.target.checked)}
                  style={{ accentColor: "#d97757" }}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="luma-field-label" htmlFor="ready-phone">
              SMS Number
            </label>
            <input
              id="ready-phone"
              type="tel"
              className="luma-field-input"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="lux-button medium primary solid"
            style={{ width: "100%", borderRadius: 10 }}
          >
            {saved ? (
              <>
                <Check size={15} /> Preferences Saved
              </>
            ) : (
              "Save Preferences"
            )}
          </button>

          {existingRsvp?.status !== "approved" && existingRsvp?.status !== "going" && (
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.08)",
                paddingTop: "0.875rem",
              }}
            >
              <button
                type="button"
                onClick={handleSimulateApproval}
                className="flex-center center-justify full-width"
                style={{
                  width: "100%",
                  height: 36,
                  borderRadius: 10,
                  border: "1px solid rgba(217,119,87,0.45)",
                  background: "rgba(217,119,87,0.14)",
                  color: "#f5b098",
                  fontSize: 13,
                  fontWeight: 500,
                  gap: 6,
                  cursor: "pointer",
                  justifyContent: "center",
                }}
              >
                <ShieldCheck size={15} /> Approve Registration (Host Preview)
              </button>
            </div>
          )}

          {existingRsvp && (
            <button
              type="button"
              onClick={() => {
                cancelRsvp(event.slug);
                onClose();
              }}
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(255,130,130,0.85)",
                fontSize: 13,
                cursor: "pointer",
                padding: 4,
              }}
            >
              Cancel Registration
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function InviteFriendModal({ event, onClose }) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/${event.slug}`
      : `https://luma.com/${event.slug}`;

  const copyLink = () => {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="luma-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Invite a Friend"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="luma-modal-card" style={{ maxWidth: 420 }}>
        <div className="flex-center spread" style={{ marginBottom: "1rem" }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>
            Invite a Friend
          </h2>
          <button type="button" onClick={onClose} className="nav-icon-btn" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.68)", margin: "0 0 1rem" }}>
          Share this event link so friends can request to join {event.title}.
        </p>
        <div className="flex-center" style={{ gap: 8 }}>
          <input
            type="text"
            readOnly
            value={url}
            className="luma-field-input"
            style={{ flex: 1 }}
          />
          <button
            type="button"
            onClick={copyLink}
            className="lux-button medium primary solid"
            style={{ borderRadius: 10, padding: "0 14px" }}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function TicketPassModal({ event, user, onClose }) {
  return (
    <div
      className="luma-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Event Check-in Ticket"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="luma-modal-card text-center" style={{ maxWidth: 360 }}>
        <div className="flex-center spread" style={{ marginBottom: "0.75rem" }}>
          <span className="flex-center" style={{ gap: 6, fontSize: 13, color: "#7ee296", fontWeight: 500 }}>
            <Sparkles size={14} /> Approved Ticket Pass
          </span>
          <button type="button" onClick={onClose} className="nav-icon-btn" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 4px" }}>{event.title}</h2>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: "1rem" }}>
          {event.dateLabel} · {event.timeLabel}
        </div>

        <div
          style={{
            background: "#fff",
            color: "#151515",
            padding: 16,
            borderRadius: 14,
            display: "inline-flex",
            marginBottom: "1rem",
          }}
        >
          <LumaAppQrCode />
        </div>

        <div style={{ fontSize: 14, fontWeight: 500 }}>{user?.name || "Registered Guest"}</div>
        <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.58)", marginTop: 2 }}>
          {event.revealedVenue || event.venue}
        </div>
      </div>
    </div>
  );
}

export function downloadEventIcs(event) {
  const start = (event.startIso || "2026-12-18T12:00:00").replace(/[-:]/g, "").slice(0, 15);
  const end = (event.endIso || "2026-12-18T18:00:00").replace(/[-:]/g, "").slice(0, 15);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Luma//Event//EN",
    "BEGIN:VEVENT",
    `UID:${event.slug}@luma.com`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.city || "Bhopal, Madhya Pradesh"}`,
    `DESCRIPTION:${(event.aboutParagraphs || []).join(" ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.slug}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
