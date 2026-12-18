import React from "react";
import { ArrowUpRight } from "lucide-react";

export function BhopalMapCard({ lat = 23.260441303241873, lng = 77.41060207573152, city = "Bhopal, Madhya Pradesh" }) {
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lng}`)}`;
  const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=13&output=embed`;

  return (
    <div className="gmaps-card">
      {/* Vector Bhopal City Backdrop while Google Maps iframe loads */}
      <svg
        viewBox="0 0 600 220"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          background: "#e9ecef",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        <rect width="600" height="220" fill="#eef1f4" />
        {/* Upper Lake / Bhojtal water body */}
        <path
          d="M-10 115 C 60 110, 95 142, 160 132 C 195 126, 222 146, 232 168 L 195 225 L -10 225 Z"
          fill="#9ec7f3"
        />
        <path
          d="M225 148 C 258 148, 286 168, 295 190 C 268 198, 240 190, 225 170 Z"
          fill="#a9cff6"
        />
        {/* Main Arterial Roads */}
        <path
          d="M30 85 L 180 120 L 295 112 L 420 124 L 580 140"
          stroke="#ffffff"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M325 0 L 312 110 L 285 220"
          stroke="#ffffff"
          strokeWidth="5"
          fill="none"
        />
        <path
          d="M120 20 C 185 45, 250 85, 312 110 C 380 100, 460 70, 560 40"
          stroke="#fce5a2"
          strokeWidth="5"
          fill="none"
        />
        <text x="305" y="106" fontSize="22" fontWeight="600" fill="#2c3138" textAnchor="middle" fontFamily="Inter, sans-serif">
          Bhopal
        </text>
        <text x="305" y="128" fontSize="14" fontWeight="500" fill="#464d56" textAnchor="middle" fontFamily="sans-serif">
          भोपाल
        </text>
        <text x="155" y="88" fontSize="11" fill="#52606d" textAnchor="middle">
          Taj-ul-Masajid
        </text>
        <text x="200" y="138" fontSize="10" fill="#52606d" textAnchor="middle">
          Moti Masjid
        </text>
        <text x="148" y="178" fontSize="11" fill="#564592" textAnchor="middle">
          Bharat Bhavan
        </text>
        <text x="415" y="102" fontSize="10" fill="#52606d" textAnchor="middle">
          ASHOKA GARDEN
        </text>
        <text x="425" y="172" fontSize="10" fill="#52606d" textAnchor="middle">
          GOVINDPURA
        </text>
      </svg>

      {/* Live Keyless Google Maps Embed */}
      <iframe
        title={`Map of ${city}`}
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          height: "100%",
          border: 0,
        }}
      />

      <a
        href={mapsSearchUrl}
        target="_blank"
        rel="noreferrer"
        className="gmaps-open-pill"
      >
        <span>Maps</span>
        <ArrowUpRight size={13} />
      </a>
    </div>
  );
}
