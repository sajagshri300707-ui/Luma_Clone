import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Download } from "lucide-react";
import { SAMPLE_EVENTS } from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { GoogleWalletModal } from "../components/GoogleWalletModal";
import { GoogleWalletIcon } from "../components/LumaIcons";
import { downloadInviteIcs } from "../utils/icsAndEmail";
import { generateQrMatrix } from "../utils/qrGenerator";

function ScannableQrSvg({ value, size = 240 }) {
  const matrix = useMemo(() => generateQrMatrix(value), [value]);
  const n = matrix.length;
  const isFinderCell = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

  const finderCoords = [
    [0, 0],
    [0, n - 7],
    [n - 7, 0],
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1 -1 ${n + 2} ${n + 2}`}
      role="img"
      aria-label="Event Entry QR Code"
      style={{ display: "block" }}
    >
      {/* Clean rounded Finder Patterns matching Luma My Ticket screen */}
      {finderCoords.map(([fr, fc], idx) => (
        <g key={idx}>
          <rect
            x={fc}
            y={fr}
            width={7}
            height={7}
            rx={1.4}
            fill="none"
            stroke="#ffffff"
            strokeWidth={1}
            transform={`translate(0.5 0.5) scale(${6 / 7})`}
            style={{ transformOrigin: `${fc + 3.5}px ${fr + 3.5}px` }}
          />
          <path
            fillRule="evenodd"
            fill="#ffffff"
            d={`M ${fc + 1.2} ${fr} H ${fc + 5.8} A 1.2 1.2 0 0 1 ${fc + 7} ${
              fr + 1.2
            } V ${fr + 5.8} A 1.2 1.2 0 0 1 ${fc + 5.8} ${fr + 7} H ${
              fc + 1.2
            } A 1.2 1.2 0 0 1 ${fc} ${fr + 5.8} V ${fr + 1.2} A 1.2 1.2 0 0 1 ${
              fc + 1.2
            } ${fr} Z M ${fc + 1.5} ${fr + 1} A 0.5 0.5 0 0 0 ${fc + 1} ${
              fr + 1.5
            } V ${fr + 5.5} A 0.5 0.5 0 0 0 ${fc + 1.5} ${fr + 6} H ${
              fc + 5.5
            } A 0.5 0.5 0 0 0 ${fc + 6} ${fr + 5.5} V ${fr + 1.5} A 0.5 0.5 0 0 0 ${
              fc + 5.5
            } ${fr + 1} Z`}
          />
          <rect
            x={fc + 2}
            y={fr + 2}
            width={3}
            height={3}
            rx={0.55}
            fill="#ffffff"
          />
        </g>
      ))}

      {/* Crisp data & timing modules */}
      {matrix.map((row, r) =>
        row.map((on, c) =>
          on && !isFinderCell(r, c) ? (
            <rect
              key={`${r}-${c}`}
              x={c + 0.08}
              y={r + 0.08}
              width={0.86}
              height={0.86}
              rx={0.22}
              fill="#ffffff"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export function TicketPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    user,
    rsvps,
    createdEvents,
    addedToWallet,
    checkedInTickets,
    toggleTicketCheckIn,
    walletAccount,
  } = useLumaStore();

  const [showWalletModal, setShowWalletModal] = useState(false);

  const event = useMemo(() => {
    const custom = createdEvents.find((e) => e.slug === slug);
    return custom || SAMPLE_EVENTS[slug] || SAMPLE_EVENTS["claude-kfru"];
  }, [createdEvents, slug]);

  const record = rsvps[event.slug];
  const attendeeName = record?.answers?.name || user?.name || "Registered Guest";
  const attendeeEmail = record?.answers?.email || user?.email || "guest@luma.com";
  const isCheckedIn = Boolean(checkedInTickets[event.slug]);
  const isAddedWallet = Boolean(addedToWallet[event.slug]);

  const qrPayload = useMemo(() => {
    const token =
      record?.ticketToken ||
      `LUMA-${event.slug.toUpperCase()}-${attendeeEmail.slice(0, 6).toUpperCase()}`;
    return `https://luma.com/check-in/${event.slug}?pk=${token}`;
  }, [attendeeEmail, event.slug, record?.ticketToken]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#000000",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "1rem 1.25rem 2rem",
      }}
    >
      {/* Top Back Bar */}
      <header
        style={{
          width: "100%",
          maxWidth: 460,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          paddingTop: "0.25rem",
        }}
      >
        <button
          type="button"
          onClick={() => navigate(`/${event.slug}`)}
          aria-label="Back to event page"
          style={{
            background: "transparent",
            border: "none",
            color: "#ffffff",
            cursor: "pointer",
            padding: 6,
            marginLeft: -6,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ArrowLeft size={22} />
        </button>

        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.2 }}>
            My Ticket
          </div>
          <div
            style={{
              fontSize: 13.5,
              color: "rgba(255,255,255,0.62)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {event.title}
          </div>
        </div>
      </header>

      {/* Center Scannable QR Code & Attendee Identity */}
      <main
        style={{
          width: "100%",
          maxWidth: 420,
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "2rem 0",
        }}
      >
        <div
          style={{
            padding: 10,
            borderRadius: 16,
            background: "#000000",
            marginBottom: "1.75rem",
          }}
        >
          <ScannableQrSvg value={qrPayload} size={236} />
        </div>

        <h1
          style={{
            fontSize: 22,
            fontWeight: 600,
            margin: "0 0 6px",
            letterSpacing: "-0.01em",
          }}
        >
          {attendeeName}
        </h1>

        <div
          style={{
            fontSize: 14.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={() => toggleTicketCheckIn(event.slug)}
            title="Toggle check-in status preview"
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
              color: "#4ade80",
              fontWeight: 500,
              fontSize: 14.5,
              cursor: "pointer",
            }}
          >
            {isCheckedIn ? "Checked In" : "Approved"}
          </button>
          <span style={{ color: "rgba(255,255,255,0.45)" }}>·</span>
          <span style={{ color: "rgba(255,255,255,0.72)" }}>{attendeeEmail}</span>
        </div>

        <div
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.48)",
            marginTop: 12,
          }}
        >
          {event.dateLabel} · {event.timeLabel} · {event.revealedVenue || event.venue}
        </div>

        <div className="flex-center" style={{ gap: 10, marginTop: 14 }}>
          <Link
            to={`/${event.slug}`}
            className="event-action-pill"
            style={{ fontSize: 12.5, height: 28 }}
          >
            Event Page
          </Link>
          <button
            type="button"
            onClick={() => downloadInviteIcs(event, { name: attendeeName, email: attendeeEmail }, "invite.ics")}
            className="event-action-pill"
            style={{ fontSize: 12.5, height: 28 }}
          >
            <Download size={13} /> invite.ics
          </button>
        </div>
      </main>

      {/* Bottom Add to Google Wallet Pill Button */}
      <footer style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
        <button
          type="button"
          onClick={() => setShowWalletModal(true)}
          style={{
            width: "100%",
            height: 48,
            borderRadius: 100,
            border: "none",
            backgroundColor: "#ffffff",
            color: "#111111",
            fontSize: 15.5,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(255,255,255,0.12)",
          }}
        >
          {isAddedWallet ? (
            <>
              <CheckCircle2 size={20} color="#16a34a" />
              <span>
                Added to Google Wallet
                {walletAccount?.email ? ` (${walletAccount.email.split("@")[0]})` : ""}
              </span>
            </>
          ) : (
            <>
              <GoogleWalletIcon size={22} />
              <span>Add to Google Wallet</span>
            </>
          )}
        </button>
      </footer>

      {showWalletModal && (
        <GoogleWalletModal
          event={event}
          onClose={() => setShowWalletModal(false)}
        />
      )}
    </div>
  );
}
