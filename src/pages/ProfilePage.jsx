import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { Calendar, CheckCircle2, MapPin, Settings, Users } from "lucide-react";
import { HOST_PROFILES, SAMPLE_EVENTS } from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { LumaFaceAvatar, XIcon, LinkedInIcon } from "../components/LumaIcons";
import { LumaFooter } from "../components/LumaFooter";
import { SubpageNav } from "../components/SubpageNav";

export function ProfilePage() {
  const { handle } = useParams();
  const { user, rsvps, createdEvents } = useLumaStore();

  const knownHost = useMemo(() => {
    if (!handle) return null;
    return HOST_PROFILES[handle.toLowerCase()] || null;
  }, [handle]);

  const isOwnProfile = !handle || (user && user.handle === handle.toLowerCase());
  const profile = knownHost
    ? { ...knownHost, isHostProfile: true }
    : user
    ? {
        name: user.name,
        handle: user.handle,
        email: user.email,
        bio: user.bio || "Attending & hosting events on Luma.",
        joinedAt: user.joinedAt || "December 2026",
        avatarPalette: user.avatarPalette || "classic",
        statsHosted: createdEvents.length,
        statsAttended: Object.keys(rsvps).length,
      }
    : null;

  const allEvents = useMemo(
    () => [...createdEvents, ...Object.values(SAMPLE_EVENTS)],
    [createdEvents]
  );

  const hostedList = useMemo(() => {
    if (knownHost) {
      return allEvents.filter((ev) =>
        ev.hosts?.some((h) => h.name.toLowerCase() === knownHost.name.toLowerCase())
      );
    }
    return createdEvents;
  }, [allEvents, createdEvents, knownHost]);

  const attendingList = useMemo(() => {
    if (knownHost) return [];
    return Object.entries(rsvps)
      .map(([slug, rec]) => ({
        event: allEvents.find((e) => e.slug === slug),
        rec,
      }))
      .filter((x) => Boolean(x.event));
  }, [allEvents, knownHost, rsvps]);

  if (!profile) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
        <SubpageNav />
        <main className="discover-container text-center" style={{ paddingTop: "5rem" }}>
          <LumaFaceAvatar size={64} style={{ margin: "0 auto 1rem" }} />
          <h1 style={{ fontSize: "1.75rem", fontWeight: 600, margin: "0 0 0.5rem" }}>
            Sign in to view your profile
          </h1>
          <p style={{ color: "var(--tertiary-color-alpha)", marginBottom: "1.5rem" }}>
            Create your Luma identity, manage your RSVPs, and customise your avatar.
          </p>
          <Link to="/signin?next=%2Fprofile" className="lux-button medium primary solid round">
            Sign In
          </Link>
        </main>
        <LumaFooter />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
      <SubpageNav />

      <main className="discover-container" style={{ maxWidth: 780 }}>
        {/* Header Card */}
        <div
          className="flex-center spread"
          style={{
            paddingBottom: "1.75rem",
            borderBottom: "1px solid var(--divider-color)",
            flexWrap: "wrap",
            gap: "1.25rem",
          }}
        >
          <div className="flex-center" style={{ gap: "1.25rem" }}>
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              />
            ) : (
              <LumaFaceAvatar size={84} palette={profile.avatarPalette || "classic"} />
            )}

            <div>
              <h1 style={{ fontSize: "1.875rem", fontWeight: 600, margin: "0 0 4px" }}>
                {profile.name}
              </h1>
              <div style={{ fontSize: 14, color: "var(--tertiary-color-alpha)" }}>
                @{profile.handle} · Joined {profile.joinedAt}
              </div>
              {profile.bio && (
                <p
                  style={{
                    fontSize: 14.5,
                    color: "var(--secondary-color-alpha)",
                    margin: "8px 0 0",
                    maxWidth: 460,
                  }}
                >
                  {profile.bio}
                </p>
              )}

              <div
                className="flex-center"
                style={{
                  gap: "1rem",
                  marginTop: 10,
                  fontSize: 13.5,
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                <span className="flex-center" style={{ gap: 5 }}>
                  <Calendar size={14} />
                  <strong>{profile.statsHosted}</strong> Hosted
                </span>
                <span className="flex-center" style={{ gap: 5 }}>
                  <Users size={14} />
                  <strong>{profile.statsAttended}</strong> Attended
                </span>
                {profile.xUrl && (
                  <a
                    href={profile.xUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X profile"
                    style={{ color: "rgba(255,255,255,0.65)" }}
                  >
                    <XIcon />
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    style={{ color: "rgba(255,255,255,0.65)" }}
                  >
                    <LinkedInIcon />
                  </a>
                )}
              </div>
            </div>
          </div>

          {isOwnProfile && user && (
            <Link
              to="/settings"
              className="lux-button small light solid round"
              style={{ color: "#fff", gap: 6, padding: "0 14px", height: 34 }}
            >
              <Settings size={14} /> Edit Profile
            </Link>
          )}
        </div>

        {/* Hosting Section */}
        <section className="discover-section">
          <h2 className="discover-section-title">
            {knownHost ? `Hosting (${hostedList.length})` : `Events Hosting (${hostedList.length})`}
          </h2>
          {hostedList.length === 0 ? (
            <div
              className="create-row-card"
              style={{ color: "var(--tertiary-color-alpha)", fontSize: 14 }}
            >
              No hosted events yet.
            </div>
          ) : (
            <div className="flex-column" style={{ gap: "0.75rem" }}>
              {hostedList.map((ev) => (
                <Link
                  key={ev.slug}
                  to={`/${ev.slug}`}
                  className="discover-cat-card spread"
                >
                  <div className="flex-center" style={{ gap: "1rem" }}>
                    <img
                      src={ev.cover}
                      alt={ev.title}
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 10,
                        objectFit: "cover",
                      }}
                    />
                    <div>
                      <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                        {ev.dateLabel} · {ev.timeLabel}
                      </div>
                      <div style={{ fontSize: 15.5, fontWeight: 500, margin: "2px 0" }}>
                        {ev.title}
                      </div>
                      <div
                        className="flex-center"
                        style={{ gap: 4, fontSize: 13, color: "var(--tertiary-color-alpha)" }}
                      >
                        <MapPin size={12} /> {ev.city}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, color: "#d97757" }}>View →</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Attending Section for Signed-in User */}
        {!knownHost && (
          <section className="discover-section">
            <h2 className="discover-section-title">
              Registered &amp; Attended ({attendingList.length})
            </h2>
            {attendingList.length === 0 ? (
              <div
                className="create-row-card flex-center spread"
                style={{ color: "var(--tertiary-color-alpha)", fontSize: 14 }}
              >
                <span>You haven&apos;t registered for any events yet.</span>
                <Link to="/claude-kfru" className="lux-button small light solid round" style={{ color: "#fff" }}>
                  Explore Bhopal Build Day
                </Link>
              </div>
            ) : (
              <div className="flex-column" style={{ gap: "0.75rem" }}>
                {attendingList.map(({ event, rec }) => (
                  <Link
                    key={event.slug}
                    to={`/${event.slug}`}
                    className="discover-cat-card spread"
                  >
                    <div className="flex-center" style={{ gap: "1rem" }}>
                      <img
                        src={event.cover}
                        alt={event.title}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 10,
                          objectFit: "cover",
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                          {event.dateLabel} · {event.timeLabel}
                        </div>
                        <div style={{ fontSize: 15.5, fontWeight: 500, margin: "2px 0" }}>
                          {event.title}
                        </div>
                        <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                          {event.city}
                        </div>
                      </div>
                    </div>
                    <span
                      className="flex-center"
                      style={{
                        gap: 5,
                        fontSize: 12.5,
                        fontWeight: 500,
                        padding: "4px 10px",
                        borderRadius: 100,
                        background:
                          rec.status === "requested" || rec.status === "pending"
                            ? "rgba(217, 119, 87, 0.18)"
                            : "rgba(82, 204, 113, 0.16)",
                        color:
                          rec.status === "requested" || rec.status === "pending"
                            ? "#f0997b"
                            : "#52cc71",
                      }}
                    >
                      <CheckCircle2 size={13} />
                      {rec.status === "requested" || rec.status === "pending"
                        ? "Pending Approval"
                        : "Going"}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <LumaFooter />
    </div>
  );
}
