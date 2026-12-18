import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarsNavIcon,
  DiscoverNavIcon,
  EventsNavIcon,
  LumaWordmark,
  SparkleIcon,
} from "./LumaIcons";
import { AccountMenu } from "./AccountMenu";
import { useLumaStore } from "../context/LumaStoreContext";

function formatLocalTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const mins = String(now.getMinutes()).padStart(2, "0");
  const offsetMin = -now.getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "-";
  const absMin = Math.abs(offsetMin);
  const offH = Math.floor(absMin / 60);
  const offM = absMin % 60;
  const tz =
    offM === 0
      ? `GMT${sign}${offH}`
      : `GMT${sign}${offH}:${String(offM).padStart(2, "0")}`;
  return `${hours}:${mins} ${tz}`;
}

export function SubpageNav({ activeRoute, transparent = false }) {
  const [timeStr, setTimeStr] = useState(() => formatLocalTime());
  const { user } = useLumaStore();

  useEffect(() => {
    const id = window.setInterval(() => setTimeStr(formatLocalTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header
      className="subpage-nav"
      style={
        transparent
          ? {
              backgroundColor: "transparent",
              backdropFilter: "none",
              WebkitBackdropFilter: "none",
            }
          : undefined
      }
    >
      <div className="subpage-nav-left">
        {user ? (
          <>
            <Link
              to="/"
              aria-label="Luma Home"
              className="subpage-nav-wordmark"
              style={{ width: 18, height: 18 }}
            >
              <SparkleIcon />
            </Link>
            <nav className="subpage-nav-center" aria-label="Main navigation">
              <Link
                to="/home"
                className={`subpage-nav-item ${activeRoute === "events" ? "active" : ""}`}
              >
                <EventsNavIcon />
                <span>Events</span>
              </Link>
              <Link
                to="/claudecommunity"
                className={`subpage-nav-item ${activeRoute === "calendars" ? "active" : ""}`}
              >
                <CalendarsNavIcon />
                <span>Calendars</span>
              </Link>
              <Link
                to="/discover"
                className={`subpage-nav-item ${activeRoute === "discover" ? "active" : ""}`}
              >
                <DiscoverNavIcon />
                <span>Discover</span>
              </Link>
            </nav>
          </>
        ) : (
          <Link to="/" aria-label="Luma Home" className="subpage-nav-wordmark">
            <LumaWordmark width={44} />
          </Link>
        )}
      </div>

      <nav className="subpage-nav-right">
        <span className="subpage-nav-time">{timeStr}</span>
        {user ? (
          <>
            <Link
              to="/create"
              className={`subpage-nav-link ${activeRoute === "create" ? "active" : ""}`}
            >
              Create Event
            </Link>
            <AccountMenu />
          </>
        ) : (
          <>
            <Link
              to="/discover"
              className={`subpage-nav-link ${activeRoute === "discover" ? "active" : ""}`}
            >
              Discover Events
            </Link>
            <Link
              to="/signin?next=%2Fhome"
              className="lux-button small light solid round"
            >
              Sign In
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
