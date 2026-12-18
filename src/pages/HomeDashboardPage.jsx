import React from "react";
import { Link } from "react-router-dom";
import { Calendar, Plus, Sparkles } from "lucide-react";
import { GLOBAL_COMMUNITIES, SAMPLE_EVENTS } from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { LumaFooter } from "../components/LumaFooter";
import { SubpageNav } from "../components/SubpageNav";

export function HomeDashboardPage() {
  const { user, rsvps, createdEvents, followedCalendars } = useLumaStore();

  const allEventsMap = { ...SAMPLE_EVENTS };
  createdEvents.forEach((ev) => {
    allEventsMap[ev.slug] = ev;
  });

  const registeredEntries = Object.entries(rsvps).map(([slug, rec]) => ({
    event: allEventsMap[slug],
    record: rec,
  }));

  const followedItems = GLOBAL_COMMUNITIES.filter((c) =>
    followedCalendars.includes(c.slug)
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
      <SubpageNav activeRoute="events" />

      <main className="discover-container" style={{ maxWidth: 860 }}>
        <div className="flex-center spread" style={{ flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h1 style={{ fontSize: "2rem", fontWeight: 600, margin: "0 0 0.25rem" }}>
              {user ? `Welcome back, ${user.name}` : "Your Events"}
            </h1>
            <p style={{ margin: 0, color: "var(--tertiary-color-alpha)", fontSize: 14 }}>
              {user
                ? user.email
                : "Sign in to manage events you host and track your RSVPs."}
            </p>
          </div>

          <div className="flex-center" style={{ gap: "0.5rem" }}>
            <Link to="/create" className="lux-button small primary solid round" style={{ padding: "0 14px", height: 34 }}>
              <Plus size={15} /> Create Event
            </Link>
            <Link to="/discover" className="lux-button small light solid round" style={{ padding: "0 14px", height: 34, color: "#fff" }}>
              Discover
            </Link>
          </div>
        </div>

        {/* Hosted Events */}
        <section className="discover-section">
          <h2 className="discover-section-title">Hosting ({createdEvents.length})</h2>
          {createdEvents.length === 0 ? (
            <div
              className="create-row-card flex-center spread"
              style={{ padding: "1.25rem", color: "var(--tertiary-color-alpha)" }}
            >
              <div className="flex-center" style={{ gap: "0.75rem" }}>
                <Calendar size={18} />
                <span>You haven&apos;t created any events yet.</span>
              </div>
              <Link to="/create" className="lux-button small light solid round" style={{ color: "#fff" }}>
                Create One
              </Link>
            </div>
          ) : (
            <div className="flex-column" style={{ gap: "0.75rem" }}>
              {createdEvents.map((ev) => (
                <Link
                  key={ev.slug}
                  to={`/${ev.slug}`}
                  className="discover-cat-card spread"
                >
                  <div className="flex-center" style={{ gap: "1rem" }}>
                    <img
                      src={ev.cover}
                      alt=""
                      style={{ width: 56, height: 56, borderRadius: 8, objectFit: "cover" }}
                    />
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 16 }}>{ev.title}</div>
                      <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                        {ev.dateLabel} · {ev.timeLabel} · {ev.venue}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, color: "#fc8db4" }}>Host →</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Attending / Registered */}
        <section className="discover-section">
          <h2 className="discover-section-title">
            Going &amp; Requested ({registeredEntries.length})
          </h2>
          {registeredEntries.length === 0 ? (
            <div
              className="create-row-card flex-center spread"
              style={{ padding: "1.25rem", color: "var(--tertiary-color-alpha)" }}
            >
              <div className="flex-center" style={{ gap: "0.75rem" }}>
                <Sparkles size={18} />
                <span>No upcoming RSVPs yet. Explore local &amp; global events.</span>
              </div>
              <Link to="/discover" className="lux-button small light solid round" style={{ color: "#fff" }}>
                Explore
              </Link>
            </div>
          ) : (
            <div className="flex-column" style={{ gap: "0.75rem" }}>
              {registeredEntries.map(({ event, record }) =>
                event ? (
                  <Link
                    key={event.slug}
                    to={`/${event.slug}`}
                    className="discover-cat-card spread"
                  >
                    <div className="flex-center" style={{ gap: "1rem" }}>
                      <img
                        src={event.cover}
                        alt=""
                        style={{ width: 56, height: 56, borderRadius: 8, objectFit: "cover" }}
                      />
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 16 }}>{event.title}</div>
                        <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                          {event.dateLabel} · {event.venue}
                          {record.ticketLabel ? ` · ${record.ticketLabel}` : ""}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 500,
                        padding: "4px 10px",
                        borderRadius: 100,
                        background:
                          record.status === "requested" || record.status === "pending"
                            ? "rgba(217, 119, 87, 0.2)"
                            : "rgba(82, 204, 113, 0.16)",
                        color:
                          record.status === "requested" || record.status === "pending"
                            ? "#f0997b"
                            : "#52cc71",
                      }}
                    >
                      {record.status === "requested" || record.status === "pending"
                        ? "Pending Approval"
                        : record.status === "approved" || record.status === "going"
                        ? "Going"
                        : record.status}
                    </span>
                  </Link>
                ) : null
              )}
            </div>
          )}
        </section>

        {/* Followed Calendars */}
        {followedItems.length > 0 && (
          <section className="discover-section">
            <h2 className="discover-section-title">
              Followed Calendars ({followedItems.length})
            </h2>
            <div className="discover-cal-grid">
              {followedItems.map((cal) => (
                <Link
                  key={cal.slug}
                  to={`/${cal.slug}?k=c`}
                  className="discover-cal-card"
                >
                  <img
                    src={cal.avatar}
                    alt={cal.name}
                    style={{ width: 42, height: 42, borderRadius: 8, marginBottom: 8 }}
                  />
                  <div style={{ fontWeight: 500, fontSize: 15 }}>{cal.name}</div>
                  <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                    {cal.subscribers}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <LumaFooter />
    </div>
  );
}
