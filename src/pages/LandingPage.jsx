import React from "react";
import { Link } from "react-router-dom";
import {
  CATEGORIES,
  GLOBAL_COMMUNITIES,
  UPCOMING_MAJOR_EVENTS,
} from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { AccountMenu } from "../components/AccountMenu";
import { DotMatrixCanvas } from "../components/DotMatrixCanvas";
import { GlowCard } from "../components/GlowCard";
import { HeroStage } from "../components/HeroStage";
import { LumaFooter } from "../components/LumaFooter";
import { SparkleIcon } from "../components/LumaIcons";

export function LandingPage() {
  const { user } = useLumaStore();

  return (
    <div className="landing-page-wrapper">
      <a href="#main-content" className="skip-to-content">
        Skip to Content
      </a>

      {/* Landing Top Nav */}
      <header className="landing-topnav flex-center spread full-width">
        <div className="logo" aria-hidden="true">
          <SparkleIcon />
        </div>
        {user ? (
          <div className="flex-center" style={{ gap: "1rem" }}>
            <Link to="/home" className="subpage-nav-link">
              Events
            </Link>
            <Link to="/claudecommunity" className="subpage-nav-link">
              Calendars
            </Link>
            <Link to="/create" className="subpage-nav-link">
              Create Event
            </Link>
            <AccountMenu />
          </div>
        ) : (
          <Link
            to="/signin?next=%2Fhome"
            className="lux-button small light solid landing-signin round"
          >
            Sign In
          </Link>
        )}
      </header>

      <main id="main-content">
        {/* Hero + Floating 3D Cards */}
        <HeroStage />

        {/* Directory Sections */}
        <div className="landing-sections-wrapper">
          <div className="landing-sections-inner">
            {/* Section 2: Upcoming Major Events */}
            <section>
              <h2 className="section-title">Upcoming Major Events</h2>

              {/* Desktop 4-col GlowCards */}
              <div className="major-events-grid">
                {UPCOMING_MAJOR_EVENTS.map((ev) => (
                  <GlowCard
                    key={ev.slug}
                    to={`/${ev.slug}?k=c`}
                    className="full-height"
                    cardAccent={ev.cardAccent}
                    glowStart={ev.glowStart}
                    glowEnd={ev.glowEnd}
                  >
                    <div className="major-event-card-inner">
                      <img
                        src={ev.avatar}
                        alt={`Avatar for ${ev.title}`}
                        className="major-event-avatar"
                        width={40}
                        height={40}
                      />
                      <div className="major-event-meta">
                        <div className="major-event-title">{ev.title}</div>
                        <div className="major-event-sub">
                          {ev.dateRange} · {ev.city}
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                ))}
              </div>

              {/* Mobile Stacked List (<= 650px) */}
              <div className="major-events-mobile-list">
                {UPCOMING_MAJOR_EVENTS.map((ev) => (
                  <Link
                    key={ev.slug}
                    to={`/${ev.slug}?k=c`}
                    className="major-events-mobile-row"
                  >
                    <img
                      src={ev.avatar}
                      alt={`Avatar for ${ev.title}`}
                      className="major-event-avatar"
                      width={40}
                      height={40}
                    />
                    <div className="major-event-meta">
                      <div className="major-event-title">{ev.title}</div>
                      <div className="major-event-sub">
                        {ev.dateRange} · {ev.city}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 3: Explore Global Communities */}
            <section>
              <h2 className="section-title">Explore Global Communities</h2>
              <div className="communities-grid">
                {GLOBAL_COMMUNITIES.map((cal) => (
                  <GlowCard
                    key={cal.slug}
                    to={`/${cal.slug}?k=c`}
                    className="full-height"
                    glowStart="#d4d4d4"
                    glowEnd="#d4d4d4"
                  >
                    <div className="community-card-inner">
                      <img
                        src={cal.avatar}
                        alt={`Avatar for ${cal.name}`}
                        className="community-avatar"
                        width={48}
                        height={48}
                      />
                      <div className="community-title">{cal.name}</div>
                      <p className="community-desc">{cal.description}</p>
                    </div>
                  </GlowCard>
                ))}
              </div>
            </section>

            {/* Section 4: Browse by Category */}
            <section>
              <h2 className="section-title">Browse by Category</h2>
              <div className="categories-grid">
                {CATEGORIES.map((cat) => (
                  <GlowCard
                    key={cat.slug}
                    to={`/${cat.slug}?k=t`}
                    className="landing-category"
                    cardAccent={cat.cardAccent}
                    glowStart={cat.glow}
                    glowEnd={cat.glow}
                  >
                    <div className="landing-category-inner">
                      <img
                        src={cat.icon}
                        alt=""
                        className="landing-category-icon"
                        width={40}
                        height={40}
                      />
                      <div className="landing-category-label">{cat.name}</div>
                    </div>
                  </GlowCard>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Bottom CTA + Dot-Matrix Canvas + Full Footer */}
      <div className="landing-footer">
        <DotMatrixCanvas />
        <div className="landing-footer-cta">
          <h3 className="fw-medium text-balance">
            Your next unforgettable memory awaits.
          </h3>
          <div className="cta-buttons">
            <Link to="/discover" className="lux-button medium primary outline round">
              Discover Events
            </Link>
            <Link to="/app" className="lux-button medium light solid round">
              Get the App
            </Link>
          </div>
        </div>
        <LumaFooter />
      </div>
    </div>
  );
}
