import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Check, Clock, MapPin, Plus, Search, Sparkles } from "lucide-react";
import {
  CLAUDE_COMMUNITY_CALENDAR,
  SAMPLE_EVENTS,
} from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import {
  GlobeIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
} from "./LumaIcons";
import { LumaFooter } from "./LumaFooter";
import { SubpageNav } from "./SubpageNav";

const MONTH_DAYS_DEC_2026 = [
  { d: 30, muted: true },
  { d: 1 },
  { d: 2 },
  { d: 3 },
  { d: 4 },
  { d: 5 },
  { d: 6 },
  { d: 7 },
  { d: 8 },
  { d: 9 },
  { d: 10 },
  { d: 11 },
  { d: 12, dot: true },
  { d: 13, dot: true },
  { d: 14, today: true },
  { d: 15, dot: true },
  { d: 16, dot: true },
  { d: 17 },
  { d: 18, dot: true },
  { d: 19, dot: true },
  { d: 20, dot: true },
  { d: 21, dot: true },
  { d: 22 },
  { d: 23, dot: true },
  { d: 24 },
  { d: 25, dot: true },
  { d: 26 },
  { d: 27, dot: true },
  { d: 28 },
  { d: 29 },
  { d: 30, dot: true },
  { d: 31 },
  { d: 1, muted: true },
  { d: 2, muted: true },
  { d: 3, muted: true },
];

export function CalendarDirectoryView({ mode = "claudecommunity" }) {
  const { followedCalendars, toggleFollow, rsvps, createdEvents } = useLumaStore();
  const isBhopalCity = mode === "bhopal";

  const [period, setPeriod] = useState("upcoming"); // "upcoming" | "past"
  const [selectedTag, setSelectedTag] = useState("All");
  const [selectedDay, setSelectedDay] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSubmitNote, setShowSubmitNote] = useState(false);

  const cal = CLAUDE_COMMUNITY_CALENDAR;
  const calSlug = isBhopalCity ? "bhopal" : cal.slug;
  const isFollowing = followedCalendars.includes(calSlug);

  const allEvents = useMemo(() => {
    const raw = [...createdEvents, ...Object.values(SAMPLE_EVENTS)];
    return raw.filter((ev) => {
      if (isBhopalCity) {
        return (ev.city || "").toLowerCase().includes("bhopal");
      }
      return (
        ev.calendarSlug === "claudecommunity" ||
        ev.presentedBy?.slug === "claudecommunity"
      );
    });
  }, [createdEvents, isBhopalCity]);

  const filteredEvents = useMemo(() => {
    return allEvents.filter((ev) => {
      if (period === "upcoming" && ev.isPast) return false;
      if (period === "past" && !ev.isPast) return false;
      if (
        selectedTag !== "All" &&
        !(ev.calendarTags || []).includes(selectedTag)
      ) {
        return false;
      }
      if (selectedDay && Number(ev.dateDay) !== selectedDay) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${ev.title} ${ev.city} ${ev.venue || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allEvents, period, selectedTag, selectedDay, searchQuery]);

  // Group events by date label
  const groupedByDate = useMemo(() => {
    const groups = [];
    const seen = new Map();
    for (const ev of filteredEvents) {
      const key = `${ev.dateMonth} ${ev.dateDay} · ${ev.dateLabel}`;
      if (!seen.has(key)) {
        const bucket = { key, evDate: ev.dateLabel, items: [] };
        seen.set(key, bucket);
        groups.push(bucket);
      }
      seen.get(key).items.push(ev);
    }
    return groups;
  }, [filteredEvents]);

  return (
    <div style={{ minHeight: "100vh", background: "#151515", color: "#fff" }}>
      <SubpageNav activeRoute="calendars" transparent />

      <main className="discover-container" style={{ maxWidth: 960, paddingTop: "1rem" }}>
        {/* Calendar Header Banner */}
        {isBhopalCity ? (
          <div
            className="flex-center spread"
            style={{
              padding: "1.5rem 0",
              borderBottom: "1px solid var(--divider-color)",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div className="flex-center" style={{ gap: "1rem" }}>
              <div
                className="city-badge"
                style={{ width: 64, height: 64, backgroundColor: "#d97757" }}
              >
                <img
                  src="https://images.lumacdn.com/discovery/newdelhi-icon.png"
                  alt="Bhopal"
                  style={{ width: 34, height: 34 }}
                />
              </div>
              <div>
                <h1 style={{ fontSize: "2rem", fontWeight: 600, margin: "0 0 4px" }}>
                  Bhopal
                </h1>
                <div style={{ fontSize: 14, color: "var(--tertiary-color-alpha)" }}>
                  Madhya Pradesh · Claude Community &amp; AI Builder Events
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggleFollow("bhopal")}
              className={`follow-pill ${isFollowing ? "following" : ""}`}
              style={{ height: 34, padding: "0 18px" }}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
          </div>
        ) : (
          <section>
            <div className="cal-banner-wrap">
              <img
                src={cal.bannerCover}
                alt="Claude Community Events"
                className="cal-banner-img"
              />
            </div>

            <div className="cal-avatar-overlap">
              <img
                src={cal.avatar}
                alt={cal.name}
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 16,
                  border: "4px solid #151515",
                  background: "#d97757",
                  objectFit: "cover",
                }}
              />
              <button
                type="button"
                onClick={() => toggleFollow(cal.slug)}
                style={{
                  height: 36,
                  padding: "0 18px",
                  borderRadius: 10,
                  border: "none",
                  backgroundColor: isFollowing
                    ? "rgba(255,255,255,0.12)"
                    : "#974a30",
                  color: "#ffffff",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            </div>

            <div style={{ marginTop: "1rem" }}>
              <h1 style={{ fontSize: "2rem", fontWeight: 600, margin: "0 0 6px" }}>
                {cal.name}
              </h1>
              <div
                className="flex-center"
                style={{
                  gap: "1rem",
                  fontSize: 13.5,
                  color: "rgba(255,255,255,0.62)",
                  flexWrap: "wrap",
                }}
              >
                <span className="flex-center" style={{ gap: 5 }}>
                  <Clock size={14} /> Times in GMT+5:30
                </span>
                <Link
                  to="/ai?k=t"
                  className="flex-center"
                  style={{ gap: 5, color: "rgba(255,255,255,0.8)" }}
                >
                  <Sparkles size={14} /> Featured in <strong>AI</strong>
                </Link>
              </div>
              <p
                style={{
                  fontSize: 14.5,
                  color: "rgba(255,255,255,0.82)",
                  margin: "10px 0 12px",
                  lineHeight: 1.5,
                  maxWidth: 740,
                }}
              >
                {cal.bio}{" "}
                <a
                  href={cal.bioUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#d97757" }}
                >
                  {cal.bioUrlLabel}
                </a>
              </p>

              <div
                className="flex-center"
                style={{ gap: "1rem", color: "rgba(255,255,255,0.55)" }}
              >
                <a href={cal.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <InstagramIcon />
                </a>
                <a href={cal.social.x} target="_blank" rel="noreferrer" aria-label="X">
                  <XIcon />
                </a>
                <a href={cal.social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                  <YouTubeIcon />
                </a>
                <a href={cal.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedInIcon />
                </a>
                <a href={cal.social.website} target="_blank" rel="noreferrer" aria-label="Website">
                  <GlobeIcon />
                </a>
              </div>
            </div>
          </section>
        )}

        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.08)",
            margin: "1.5rem 0",
          }}
        />

        {/* Events Header + Search + Tags */}
        <section>
          <div
            className="flex-center spread"
            style={{ marginBottom: "1rem", flexWrap: "wrap", gap: "0.75rem" }}
          >
            <h2 style={{ fontSize: "1.375rem", fontWeight: 600, margin: 0 }}>
              Events
            </h2>

            <div className="flex-center" style={{ gap: 8 }}>
              <div style={{ position: "relative" }}>
                <Search
                  size={14}
                  style={{
                    position: "absolute",
                    left: 10,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "rgba(255,255,255,0.4)",
                  }}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Bhopal, Build Day..."
                  className="luma-field-input"
                  style={{ paddingLeft: 30, height: 32, width: 210, fontSize: 13 }}
                />
              </div>

              <button
                type="button"
                onClick={() => setShowSubmitNote((v) => !v)}
                className="event-action-pill"
                style={{ height: 32 }}
              >
                <Plus size={14} /> Submit Event
              </button>
            </div>
          </div>

          {showSubmitNote && (
            <div
              className="create-row-card flex-center spread"
              style={{ marginBottom: "1rem", background: "rgba(217,119,87,0.1)" }}
            >
              <span style={{ fontSize: 13.5 }}>
                Want to host a local Claude Code Build Day or meetup in your city?
              </span>
              <Link
                to="/create"
                className="lux-button small primary solid round"
                style={{ padding: "0 12px" }}
              >
                Create &amp; Submit
              </Link>
            </div>
          )}

          <div className="cal-events-layout">
            {/* Left Events Timeline */}
            <div>
              <div
                className="flex-center"
                style={{ gap: 6, flexWrap: "wrap", marginBottom: "1.25rem" }}
              >
                {["All", "Build Day", "Claude Code", "Workshop", "Meetup", "Developers", "Everyone"].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className={`cal-tag-pill ${selectedTag === tag ? "active" : ""}`}
                    >
                      {tag}
                    </button>
                  )
                )}
                {selectedDay && (
                  <button
                    type="button"
                    onClick={() => setSelectedDay(null)}
                    className="cal-tag-pill active"
                  >
                    Dec {selectedDay} ×
                  </button>
                )}
              </div>

              {groupedByDate.length === 0 ? (
                <div
                  className="create-row-card"
                  style={{ color: "var(--tertiary-color-alpha)", fontSize: 14 }}
                >
                  No events match that filter.{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTag("All");
                      setSelectedDay(null);
                      setSearchQuery("");
                      setPeriod("upcoming");
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#d97757",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="flex-column" style={{ gap: "1.5rem" }}>
                  {groupedByDate.map((group) => (
                    <div key={group.key}>
                      <div
                        className="flex-center"
                        style={{
                          gap: 8,
                          fontSize: 14,
                          fontWeight: 500,
                          color: "rgba(255,255,255,0.72)",
                          marginBottom: "0.75rem",
                        }}
                      >
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#d97757",
                          }}
                        />
                        <span>{group.evDate}</span>
                      </div>

                      <div className="flex-column" style={{ gap: "0.75rem" }}>
                        {group.items.map((ev) => {
                          const userRsvp = rsvps[ev.slug];
                          return (
                            <Link
                              key={ev.slug}
                              to={`/${ev.slug}`}
                              className="cal-event-row-card"
                            >
                              <div style={{ minWidth: 0, flex: 1 }}>
                                <div
                                  style={{
                                    fontSize: 13.5,
                                    color: "rgba(255,255,255,0.62)",
                                    marginBottom: 4,
                                  }}
                                >
                                  {ev.timeLabel}
                                </div>
                                <div
                                  style={{
                                    fontSize: 17,
                                    fontWeight: 600,
                                    color: "#fff",
                                    marginBottom: 6,
                                  }}
                                >
                                  {ev.title}
                                </div>
                                <div
                                  className="flex-center"
                                  style={{
                                    gap: 6,
                                    fontSize: 13,
                                    color: "rgba(255,255,255,0.62)",
                                    marginBottom: 4,
                                  }}
                                >
                                  {ev.hosts?.[0]?.avatar && (
                                    <img
                                      src={ev.hosts[0].avatar}
                                      alt=""
                                      style={{
                                        width: 16,
                                        height: 16,
                                        borderRadius: "50%",
                                        objectFit: "cover",
                                      }}
                                    />
                                  )}
                                  <span>
                                    By{" "}
                                    {ev.hosts?.length
                                      ? ev.hosts.map((h) => h.name).join(" & ")
                                      : "Claude Community Events"}
                                  </span>
                                </div>
                                <div
                                  className="flex-center"
                                  style={{
                                    gap: 5,
                                    fontSize: 13,
                                    color: "rgba(255,255,255,0.55)",
                                  }}
                                >
                                  <MapPin size={13} />
                                  <span>
                                    {ev.venue === "Location Shown Upon Approval" ||
                                    ev.venue === "Register to See Address"
                                      ? ev.city
                                      : `${ev.venue} · ${ev.city}`}
                                  </span>
                                </div>

                                <div
                                  className="flex-center"
                                  style={{ gap: 6, marginTop: 10, flexWrap: "wrap" }}
                                >
                                  {(ev.calendarTags || []).map((t) => (
                                    <span
                                      key={t}
                                      style={{
                                        fontSize: 11.5,
                                        padding: "2px 8px",
                                        borderRadius: 6,
                                        background: "rgba(217,119,87,0.16)",
                                        color: "#ebb09c",
                                      }}
                                    >
                                      {t}
                                    </span>
                                  ))}
                                  {userRsvp && (
                                    <span
                                      className="flex-center"
                                      style={{
                                        gap: 4,
                                        fontSize: 11.5,
                                        padding: "2px 8px",
                                        borderRadius: 6,
                                        background: "rgba(82,204,113,0.16)",
                                        color: "#7ee296",
                                      }}
                                    >
                                      <Check size={11} />
                                      {userRsvp.status === "pending" ||
                                      userRsvp.status === "requested"
                                        ? "Pending Approval"
                                        : "Going"}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <img
                                src={ev.cover}
                                alt={ev.title}
                                style={{
                                  width: 112,
                                  height: 112,
                                  borderRadius: 10,
                                  objectFit: "cover",
                                  flexShrink: 0,
                                }}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Sidebar: Mini Calendar + Upcoming/Past + India/World Map */}
            <div className="flex-column" style={{ gap: "1rem" }}>
              <div className="create-row-card" style={{ padding: "1rem" }}>
                <div className="flex-center spread" style={{ marginBottom: 12 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>December</span>
                  <span
                    className="flex-center"
                    style={{ gap: 6, fontSize: 12, color: "rgba(255,255,255,0.5)" }}
                  >
                    <Calendar size={13} /> 2026
                  </span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    gap: 4,
                    textAlign: "center",
                    fontSize: 12,
                  }}
                >
                  {["M", "T", "W", "T", "F", "S", "S"].map((w, idx) => (
                    <div
                      key={idx}
                      style={{ color: "rgba(255,255,255,0.4)", paddingBottom: 4 }}
                    >
                      {w}
                    </div>
                  ))}
                  {MONTH_DAYS_DEC_2026.map((cell, idx) => {
                    const isSelected = !cell.muted && selectedDay === cell.d;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={cell.muted}
                        onClick={() =>
                          setSelectedDay((prev) => (prev === cell.d ? null : cell.d))
                        }
                        style={{
                          height: 30,
                          borderRadius: 7,
                          border: "none",
                          background: isSelected
                            ? "#d97757"
                            : cell.today
                            ? "rgba(217,119,87,0.22)"
                            : "transparent",
                          color: cell.muted
                            ? "rgba(255,255,255,0.22)"
                            : "#ffffff",
                          fontSize: 12.5,
                          fontWeight: cell.dot || isSelected ? 600 : 400,
                          cursor: cell.muted ? "default" : "pointer",
                          position: "relative",
                        }}
                      >
                        {cell.d}
                        {cell.dot && !isSelected && (
                          <span
                            style={{
                              position: "absolute",
                              bottom: 2,
                              left: "50%",
                              transform: "translateX(-50%)",
                              width: 4,
                              height: 4,
                              borderRadius: "50%",
                              background: "#d97757",
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div
                  className="pricing-toggle"
                  style={{ width: "100%", marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr" }}
                >
                  <button
                    type="button"
                    className={period === "upcoming" ? "active" : ""}
                    onClick={() => setPeriod("upcoming")}
                  >
                    Upcoming
                  </button>
                  <button
                    type="button"
                    className={period === "past" ? "active" : ""}
                    onClick={() => setPeriod("past")}
                  >
                    Past
                  </button>
                </div>
              </div>

              {/* Hub Map Summary Card */}
              <div className="create-row-card" style={{ padding: "1rem" }}>
                <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 6 }}>
                  {isBhopalCity ? "Bhopal Active Venues" : "Global Community Hubs"}
                </div>
                <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.58)", marginBottom: 10 }}>
                  Bhopal · New Delhi · Bengaluru · Mumbai · Kolkata · San Francisco · Tokyo
                </div>
                <Link
                  to="/claude-kfru"
                  className="lux-button small light solid"
                  style={{ width: "100%", borderRadius: 8, color: "#fff" }}
                >
                  Featured: Bhopal Build Day (18 Dec)
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LumaFooter />
    </div>
  );
}
