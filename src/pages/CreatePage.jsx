import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Globe,
  LogIn,
  MapPin,
  Pencil,
  ShieldCheck,
  Smartphone,
  Ticket,
  Users,
} from "lucide-react";
import { HERO_CARD_PAIRS } from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { SubpageNav } from "../components/SubpageNav";

const THEMES = [
  {
    id: "minimal",
    label: "Minimal",
    bg: "#c7c7c7",
    text: "#151515",
    pageBg: "#151515",
    brandColor: "#fc8db4",
    cover: HERO_CARD_PAIRS[0].cover,
  },
  {
    id: "quantum",
    label: "Quantum",
    bg: "linear-gradient(135deg, #252b49 0%, #532373 100%)",
    text: "#ffffff",
    pageBg: "#252b49",
    brandColor: "#6372b7",
    cover: HERO_CARD_PAIRS[1].cover,
  },
  {
    id: "sunset",
    label: "Pattern",
    bg: "linear-gradient(135deg, #e9286d 0%, #f26c27 55%, #eaad24 100%)",
    text: "#ffffff",
    pageBg: "#26161d",
    brandColor: "#f55790",
    cover: HERO_CARD_PAIRS[5].cover,
  },
];

export function CreatePage() {
  const navigate = useNavigate();
  const { user, signIn, addCreatedEvent } = useLumaStore();

  const [themeIdx, setThemeIdx] = useState(0);
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("2026-12-18");
  const [startTime, setStartTime] = useState("18:00");
  const [endDate, setEndDate] = useState("2026-12-18");
  const [endTime, setEndTime] = useState("19:00");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [ticketPrice, setTicketPrice] = useState("Free");
  const [requireApproval, setRequireApproval] = useState(false);
  const [capacity, setCapacity] = useState("Unlimited");
  const [visibility, setVisibility] = useState("Public");

  // Sign-in gate modal state
  const [useMobile, setUseMobile] = useState(false);
  const [contactInput, setContactInput] = useState("");

  const activeTheme = THEMES[themeIdx];

  const handleSignInGate = (e) => {
    e.preventDefault();
    signIn(contactInput || (useMobile ? "+91 98765 43210" : "host@luma.com"));
  };

  const handlePublish = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim() || "Untitled Luma Gathering";
    const slugBase = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 24);
    const slug = `${slugBase || "event"}-${Math.floor(1000 + Math.random() * 9000)}`;

    const d = new Date(startDate + "T00:00:00");
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const dateMonth = Number.isNaN(d.getTime()) ? "DEC" : monthNames[d.getMonth()];
    const dateDay = Number.isNaN(d.getTime()) ? "18" : String(d.getDate());
    const dateLabel = Number.isNaN(d.getTime())
      ? startDate
      : d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

    const newEvent = {
      slug,
      title: cleanTitle,
      cover: activeTheme.cover,
      pageBg: activeTheme.pageBg,
      brandColor: activeTheme.brandColor,
      badge:
        visibility === "Private"
          ? { label: "Private Event", kind: "private" }
          : undefined,
      dateMonth,
      dateDay,
      dateLabel,
      timeLabel: `${startTime} - ${endTime} GMT+5:30`,
      venue: location.trim() || "San Francisco, CA",
      city: location.trim() || "Location TBD",
      categorySlug: "tech",
      categoryName: "Tech",
      hosts: [{ name: user?.name || "Luma Host", hasX: true }],
      goingCount: 1,
      goingSummary: `${user?.name || "You"} is hosting`,
      registration: {
        mode: requireApproval ? "approval" : "open",
        headerLabel: "Registration",
        statusTitle: requireApproval ? "Approval Required" : "Open Registration",
        statusDesc: requireApproval
          ? "Your registration is subject to host approval."
          : `Ticket: ${ticketPrice} · Capacity: ${capacity}`,
        promptText: "Welcome! To join the event, please register below.",
        buttonLabel: requireApproval ? "Request to Join" : "One-Click RSVP",
      },
      aboutParagraphs: description.trim()
        ? description.trim().split(/\n+/)
        : [
            "Join us for an unforgettable gathering hosted on Luma.",
            `Hosted via Personal Calendar (${visibility}).`,
          ],
    };

    addCreatedEvent(newEvent);
    navigate(`/${slug}`);
  };

  return (
    <div className="create-page">
      <SubpageNav activeRoute="create" />

      <form
        onSubmit={handlePublish}
        className={`create-layout ${!user ? "locked" : ""}`}
      >
        {/* Left Column: Poster Preview + Theme Switcher */}
        <div className="flex-column" style={{ gap: "1rem" }}>
          <div
            className="create-preview-square"
            style={{
              background: activeTheme.bg,
              color: activeTheme.text,
            }}
          >
            <div
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "2.8rem",
                lineHeight: 1.05,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                height: "100%",
                textAlign: "center",
              }}
            >
              <span>You</span>
              <span>Are</span>
              <span>Invited</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setThemeIdx((i) => (i + 1) % THEMES.length)}
            className="create-row-card flex-center spread"
            style={{ cursor: "pointer", color: "#fff", textAlign: "left" }}
          >
            <div className="flex-center" style={{ gap: "0.75rem" }}>
              <div
                style={{
                  width: 34,
                  height: 26,
                  borderRadius: 6,
                  background: activeTheme.bg,
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              />
              <div>
                <div style={{ fontSize: 12, color: "var(--tertiary-color-alpha)" }}>
                  Theme
                </div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>
                  {activeTheme.label}
                </div>
              </div>
            </div>
            <ChevronDown size={16} color="rgba(255,255,255,0.5)" />
          </button>
        </div>

        {/* Right Column: Event Form */}
        <div className="flex-column" style={{ gap: "0.875rem" }}>
          <div className="flex-center spread">
            <div
              className="lux-button small light solid round"
              style={{ gap: 6, color: "#fff" }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#87A747",
                  display: "inline-block",
                }}
              />
              <span>Personal Calendar</span>
              <ChevronDown size={14} />
            </div>

            <button
              type="button"
              onClick={() =>
                setVisibility((v) => (v === "Public" ? "Private" : "Public"))
              }
              className="lux-button small light solid round"
              style={{ gap: 6, color: "#fff" }}
            >
              <Globe size={14} />
              <span>{visibility}</span>
              <ChevronDown size={14} />
            </button>
          </div>

          <input
            type="text"
            placeholder="Event Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#fff",
              fontSize: "2.125rem",
              fontWeight: 600,
              padding: "0.25rem 0",
            }}
          />

          {/* Date & Timezone */}
          <div className="create-datetime-grid">
            <div className="create-row-card flex-column" style={{ gap: "0.5rem" }}>
              <div className="flex-center spread" style={{ fontSize: 14 }}>
                <span style={{ color: "var(--tertiary-color-alpha)" }}>Start</span>
                <div className="flex-center" style={{ gap: "0.5rem" }}>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "none",
                      borderRadius: 6,
                      color: "#fff",
                      padding: "4px 8px",
                      fontSize: 13,
                    }}
                  />
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "none",
                      borderRadius: 6,
                      color: "#fff",
                      padding: "4px 8px",
                      fontSize: 13,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  height: 1,
                  background: "var(--divider-color)",
                }}
              />
              <div className="flex-center spread" style={{ fontSize: 14 }}>
                <span style={{ color: "var(--tertiary-color-alpha)" }}>End</span>
                <div className="flex-center" style={{ gap: "0.5rem" }}>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "none",
                      borderRadius: 6,
                      color: "#fff",
                      padding: "4px 8px",
                      fontSize: 13,
                    }}
                  />
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "none",
                      borderRadius: 6,
                      color: "#fff",
                      padding: "4px 8px",
                      fontSize: 13,
                    }}
                  />
                </div>
              </div>
            </div>

            <div
              className="create-row-card flex-column"
              style={{ justifyContent: "center" }}
            >
              <Globe size={15} color="rgba(255,255,255,0.5)" />
              <div style={{ fontSize: 13, fontWeight: 500, marginTop: 6 }}>
                GMT+05:30
              </div>
              <div style={{ fontSize: 12, color: "var(--tertiary-color-alpha)" }}>
                Kolkata
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="create-row-card flex-center" style={{ gap: "0.75rem" }}>
            <MapPin size={16} color="rgba(255,255,255,0.5)" />
            <input
              type="text"
              placeholder="Add Event Location — Offline location or virtual link"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#fff",
                fontSize: 14,
              }}
            />
          </div>

          {/* Description */}
          <div className="create-row-card">
            <textarea
              rows={3}
              placeholder="Add Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#fff",
                fontSize: 14,
                resize: "vertical",
              }}
            />
          </div>

          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: "var(--tertiary-color-alpha)",
              marginTop: 4,
            }}
          >
            Event Options
          </div>

          <div className="create-row-card flex-column" style={{ gap: "0.75rem" }}>
            <div className="flex-center spread" style={{ fontSize: 14 }}>
              <div className="flex-center" style={{ gap: "0.625rem" }}>
                <Ticket size={16} color="rgba(255,255,255,0.5)" />
                <span>Tickets</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setTicketPrice((p) => (p === "Free" ? "US$15" : "Free"))
                }
                className="flex-center"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--secondary-color-alpha)",
                  cursor: "pointer",
                  gap: 6,
                  fontSize: 14,
                }}
              >
                <span>{ticketPrice}</span>
                <Pencil size={13} color="rgba(255,255,255,0.45)" />
              </button>
            </div>

            <div style={{ height: 1, background: "var(--divider-color)" }} />

            <div className="flex-center spread" style={{ fontSize: 14 }}>
              <div className="flex-center" style={{ gap: "0.625rem" }}>
                <ShieldCheck size={16} color="rgba(255,255,255,0.5)" />
                <span>Require Approval</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={requireApproval}
                onClick={() => setRequireApproval((v) => !v)}
                style={{
                  width: 38,
                  height: 22,
                  borderRadius: 100,
                  border: "none",
                  background: requireApproval
                    ? "#f55790"
                    : "rgba(255,255,255,0.16)",
                  position: "relative",
                  cursor: "pointer",
                  transition: "background 0.2s ease",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: 3,
                    left: requireApproval ? 19 : 3,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: "#ffffff",
                    transition: "left 0.2s ease",
                  }}
                />
              </button>
            </div>

            <div style={{ height: 1, background: "var(--divider-color)" }} />

            <div className="flex-center spread" style={{ fontSize: 14 }}>
              <div className="flex-center" style={{ gap: "0.625rem" }}>
                <Users size={16} color="rgba(255,255,255,0.5)" />
                <span>Capacity</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCapacity((c) => (c === "Unlimited" ? "100 Guests" : "Unlimited"))
                }
                className="flex-center"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--secondary-color-alpha)",
                  cursor: "pointer",
                  gap: 6,
                  fontSize: 14,
                }}
              >
                <span>{capacity}</span>
                <Pencil size={13} color="rgba(255,255,255,0.45)" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="lux-button medium primary solid"
            style={{ width: "100%", borderRadius: 10, marginTop: 4 }}
          >
            Create Event
          </button>
        </div>
      </form>

      {/* Sign-in Gate Overlay (matches luma.com/create when unauthenticated) */}
      {!user && (
        <div className="create-gate-overlay">
          <div className="auth-card">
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
              Sign in to create an event.
            </p>

            <form
              onSubmit={handleSignInGate}
              className="flex-column"
              style={{ gap: "0.75rem" }}
            >
              <div className="flex-center spread" style={{ fontSize: 13 }}>
                <label htmlFor="create-gate-input" style={{ fontWeight: 500 }}>
                  {useMobile ? "Mobile Number" : "Email"}
                </label>
                <button
                  type="button"
                  onClick={() => setUseMobile((v) => !v)}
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
                  <Smartphone size={13} />
                  <span>{useMobile ? "Use Email" : "Use Mobile Number"}</span>
                </button>
              </div>

              <input
                id="create-gate-input"
                type={useMobile ? "tel" : "email"}
                className="auth-input"
                placeholder={useMobile ? "+1 (555) 000-0000" : "you@email.com"}
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
              />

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
                onClick={() => signIn("alex@luma.com", "Alex Rivera")}
                className="lux-button medium light solid"
                style={{ width: "100%", borderRadius: 10, color: "#fff" }}
              >
                <span style={{ fontWeight: 700 }}>G</span> Sign in with Google
              </button>
              <button
                type="button"
                onClick={() => signIn("passkey@luma.com", "Passkey User")}
                className="lux-button medium light solid"
                style={{ width: "100%", borderRadius: 10, color: "#fff" }}
              >
                Sign in with Passkey
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
