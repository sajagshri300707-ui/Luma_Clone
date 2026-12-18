import React from "react";
import { Link } from "react-router-dom";
import {
  InstagramIcon,
  LumaWordmark,
  MailIcon,
  SparkleIcon,
  XIcon,
} from "./LumaIcons";

export function LumaFooter() {
  return (
    <footer className="luma-footer">
      <div className="luma-footer-inner">
        <div className="luma-footer-content">
          <div className="luma-footer-links">
            <Link to="/" aria-label="Luma Home" className="logo">
              <LumaWordmark width={44} />
            </Link>
            <Link to="/discover">Discover</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/app">App</Link>
            <Link to="/help">Help</Link>
          </div>
          <div className="luma-footer-icons">
            <a
              href="https://www.instagram.com/luma_hq/"
              target="_blank"
              rel="noreferrer"
              aria-label="Luma on Instagram"
              className="flex-center"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://x.com/LumaHQ"
              target="_blank"
              rel="noreferrer"
              aria-label="Luma on X"
              className="flex-center"
            >
              <XIcon />
            </a>
            <a
              href="mailto:support@luma.com"
              aria-label="Contact Us"
              className="flex-center"
            >
              <MailIcon />
            </a>
          </div>
        </div>
        <div className="luma-footer-secondary">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/security">Security</Link>
          <Link to="/dmca">DMCA</Link>
        </div>
      </div>
    </footer>
  );
}

export function CompactDiscoverFooter() {
  return (
    <footer className="compact-footer">
      <div className="flex-center" style={{ gap: "1rem", flexWrap: "wrap" }}>
        <Link
          to="/"
          aria-label="Luma Home"
          className="flex-center"
          style={{ color: "rgba(255,255,255,0.64)" }}
        >
          <span style={{ width: 14, height: 14, display: "inline-flex" }}>
            <SparkleIcon />
          </span>
        </Link>
        <Link to="/discover">Discover</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/help">Help</Link>
      </div>
      <div className="flex-center" style={{ gap: "0.75rem" }}>
        <a
          href="https://www.instagram.com/luma_hq/"
          target="_blank"
          rel="noreferrer"
          aria-label="Luma on Instagram"
          style={{ padding: 6, display: "inline-flex" }}
        >
          <InstagramIcon />
        </a>
        <a
          href="https://x.com/LumaHQ"
          target="_blank"
          rel="noreferrer"
          aria-label="Luma on X"
          style={{ padding: 6, display: "inline-flex" }}
        >
          <XIcon />
        </a>
        <a
          href="mailto:support@luma.com"
          aria-label="Contact Us"
          style={{ padding: 6, display: "inline-flex" }}
        >
          <MailIcon />
        </a>
        <Link
          to="/app"
          className="lux-button small round"
          style={{
            border: "1px solid rgba(255,255,255,0.16)",
            color: "rgba(255,255,255,0.8)",
            padding: "5px 12px",
            height: 28,
            fontSize: 13,
          }}
        >
          Get the App
        </Link>
      </div>
    </footer>
  );
}
