import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Download,
  Mail,
  Printer,
  RefreshCw,
  X,
} from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import {
  buildEmlFile,
  buildIcsContent,
  buildPkpassBytes,
  buildPrintableGmailEmailHtml,
  downloadInviteIcs,
  downloadPkpassFile,
  formatEmailDateLabel,
  formatEmailTimeLabel,
  formatGmailTimestamp,
  getApprovalSubject,
  getEmailHeaderIdentity,
  getEmailLocationInfo,
  getPkpassFilename,
} from "../utils/icsAndEmail";
import { GoogleWalletModal } from "./GoogleWalletModal";
import { GoogleWalletIcon } from "./LumaIcons";

export function ConfirmationEmailModal({ emailRecord, event, onClose }) {
  const navigate = useNavigate();
  const { user, addedToWallet, resendApprovalEmail } = useLumaStore();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [sendingNow, setSendingNow] = useState(false);
  const [liveError, setLiveError] = useState("");

  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

  const targetUser = useMemo(
    () => ({
      name: emailRecord?.toName || user?.name || "Guest",
      email: emailRecord?.to || user?.email || "guest@luma.com",
    }),
    [emailRecord?.to, emailRecord?.toName, user?.email, user?.name]
  );

  const metrics = useMemo(() => {
    if (!event) return null;
    const pkpassBytes = buildPkpassBytes(event, targetUser, origin);
    const pkpassKb = Math.max(1, Math.round(pkpassBytes.length / 1024));
    const icsText = emailRecord?.icsContent || buildIcsContent(event, targetUser, origin);
    const icsKb = Math.max(1, Math.round(new TextEncoder().encode(icsText).length / 1024));
    return { pkpassKb, icsKb };
  }, [emailRecord?.icsContent, event, origin, targetUser]);

  if (!emailRecord || !event) return null;

  const { organizerName, calSlug, fromEmail, replyToEmail } =
    getEmailHeaderIdentity(event);
  const subject = getApprovalSubject(event);
  const emailDate = formatEmailDateLabel(event);
  const emailTime = formatEmailTimeLabel(event);
  const { venueName, venueSubline, mapsUrl } = getEmailLocationInfo(event);
  const timestampStr = formatGmailTimestamp(emailRecord.sentAt);
  const pkpassName = getPkpassFilename(event);

  const isClaude =
    calSlug === "claudecommunity" ||
    event.presentedBy?.slug === "claudecommunity";
  const organizerAvatar = isClaude
    ? "/email-assets/organizer-claude.jpg"
    : event.presentedBy?.avatar || "/email-assets/organizer-claude.jpg";

  const eventUrl = `${origin}/${event.slug}`;
  const shareText = encodeURIComponent(`${event.title} — ${eventUrl}`);
  const shareUrlEnc = encodeURIComponent(eventUrl);
  const walletAttached = Boolean(addedToWallet[event.slug]);

  const handlePrintEmail = () => {
    const printHtml = buildPrintableGmailEmailHtml(
      emailRecord,
      event,
      targetUser,
      origin
    );
    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "794px";
    iframe.style.height = "1123px";
    iframe.style.border = "0";
    iframe.style.opacity = "0";
    iframe.style.pointerEvents = "none";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) {
      document.body.removeChild(iframe);
      return;
    }

    doc.open();
    doc.write(printHtml);
    doc.close();

    const triggerPrint = () => {
      const prevTitle = document.title;
      document.title = `Gmail - ${subject}`;
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } finally {
        document.title = prevTitle;
        window.setTimeout(() => {
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }, 1500);
      }
    };

    const imgs = Array.from(doc.images || []);
    let settled = false;
    const runOnce = () => {
      if (settled) return;
      settled = true;
      window.setTimeout(triggerPrint, 120);
    };

    if (imgs.length === 0) {
      runOnce();
    } else {
      let remaining = imgs.length;
      const done = () => {
        remaining -= 1;
        if (remaining <= 0) runOnce();
      };
      imgs.forEach((img) => {
        if (img.complete) {
          done();
        } else {
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        }
      });
      window.setTimeout(runOnce, 1800);
    }
  };

  const handleDownloadEml = () => {
    const content = buildEmlFile(event, targetUser, origin);
    const blob = new Blob([content], { type: "message/rfc822;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${subject.replace(/[/\\:*?"<>|]+/g, "-")}.eml`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
          style={{
            maxWidth: 830,
            background: "#181a1f",
            padding: 0,
            overflow: "hidden",
          }}
        >
          {/* Mail Viewer Controls Toolbar (not included in Print Email) */}
          <div
            style={{
              padding: "12px 16px",
              background: "#1c1f26",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex-center spread" style={{ gap: 10, flexWrap: "wrap" }}>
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

              <div className="flex-center" style={{ gap: 8, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handlePrintEmail}
                  className="event-action-pill"
                  style={{
                    height: 30,
                    fontSize: 12.5,
                    background: "#ffffff",
                    color: "#151515",
                    borderColor: "#ffffff",
                    fontWeight: 600,
                  }}
                >
                  <Printer size={13} />
                  <span>Print Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadEml}
                  className="event-action-pill"
                  style={{ height: 30, fontSize: 12.5 }}
                >
                  <Download size={13} />
                  <span>Download .eml</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowWalletModal(true)}
                  className="event-action-pill"
                  style={{ height: 30, fontSize: 12.5 }}
                >
                  <GoogleWalletIcon size={14} />
                  <span>{walletAttached ? "Wallet ✓" : "Google Wallet"}</span>
                </button>

                {!emailRecord.sentLive && (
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
                    style={{ height: 30, fontSize: 12.5 }}
                  >
                    <RefreshCw size={12} />
                    <span>{sendingNow ? "Sending..." : "Resend Email"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="nav-icon-btn"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {liveError && (
              <div style={{ fontSize: 11.5, color: "#fca5a5", marginTop: 6 }}>
                {liveError}
              </div>
            )}
          </div>

          {/* Exact Gmail Print Email Sheet Preview */}
          <div style={{ padding: "14px", maxHeight: "82vh", overflowY: "auto", background: "#24262d" }}>
            <div
              style={{
                width: "100%",
                maxWidth: 794,
                margin: "0 auto",
                padding: "8px 8px 24px 8px",
                backgroundColor: "#ffffff",
                color: "#000000",
                fontFamily:
                  "Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
                borderRadius: 4,
                boxShadow: "0 8px 28px rgba(0,0,0,0.4)",
                boxSizing: "border-box",
              }}
            >
              {/* Gmail M Logo */}
              <div style={{ padding: "8px 0 8px 17px" }}>
                <img
                  src="/email-assets/gmail-logo.png"
                  width={59}
                  height={59}
                  alt="Gmail"
                  style={{ display: "block", width: 59, height: 59 }}
                />
              </div>

              <hr
                style={{
                  border: 0,
                  height: 0,
                  borderTop: "1px solid #9a9a9a",
                  borderBottom: "1px solid #eeeeee",
                  margin: 0,
                }}
              />

              {/* Subject + 1 message */}
              <div style={{ padding: "8px 0 7px 0" }}>
                <div
                  style={{
                    fontSize: 18,
                    lineHeight: "22px",
                    fontWeight: 700,
                    color: "#000000",
                  }}
                >
                  {subject}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    lineHeight: "16px",
                    color: "#777777",
                    marginTop: 2,
                  }}
                >
                  1 message
                </div>
              </div>

              <hr
                style={{
                  border: 0,
                  height: 0,
                  borderTop: "1px solid #9a9a9a",
                  borderBottom: "1px solid #eeeeee",
                  margin: 0,
                }}
              />

              {/* Message Headers */}
              <div
                style={{
                  padding: "6px 0 28px 0",
                  fontSize: 13,
                  lineHeight: "15px",
                  color: "#000000",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontWeight: 700 }}>{organizerName}</strong>{" "}
                    &lt;{fromEmail}&gt;
                  </div>
                  <div style={{ whiteSpace: "nowrap" }}>{timestampStr}</div>
                </div>
                <div style={{ marginTop: 2 }}>
                  Reply to: {organizerName} &lt;{replyToEmail}&gt;
                </div>
                <div style={{ marginTop: 2 }}>To: {targetUser.email}</div>
              </div>

              {/* Centered Luma White Email Body */}
              <div
                style={{
                  width: "100%",
                  maxWidth: 564,
                  margin: "0 auto",
                  backgroundColor: "#ffffff",
                  padding: "0 2px",
                  boxSizing: "border-box",
                }}
              >
                {/* Organizer row */}
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <img
                    src={organizerAvatar}
                    width={18}
                    height={18}
                    alt={organizerName}
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 4,
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <span
                    style={{
                      fontSize: 16,
                      lineHeight: "22px",
                      color: "#757575",
                      fontWeight: 400,
                    }}
                  >
                    {organizerName}
                  </span>
                </div>

                {/* Heading */}
                <div
                  style={{
                    marginTop: 16,
                    fontSize: 22,
                    lineHeight: "29px",
                    color: "#b5b5b5",
                    fontWeight: 400,
                    letterSpacing: "-0.01em",
                  }}
                >
                  You’ve got a spot at
                </div>
                <div
                  style={{
                    marginTop: 2,
                    fontSize: 22,
                    lineHeight: "30px",
                    fontWeight: 700,
                    color: "#151515",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {event.title}
                </div>

                {/* Divider 1 */}
                <div
                  style={{
                    height: 1,
                    backgroundColor: "#ececec",
                    margin: "18px 0 21px 0",
                  }}
                />

                {/* Date & Time Row */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div
                    style={{
                      width: 39,
                      border: "1px solid #eceeef",
                      borderRadius: 8,
                      overflow: "hidden",
                      backgroundColor: "#ffffff",
                      textAlign: "center",
                      flexShrink: 0,
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "#eceeef",
                        height: 17,
                        lineHeight: "17px",
                        fontSize: 8,
                        fontWeight: 600,
                        color: "#757575",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                      }}
                    >
                      {(event.dateMonth || "DEC").toUpperCase()}
                    </div>
                    <div
                      style={{
                        backgroundColor: "#ffffff",
                        height: 25,
                        lineHeight: "25px",
                        fontSize: 16,
                        fontWeight: 600,
                        color: "#757575",
                      }}
                    >
                      {event.dateDay || "21"}
                    </div>
                  </div>
                  <div style={{ paddingTop: 1 }}>
                    <div
                      style={{
                        fontSize: 16,
                        lineHeight: "22px",
                        fontWeight: 600,
                        color: "#151515",
                      }}
                    >
                      {emailDate}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        lineHeight: "20px",
                        fontWeight: 400,
                        color: "#757575",
                        marginTop: 1,
                      }}
                    >
                      {emailTime}
                    </div>
                  </div>
                </div>

                {/* Location Row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    marginTop: 14,
                  }}
                >
                  <div
                    style={{
                      width: 39,
                      height: 39,
                      border: "1px solid #eceeef",
                      borderRadius: 8,
                      backgroundColor: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxSizing: "border-box",
                    }}
                  >
                    <img
                      src="/email-assets/map-pin.jpg"
                      width={20}
                      height={20}
                      alt=""
                      style={{ width: 20, height: 20, display: "block" }}
                    />
                  </div>
                  <div>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontSize: 16,
                        lineHeight: "22px",
                        fontWeight: 600,
                        color: "#151515",
                        textDecoration: "none",
                        display: "block",
                      }}
                    >
                      {venueName}{" "}
                      <span style={{ fontWeight: 400, fontSize: 14 }}>↗</span>
                    </a>
                    {venueSubline && (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          fontSize: 14,
                          lineHeight: "20px",
                          fontWeight: 400,
                          color: "#757575",
                          textDecoration: "none",
                          display: "block",
                          marginTop: 1,
                        }}
                      >
                        {venueSubline}
                      </a>
                    )}
                  </div>
                </div>

                {/* Divider 2 */}
                <div
                  style={{
                    height: 1,
                    backgroundColor: "#ececec",
                    margin: "20px 0 35px 0",
                  }}
                />

                {/* Event Page + My Ticket Buttons */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/${event.slug}`);
                    }}
                    style={{
                      display: "inline-block",
                      backgroundColor: "#b65838",
                      color: "#ffffff",
                      fontSize: 16,
                      fontWeight: 700,
                      lineHeight: "40px",
                      height: 40,
                      padding: "0 20px",
                      borderRadius: 8,
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "inherit",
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
                      display: "inline-block",
                      backgroundColor: "#f8f8f8",
                      color: "#757575",
                      fontSize: 16,
                      fontWeight: 600,
                      lineHeight: "40px",
                      height: 40,
                      padding: "0 20px",
                      borderRadius: 8,
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    My Ticket
                  </button>
                </div>

                {/* Download the Luma App */}
                <div
                  style={{
                    marginTop: 34,
                    fontSize: 16,
                    lineHeight: "26px",
                    color: "#757575",
                    fontWeight: 400,
                  }}
                >
                  <strong style={{ color: "#151515", fontWeight: 600 }}>
                    Download the Luma App
                  </strong>{" "}
                  — Access your tickets for quick check-in, receive event updates
                  and blasts, and get directions conveniently.
                </div>

                {/* Official App Badges */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginTop: 16,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/app");
                    }}
                    style={{
                      border: "none",
                      background: "transparent",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src="/email-assets/app-store-badge.png"
                      width={120}
                      height={40}
                      alt="Download on the App Store"
                      style={{ display: "block", width: 120, height: 40 }}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/app");
                    }}
                    style={{
                      border: "none",
                      background: "transparent",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src="/email-assets/google-play-badge.png"
                      width={120}
                      height={40}
                      alt="GET IT ON Google Play"
                      style={{ display: "block", width: 120, height: 40 }}
                    />
                  </button>
                </div>

                {/* Share with friends */}
                <div
                  style={{
                    marginTop: 39,
                    fontSize: 12,
                    lineHeight: "16px",
                    color: "#b5b5b5",
                  }}
                >
                  Share with friends
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    marginTop: 11,
                  }}
                >
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrlEnc}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="/email-assets/share-facebook.png"
                      width={20}
                      height={20}
                      alt="Facebook"
                      style={{ display: "block", width: 20, height: 20 }}
                    />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${shareText}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="/email-assets/share-x.png"
                      width={20}
                      height={20}
                      alt="X"
                      style={{ display: "block", width: 20, height: 20 }}
                    />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrlEnc}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="/email-assets/share-linkedin.png"
                      width={20}
                      height={20}
                      alt="LinkedIn"
                      style={{ display: "block", width: 20, height: 20 }}
                    />
                  </a>
                  <a
                    href={`https://wa.me/?text=${shareText}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="/email-assets/share-whatsapp.png"
                      width={20}
                      height={20}
                      alt="WhatsApp"
                      style={{ display: "block", width: 20, height: 20 }}
                    />
                  </a>
                  <a
                    href={`https://www.facebook.com/dialog/send?link=${shareUrlEnc}&app_id=291494419107518&redirect_uri=${shareUrlEnc}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="/email-assets/share-messenger.png"
                      width={20}
                      height={20}
                      alt="Messenger"
                      style={{ display: "block", width: 20, height: 20 }}
                    />
                  </a>
                </div>

                {/* Divider 3 */}
                <div
                  style={{
                    height: 1,
                    backgroundColor: "#ececec",
                    margin: "36px 0 28px 0",
                  }}
                />

                {/* Footer */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/");
                    }}
                    style={{
                      border: "none",
                      background: "transparent",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src="/email-assets/luma-logo.png"
                      width={48}
                      height={16}
                      alt="luma"
                      style={{ display: "block", width: 48, height: 16 }}
                    />
                  </button>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate("/app");
                      }}
                      style={{
                        border: "none",
                        background: "transparent",
                        padding: 0,
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src="/email-assets/footer-app-store.png"
                        width={16}
                        height={16}
                        alt="App Store"
                        style={{ display: "block", width: 16, height: 16 }}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate("/app");
                      }}
                      style={{
                        border: "none",
                        background: "transparent",
                        padding: 0,
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src="/email-assets/footer-google-play.png"
                        width={16}
                        height={16}
                        alt="Google Play"
                        style={{ display: "block", width: 16, height: 16 }}
                      />
                    </button>
                    <a
                      href="https://luma.link/x"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src="/email-assets/share-x.png"
                        width={16}
                        height={16}
                        alt="X"
                        style={{ display: "block", width: 16, height: 16 }}
                      />
                    </a>
                    <a
                      href="https://luma.link/instagram"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src="/email-assets/footer-instagram.png"
                        width={16}
                        height={16}
                        alt="Instagram"
                        style={{ display: "block", width: 16, height: 16 }}
                      />
                    </a>
                  </div>
                </div>

                <div style={{ marginTop: 18 }}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/discover");
                    }}
                    style={{
                      border: "none",
                      background: "transparent",
                      padding: 0,
                      fontSize: 12,
                      lineHeight: "16px",
                      color: "#b5b5b5",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    Discover Events
                  </button>
                </div>
              </div>

              {/* Bottom Gmail Attachments Section */}
              <div style={{ margin: "34px 0 0 12px" }}>
                <div
                  style={{
                    width: 377,
                    maxWidth: "100%",
                    height: 2,
                    backgroundColor: "#aaaaaa",
                    marginBottom: 8,
                  }}
                />
                <div
                  style={{
                    fontSize: 13,
                    lineHeight: "16px",
                    fontWeight: 700,
                    color: "#000000",
                    marginBottom: 10,
                  }}
                >
                  2 attachments
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <button
                    type="button"
                    onClick={() => downloadPkpassFile(event, targetUser)}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 7,
                      border: "none",
                      background: "transparent",
                      padding: 0,
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "inherit",
                    }}
                    title="Download .pkpass"
                  >
                    <img
                      src="/email-assets/attachment-file.png"
                      width={16}
                      height={16}
                      alt=""
                      style={{ width: 16, height: 16, display: "block" }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          lineHeight: "16px",
                          fontWeight: 700,
                          color: "#000000",
                        }}
                      >
                        {pkpassName}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          lineHeight: "16px",
                          fontWeight: 400,
                          color: "#000000",
                        }}
                      >
                        {metrics?.pkpassKb || 1} KB
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadInviteIcs(event, targetUser, "invite.ics")}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 7,
                      border: "none",
                      background: "transparent",
                      padding: 0,
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "inherit",
                    }}
                    title="Download invite.ics"
                  >
                    <img
                      src="/email-assets/attachment-file.png"
                      width={16}
                      height={16}
                      alt=""
                      style={{ width: 16, height: 16, display: "block" }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          lineHeight: "16px",
                          fontWeight: 700,
                          color: "#000000",
                        }}
                      >
                        invite.ics
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          lineHeight: "16px",
                          fontWeight: 400,
                          color: "#000000",
                        }}
                      >
                        {metrics?.icsKb || 1} KB
                      </div>
                    </div>
                  </button>
                </div>
              </div>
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
