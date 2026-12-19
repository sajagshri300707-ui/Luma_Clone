import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Mail,
  MapPin,
  RefreshCw,
  Users,
  X,
} from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import { buildEmlFile, downloadInviteIcs } from "../utils/icsAndEmail";
import { GoogleWalletModal } from "./GoogleWalletModal";
import { GoogleWalletIcon, InstagramIcon, LumaWordmark, XIcon } from "./LumaIcons";

export function ConfirmationEmailModal({ emailRecord, event, onClose }) {
  const navigate = useNavigate();
  const { user, walletAccount, addedToWallet, resendApprovalEmail } = useLumaStore();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [sendingNow, setSendingNow] = useState(false);
  const [liveError, setLiveError] = useState("");

  if (!emailRecord || !event) return null;

  const targetUser = {
    name: emailRecord.toName || user?.name || "Guest",
    email: emailRecord.to || user?.email || "guest@luma.com",
  };
  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

  const venueName =
    event.revealedVenue || event.venue || "AIC-RNTU Foundation · Bhopal";
  const venueAddr =
    event.revealedAddress || event.address || event.city || "Bhopal, India";
  const organizerName = event.presentedBy?.name || "Claude Community Events";
  const organizerAvatar =
    event.presentedBy?.avatar ||
    "https://images.lumacdn.com/calendars/sb/13f86667-6d25-4717-9a58-0ccf66e330b2.jpg";

  const handleDownloadEml = () => {
    const content = buildEmlFile(event, targetUser, origin);
    const blob = new Blob([content], { type: "message/rfc822;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.slug}-confirmation.eml`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPkpass = () => {
    const passJson = JSON.stringify(
      {
        formatVersion: 1,
        passTypeIdentifier: "pass.com.luma.event",
        serialNumber: `${event.slug}-${targetUser.email}`,
        teamIdentifier: "LUMA",
        organizationName: organizerName,
        description: event.title,
        eventTitle: event.title,
        date: `${event.dateLabel} ${event.timeLabel}`,
        venue: `${venueName}, ${venueAddr}`,
        attendee: targetUser.name,
        email: targetUser.email,
      },
      null,
      2
    );
    const blob = new Blob([passJson], { type: "application/vnd.apple.pkpass" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.pkpass`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const walletAttached = Boolean(addedToWallet[event.slug]);

  return (
    <>
      <div
        className="luma-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Approval Confirmation Email"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="luma-modal-card"
          style={{ maxWidth: 460, background: "#14161a", padding: 0, overflow: "hidden" }}
        >
          {/* Mail Viewer Top Bar */}
          <div
            style={{
              padding: "12px 16px",
              background: "#1c1f26",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex-center spread" style={{ gap: 8 }}>
              <div className="flex-center" style={{ gap: 8, minWidth: 0 }}>
                {emailRecord.sentLive ? (
                  <CheckCircle2 size={16} color="#4ade80" style={{ flexShrink: 0 }} />
                ) : (
                  <Mail size={16} color="#8ab4f8" style={{ flexShrink: 0 }} />
                )}
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    To: {targetUser.email}
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: emailRecord.sentLive ? "#86efac" : "rgba(255,255,255,0.62)",
                    }}
                  >
                    {emailRecord.deliveryNote}
                  </div>
                </div>
              </div>
              <button type="button" onClick={onClose} className="nav-icon-btn" aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {!emailRecord.sentLive && (
              <div className="flex-center" style={{ gap: 8, marginTop: 10 }}>
                <button
                  type="button"
                  disabled={sendingNow}
                  onClick={async () => {
                    setSendingNow(true);
                    setLiveError("");
                    const res = await resendApprovalEmail(emailRecord);
                    setSendingNow(false);
                    if (!res?.sentLive) {
                      setLiveError(res?.error || res?.reason || "Could not deliver email.");
                    }
                  }}
                  className="event-action-pill"
                  style={{
                    height: 26,
                    fontSize: 12,
                    background: "#ffffff",
                    color: "#151515",
                    borderColor: "#ffffff",
                  }}
                >
                  <RefreshCw size={12} />
                  <span>{sendingNow ? "Sending..." : "Resend Email"}</span>
                </button>
              </div>
            )}

            {liveError && (
              <div style={{ fontSize: 11.5, color: "#fca5a5", marginTop: 6 }}>
                {liveError}
              </div>
            )}
          </div>

          <div style={{ padding: "14px", maxHeight: "82vh", overflowY: "auto" }}>
            {/* Top Gmail Calendar Summary Header Card */}
            <div
              style={{
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "#1a1d24",
                overflow: "hidden",
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "stretch" }}>
                <div
                  style={{
                    width: 64,
                    background: "#a8c7fa",
                    color: "#062e6f",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "10px 6px",
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                    {event.dateMonth}
                  </span>
                  <span style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.1 }}>
                    {event.dateDay}
                  </span>
                </div>
                <div
                  style={{
                    padding: "12px 14px",
                    fontSize: 15,
                    fontWeight: 500,
                    color: "#e3e3e3",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {event.title}
                </div>
              </div>
            </div>

            <div
              className="flex-column"
              style={{
                gap: 10,
                fontSize: 13.5,
                color: "#d4d7de",
                padding: "0 4px 16px",
              }}
            >
              <div className="flex-center" style={{ gap: 10, alignItems: "flex-start" }}>
                <Clock size={16} color="#9aa0a6" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div>{event.dateLabel}</div>
                  <div>{event.timeLabel}</div>
                </div>
              </div>
              <div className="flex-center" style={{ gap: 10, alignItems: "flex-start" }}>
                <MapPin size={16} color="#9aa0a6" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  {venueName}, {venueAddr}
                </div>
              </div>
              <div className="flex-center" style={{ gap: 10 }}>
                <Users size={16} color="#9aa0a6" />
                <span>
                  {organizerName}{" "}
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>(organizer)</span>
                </span>
              </div>
              <div className="flex-center" style={{ gap: 10 }}>
                <Calendar size={16} color="#9aa0a6" />
                <span>
                  {event.timeLabel?.split(" - ")[0]} · {event.title}
                </span>
              </div>
            </div>

            {/* Luma Email HTML Body */}
            <div
              style={{
                background: "#121316",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "20px 18px",
              }}
            >
              <div className="flex-center" style={{ gap: 8, marginBottom: 12 }}>
                <img
                  src={organizerAvatar}
                  alt={organizerName}
                  style={{ width: 22, height: 22, borderRadius: 5, objectFit: "cover" }}
                />
                <span style={{ fontSize: 15, color: "#c4c7ce", fontWeight: 500 }}>
                  {organizerName}
                </span>
              </div>

              <div style={{ fontSize: 20, color: "#9da0a8", marginBottom: 4 }}>
                You’ve got a spot at
              </div>
              <h3
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#ffffff",
                  margin: "0 0 16px",
                  lineHeight: 1.25,
                }}
              >
                {event.title}
              </h3>

              <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: 16 }} />

              <div className="flex-column" style={{ gap: 14 }}>
                <div className="flex-center" style={{ gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 9,
                      border: "1px solid rgba(255,255,255,0.15)",
                      textAlign: "center",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        background: "rgba(255,255,255,0.09)",
                        fontSize: 9,
                        fontWeight: 700,
                        padding: "2px 0",
                      }}
                    >
                      {event.dateMonth}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, lineHeight: "22px" }}>
                      {event.dateDay}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{event.dateLabel}</div>
                    <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.62)" }}>
                      {event.timeLabel} GMT+5:30
                    </div>
                  </div>
                </div>

                <div className="flex-center" style={{ gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 9,
                      border: "1px solid rgba(255,255,255,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={18} color="rgba(255,255,255,0.72)" />
                  </div>
                  <div>
                    <div
                      className="flex-center"
                      style={{ fontSize: 15, fontWeight: 600, gap: 4 }}
                    >
                      <span>{venueName}</span>
                      <ArrowUpRight size={14} color="rgba(255,255,255,0.5)" />
                    </div>
                    <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.62)" }}>
                      {venueAddr}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ height: 1, background: "rgba(255,255,255,0.1)", margin: "18px 0" }} />

              {/* Event Page + My Ticket Buttons */}
              <div className="flex-center" style={{ gap: 10 }}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(`/${event.slug}`);
                  }}
                  style={{
                    height: 38,
                    padding: "0 18px",
                    borderRadius: 8,
                    border: "none",
                    background: "#c86441",
                    color: "#ffffff",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Event Page
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(`/ticket/${event.slug}`);
                  }}
                  style={{
                    height: 38,
                    padding: "0 18px",
                    borderRadius: 8,
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: "#26272b",
                    color: "#e2e3e8",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  My Ticket
                </button>
              </div>

              <p
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.5,
                  color: "rgba(255,255,255,0.58)",
                  margin: "18px 0 12px",
                }}
              >
                <strong style={{ color: "#ffffff" }}>Download the Luma App</strong> — Access
                your tickets for quick check-in, receive event updates and blasts, and get
                directions conveniently.
              </p>

              <div className="flex-center" style={{ gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate("/app");
                  }}
                  style={{
                    background: "#000",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.35)",
                    borderRadius: 7,
                    padding: "5px 12px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                   App Store
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate("/app");
                  }}
                  style={{
                    background: "#000",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.35)",
                    borderRadius: 7,
                    padding: "5px 12px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  ▶ Google Play
                </button>
              </div>

              <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>
                Share with friends
              </div>
              <div
                className="flex-center"
                style={{ gap: 14, color: "rgba(255,255,255,0.68)", marginBottom: 16 }}
              >
                <XIcon />
                <InstagramIcon />
              </div>

              <div style={{ height: 1, background: "rgba(255,255,255,0.08)", marginBottom: 14 }} />

              <div className="flex-center spread">
                <div style={{ color: "rgba(255,255,255,0.55)" }}>
                  <LumaWordmark width={44} />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate("/discover");
                  }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "rgba(255,255,255,0.55)",
                    fontSize: 12.5,
                    cursor: "pointer",
                  }}
                >
                  Discover Events
                </button>
              </div>
            </div>

            {/* Down above invite.ics: Google Wallet Pass + invite.ics attachments */}
            <div className="flex-column" style={{ gap: 8, marginTop: 14 }}>
              {/* Google Wallet Login / Pass Attach Bar */}
              <div
                className="flex-center spread"
                style={{
                  padding: "10px 12px",
                  borderRadius: 12,
                  background: "#22252d",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowWalletModal(true)}
                  className="flex-center"
                  style={{
                    gap: 10,
                    background: "transparent",
                    border: "none",
                    color: "#e8eaed",
                    cursor: "pointer",
                    padding: 0,
                    textAlign: "left",
                    minWidth: 0,
                    flex: 1,
                  }}
                >
                  <GoogleWalletIcon size={20} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {event.title.slice(0, 22)}...pkpass
                    </div>
                    <div style={{ fontSize: 11.5, color: "#8ab4f8" }}>
                      {walletAttached
                        ? `Attached to Google Wallet (${walletAccount?.email || "Google"}) ✓`
                        : "Add to Google Wallet (Sign in & attach)"}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPkpass}
                  className="nav-icon-btn"
                  title="Download .pkpass"
                >
                  <Download size={16} />
                </button>
              </div>

              {/* invite.ics Calendar File Attachment */}
              <div
                className="flex-center spread"
                style={{
                  padding: "10px 12px",
                  borderRadius: 12,
                  background: "#22252d",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="flex-center" style={{ gap: 10 }}>
                  <FileText size={18} color="#8ab4f8" />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: "#e8eaed" }}>
                      invite.ics
                    </div>
                    <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.52)" }}>
                      {event.dateLabel} · {event.timeLabel} · {event.city}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => downloadInviteIcs(event, targetUser, "invite.ics")}
                  className="nav-icon-btn"
                  title="Download invite.ics"
                >
                  <Download size={16} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleDownloadEml}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "rgba(255,255,255,0.52)",
                  fontSize: 12,
                  cursor: "pointer",
                  padding: "4px 0",
                }}
              >
                Download full email (.eml with invite.ics attached)
              </button>
            </div>
          </div>
        </div>
      </div>

      {showWalletModal && (
        <GoogleWalletModal
          event={event}
          onClose={() => setShowWalletModal(false)}
        />
      )}
    </>
  );
}
