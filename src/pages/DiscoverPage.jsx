import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import {
  CATEGORIES,
  CITIES_BY_REGION,
  CLAUDE_COMMUNITY_CALENDAR,
  CONTINENTS,
  GLOBAL_COMMUNITIES,
  SAMPLE_EVENTS,
} from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { CompactDiscoverFooter } from "../components/LumaFooter";
import { SubpageNav } from "../components/SubpageNav";

export function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRegion = searchParams.get("continent");
  const validInitial = CONTINENTS.some((c) => c.id === initialRegion)
    ? initialRegion
    : "apac";
  const [activeRegion, setActiveRegion] = useState(validInitial);
  const [searchQuery, setSearchQuery] = useState("");
  const { followedCalendars, toggleFollow } = useLumaStore();

  const bhopalEvents = useMemo(
    () =>
      Object.values(SAMPLE_EVENTS).filter(
        (ev) => !ev.isPast && ev.city?.toLowerCase().includes("bhopal")
      ),
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return Object.values(SAMPLE_EVENTS).filter((ev) =>
      `${ev.title} ${ev.city} ${ev.venue}`.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSelectRegion = (id) => {
    setActiveRegion(id);
    setSearchParams({ continent: id }, { replace: true });
  };

  const cities = CITIES_BY_REGION[activeRegion] || CITIES_BY_REGION.apac;

  return (
    <div className="discover-page">
      <SubpageNav activeRoute="discover" transparent />

      <main className="discover-container">
        <section className="discover-hero">
          <div className="flex-center spread" style={{ flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h1>Discover Events</h1>
              <p className="text-pretty">
                Explore popular events near you, browse by category, or check out some
                of the great community calendars.
              </p>
            </div>
            <div style={{ position: "relative" }}>
              <Search
                size={15}
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.45)",
                }}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Claude, Bhopal, AI..."
                className="luma-field-input"
                style={{ paddingLeft: 34, width: 240, borderRadius: 100 }}
              />
            </div>
          </div>

          {searchResults.length > 0 && (
            <div className="flex-column" style={{ gap: "0.65rem", marginTop: "1.5rem" }}>
              {searchResults.map((ev) => (
                <Link key={ev.slug} to={`/${ev.slug}`} className="discover-cat-card spread">
                  <div className="flex-center" style={{ gap: "0.875rem" }}>
                    <img
                      src={ev.cover}
                      alt={ev.title}
                      style={{ width: 52, height: 52, borderRadius: 8, objectFit: "cover" }}
                    />
                    <div>
                      <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                        {ev.dateLabel} · {ev.timeLabel}
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 500, color: "#fff" }}>
                        {ev.title}
                      </div>
                      <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                        {ev.city}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, color: "#d97757" }}>View →</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Upcoming Claude Bhopal Spotlight */}
        <section className="discover-section">
          <div className="flex-center spread" style={{ marginBottom: "1rem" }}>
            <h2 className="discover-section-title" style={{ margin: 0 }}>
              Featured · Bhopal &amp; Claude Community
            </h2>
            <Link to="/claudecommunity" style={{ fontSize: 13.5, color: "#d97757" }}>
              View Calendar →
            </Link>
          </div>
          <div className="discover-cal-grid">
            {bhopalEvents.slice(0, 6).map((ev) => (
              <Link
                key={ev.slug}
                to={`/${ev.slug}`}
                className="discover-cal-card"
              >
                <div className="flex-center" style={{ gap: "0.75rem", marginBottom: 8 }}>
                  <img
                    src={ev.cover}
                    alt={ev.title}
                    style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover" }}
                  />
                  <div>
                    <div style={{ fontSize: 12, color: "#e5997d", fontWeight: 500 }}>
                      {ev.dateLabel} · {ev.timeLabel}
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 500, color: "#fff" }}>
                      {ev.title}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                  Hosted by {ev.hosts?.[0]?.name || "Claude Community"} · {ev.city}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Browse by Category */}
        <section className="discover-section">
          <h2 className="discover-section-title">Browse by Category</h2>
          <div className="discover-cat-grid">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/${cat.slug}?k=t`}
                className="discover-cat-card"
              >
                <img src={cat.icon} alt="" width={32} height={32} />
                <div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: "#fff" }}>
                    {cat.name}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--tertiary-color-alpha)",
                      marginTop: 1,
                    }}
                  >
                    {cat.eventCount}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Calendars */}
        <section className="discover-section">
          <h2 className="discover-section-title">Featured Calendars</h2>
          <div className="discover-cal-grid">
            {[
              {
                slug: CLAUDE_COMMUNITY_CALENDAR.slug,
                name: CLAUDE_COMMUNITY_CALENDAR.name,
                avatar: CLAUDE_COMMUNITY_CALENDAR.avatarSmall,
                description: CLAUDE_COMMUNITY_CALENDAR.bio,
              },
              ...GLOBAL_COMMUNITIES,
            ].map((cal) => {
              const isFollowing = followedCalendars.includes(cal.slug);
              return (
                <Link
                  key={cal.slug}
                  to={`/${cal.slug}?k=c`}
                  className="discover-cal-card"
                >
                  <div className="discover-cal-top">
                    <img
                      src={cal.avatar}
                      alt={cal.name}
                      width={48}
                      height={48}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFollow(cal.slug);
                      }}
                      className={`follow-pill ${isFollowing ? "following" : ""}`}
                    >
                      {isFollowing ? "Following" : "Follow"}
                    </button>
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#fff",
                      marginBottom: 4,
                    }}
                  >
                    {cal.name}
                  </div>
                  <p className="community-desc">{cal.description}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Explore Local Events */}
        <section className="discover-section">
          <h2 className="discover-section-title">Explore Local Events</h2>

          <div className="continent-tabs" role="tablist" aria-label="Regions">
            {CONTINENTS.map((reg) => (
              <button
                key={reg.id}
                type="button"
                role="tab"
                aria-selected={activeRegion === reg.id}
                onClick={() => handleSelectRegion(reg.id)}
                className={`continent-tab ${
                  activeRegion === reg.id ? "active" : ""
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>

          <div className="cities-grid">
            {cities.map((city) => (
              <Link
                key={city.slug}
                to={`/${city.slug}?k=p`}
                className="city-row"
              >
                <div
                  className="city-badge"
                  style={{ backgroundColor: city.color }}
                >
                  <img src={city.icon} alt="" width={24} height={24} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#fff",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {city.name}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--tertiary-color-alpha)",
                    }}
                  >
                    {city.eventCount}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <CompactDiscoverFooter />
    </div>
  );
}
