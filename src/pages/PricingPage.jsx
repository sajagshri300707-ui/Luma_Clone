import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Gem, Send } from "lucide-react";
import {
  ENTERPRISE_MARQUEE_ITEMS,
  PRICING_ADDONS,
  PRICING_FREE_FEATURES,
  PRICING_PLUS_FEATURES,
} from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { LumaFooter } from "../components/LumaFooter";
import { SubpageNav } from "../components/SubpageNav";

function SolidCheckIcon({ color = "rgba(255,255,255,0.58)" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      style={{ flexShrink: 0, marginTop: 3 }}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7" fill={color} />
      <path
        d="M5.2 8.2L7.1 10.1L10.9 6.1"
        stroke="#1b1b1d"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FREE_GROUPS = [
  PRICING_FREE_FEATURES.slice(0, 5),
  PRICING_FREE_FEATURES.slice(5, 9),
  PRICING_FREE_FEATURES.slice(9, 14),
];

const PLUS_GROUPS = [
  PRICING_PLUS_FEATURES.slice(0, 7),
  PRICING_PLUS_FEATURES.slice(7, 9),
  PRICING_PLUS_FEATURES.slice(9, 11),
];

export function PricingPage() {
  const [billing, setBilling] = useState("annual");
  const { user } = useLumaStore();

  return (
    <div className="pricing-page">
      <SubpageNav activeRoute="pricing" />

      <main className="pricing-container">
        <div className="text-center">
          <h1
            style={{
              fontSize: "2.75rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              margin: "0 0 0.75rem",
            }}
          >
            Pricing
          </h1>
          <p
            className="text-pretty"
            style={{
              fontSize: "1rem",
              color: "var(--tertiary-color-alpha)",
              maxWidth: 520,
              margin: "0 auto 1.5rem",
            }}
          >
            Use Luma for free with unlimited events and guests. Upgrade for more
            invitations, 0% platform fee, and more.
          </p>

          <div className="pricing-toggle" role="radiogroup" aria-label="Billing interval">
            <button
              type="button"
              role="radio"
              aria-checked={billing === "monthly"}
              className={billing === "monthly" ? "active" : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={billing === "annual"}
              className={billing === "annual" ? "active" : ""}
              onClick={() => setBilling("annual")}
            >
              Annual
            </button>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="pricing-cards">
          {/* Free Plan */}
          <div className="pricing-card">
            <div style={{ fontSize: 14, fontWeight: 500, color: "#fff" }}>
              Luma
            </div>
            <div
              style={{
                fontSize: "2.25rem",
                fontWeight: 600,
                marginTop: 6,
                lineHeight: 1.15,
              }}
            >
              Free
            </div>
            <div
              style={{
                fontSize: 14,
                color: "var(--tertiary-color-alpha)",
                marginBottom: "1.25rem",
              }}
            >
              Free, forever
            </div>

            <Link
              to="/create"
              className="lux-button medium primary solid"
              style={{ width: "100%", borderRadius: 10 }}
            >
              Get Started
            </Link>

            <div
              style={{
                fontSize: 13,
                color: "var(--tertiary-color-alpha)",
                margin: "1.25rem 0 0.75rem",
              }}
            >
              Use Luma for free with:
            </div>

            <div className="flex-column" style={{ gap: "1.15rem" }}>
              {FREE_GROUPS.map((group, gIdx) => (
                <ul
                  key={gIdx}
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                    fontSize: 14,
                    color: "var(--secondary-color-alpha)",
                  }}
                >
                  {group.map((feat) => (
                    <li
                      key={feat}
                      style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}
                    >
                      <SolidCheckIcon />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* Luma Plus Plan */}
          <div className="pricing-card">
            <div style={{ fontSize: 14, fontWeight: 500, color: "#f55790" }}>
              Luma Plus
            </div>
            <div
              className="flex-center"
              style={{ gap: "0.625rem", marginTop: 6, lineHeight: 1.15 }}
            >
              <span style={{ fontSize: "2.25rem", fontWeight: 600 }}>
                {billing === "annual" ? "US$59" : "US$69"}
              </span>
              {billing === "annual" && (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    padding: "2px 8px",
                    borderRadius: 6,
                    background: "rgba(245, 87, 144, 0.16)",
                    color: "#fc8db4",
                  }}
                >
                  Save 14%
                </span>
              )}
            </div>
            <div
              style={{
                fontSize: 14,
                color: "var(--tertiary-color-alpha)",
                marginBottom: "1.25rem",
              }}
            >
              {billing === "annual"
                ? "Per month, billed annually"
                : "Per month, billed monthly"}
            </div>

            <Link
              to={user ? "/home?plan=plus" : "/signin?next=%2Fhome"}
              className="lux-button medium"
              style={{
                width: "100%",
                borderRadius: 10,
                backgroundColor: "#d94379",
                color: "#ffffff",
              }}
            >
              Get Luma Plus
            </Link>

            <div
              style={{
                fontSize: 13,
                color: "var(--tertiary-color-alpha)",
                margin: "1.25rem 0 0.75rem",
              }}
            >
              Everything in the free plan, plus:
            </div>

            <div className="flex-column" style={{ gap: "1.15rem" }}>
              {PLUS_GROUPS.map((group, gIdx) => (
                <ul
                  key={gIdx}
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                    fontSize: 14,
                    color: "var(--secondary-color-alpha)",
                  }}
                >
                  {group.map((feat) => {
                    const isApi = feat === "API access";
                    return (
                      <li
                        key={feat}
                        style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}
                      >
                        <SolidCheckIcon color={isApi ? "#f55790" : "rgba(255,255,255,0.58)"} />
                        {isApi ? (
                          <Link
                            to="/help"
                            style={{
                              color: "#fc8db4",
                              textDecoration: "underline",
                              textUnderlineOffset: 3,
                              textDecorationColor: "rgba(252,141,180,0.45)",
                            }}
                          >
                            {feat}
                          </Link>
                        ) : (
                          <span>{feat}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <p
          style={{
            fontSize: 12,
            color: "var(--tertiary-color-alpha)",
            marginTop: "1rem",
            lineHeight: 1.6,
          }}
        >
          Luma Plus prices are in US dollars.
          <br />
          Stripe, our payment processor, charges a credit card fee (typically 2.9%
          + 30 cents). The platform fee is on top of the Stripe fee.
        </p>

        {/* Add-Ons Card */}
        <div className="pricing-box pricing-addons-grid">
          <div className="flex-column spread" style={{ gap: "1rem" }}>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <Send
                size={18}
                color="rgba(255,255,255,0.5)"
                style={{ marginTop: 3, flexShrink: 0 }}
              />
              <div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>Add-Ons</div>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--tertiary-color-alpha)",
                    margin: "0.35rem 0 0",
                  }}
                >
                  Luma Plus comes with 5,000 invitation and newsletter sends per
                  week. Need even more? We&apos;ve got you covered.
                </p>
              </div>
            </div>
            <div style={{ fontSize: 12, color: "var(--tertiary-color-alpha)" }}>
              You can always send unlimited blasts to event guests.
            </div>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: 12,
              padding: "0.875rem 1rem",
            }}
          >
            <div
              className="flex-center spread"
              style={{
                fontSize: 12,
                color: "var(--tertiary-color-alpha)",
                marginBottom: "0.625rem",
              }}
            >
              <span>Weekly Sends</span>
              <span>Price</span>
            </div>
            <div className="flex-column" style={{ gap: "0.45rem", fontSize: 14 }}>
              {PRICING_ADDONS.map((row) => (
                <div key={row.sends} className="flex-center spread">
                  <span>{row.sends}</span>
                  <span
                    style={{
                      fontWeight: row.price === "Included" ? 600 : 400,
                      color:
                        row.price === "Included"
                          ? "#ffffff"
                          : "var(--secondary-color-alpha)",
                    }}
                  >
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "var(--tertiary-color-alpha)",
                textAlign: "right",
                marginTop: "0.625rem",
              }}
            >
              Billed annually (save up to 11%)
            </div>
          </div>
        </div>

        {/* Enterprise Card */}
        <div className="pricing-box">
          <div className="flex-center spread" style={{ flexWrap: "wrap", gap: "1rem" }}>
            <div className="flex-center" style={{ gap: "0.75rem" }}>
              <Gem size={18} color="rgba(255,255,255,0.5)" />
              <div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>Enterprise</div>
                <div style={{ fontSize: 14, color: "var(--tertiary-color-alpha)" }}>
                  Need something else? Get in touch to request an enterprise plan.
                </div>
              </div>
            </div>

            <a
              href="mailto:support@luma.com?subject=Luma%20Enterprise"
              className="lux-button small primary solid"
              style={{ borderRadius: 8, padding: "0 14px", height: 34 }}
            >
              Contact Us
            </a>
          </div>

          <div className="marquee-viewport">
            <div className="marquee-track">
              {[...ENTERPRISE_MARQUEE_ITEMS, ...ENTERPRISE_MARQUEE_ITEMS].map(
                (label, idx) => (
                  <span key={idx} style={{ padding: "0 0.75rem" }}>
                    {label} ·
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </main>

      <LumaFooter />
    </div>
  );
}
