import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowUpRight,
  Calendar,
  CalendarPlus,
  Check,
  ChevronRight,
  Forward,
  Languages,
  Mail,
  MapPin,
  MinusCircle,
  Search,
  Sparkles,
  Ticket,
  Users,
  X,
} from "lucide-react";
import {
  ALL_CITIES,
  CATEGORIES,
  CLAUDE_COMMUNITY_CALENDAR,
  GLOBAL_COMMUNITIES,
  HERO_CARD_PAIRS,
  SAMPLE_EVENTS,
  UPCOMING_MAJOR_EVENTS,
} from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { BhopalMapCard } from "../components/BhopalMapCard";
import { CalendarDirectoryView } from "../components/CalendarDirectoryView";
import {
  downloadEventIcs,
  GetReadyModal,
  InviteFriendModal,
  RegistrationApplyModal,
} from "../components/EventRegistrationModal";
import { GoogleWalletModal } from "../components/GoogleWalletModal";
import { LumaFooter } from "../components/LumaFooter";
import {
  ApprovalRequiredIcon,
  ExpandArrowIcon,
  GlobeIcon,
  GoogleWalletIcon,
  InstagramIcon,
  LinkedInIcon,
  LumaFaceAvatar,
  MapPinLumaIcon,
  XIcon,
  YouTubeIcon,
} from "../components/LumaIcons";
import { SubpageNav } from "../components/SubpageNav";

function formatEventCountdown(event) {
  if (!event.startIso) return { prefix: "Upcoming ·", accent: `${event.dateDay} ${event.dateMonth}` };
  const start = new Date(event.startIso).getTime();
  const end = event.endIso ? new Date(event.endIso).getTime() : start + 3 * 3600 * 1000;
  const now = Date.now();
  if (now > start && now < end) {
    return { prefix: "Starting", accent: "Today · Live" };
  }
  const diffMs = start - now;
  if (diffMs > 0) {
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(totalHours / 24);
    const hrs = totalHours % 24;
    if (days > 0) return { prefix: "Starting in", accent: `${days}d ${hrs}h` };
    const mins = Math.max(1, Math.floor((diffMs % (1000 * 60 * 60)) / 60000));
    return { prefix: "Starting in", accent: `${totalHours}h ${mins}m` };
  }
  return { prefix: "Event Date ·", accent: `${event.dateDay} ${event.dateMonth}` };
}

function RichRun({ run, linkColor }) {
  const parts = String(run.text || "").split("\n");
  const content = parts.map((chunk, i) => (
    <React.Fragment key={i}>
      {chunk}
      {i < parts.length - 1 && <br />}
    </React.Fragment>
  ));

  let node = content;
  if (run.bold) node = <strong style={{ fontWeight: 600, color: "#fff" }}>{node}</strong>;
  if (run.italic) node = <em>{node}</em>;
  if (run.href) {
    node = (
      <a
        href={run.href}
        target="_blank"
        rel="noreferrer"
        style={{
          color: linkColor || "#cc7458",
          textDecoration: "underline",
          textDecorationColor: "rgba(255,255,255,0.22)",
          textUnderlineOffset: 3,
        }}
      >
        {node}
      </a>
    );
  }
  return node;
}

function EventDetailView({ event }) {
  const navigate = useNavigate();
  const {
    user,
    rsvps,
    sentEmails,
    addedToWallet,
    followedCalendars,
    toggleFollow,
    cancelRsvp,
    setActiveEmailPreviewId,
  } = useLumaStore();
  const [bioExpanded, setBioExpanded] = useState(false);
  const [translated, setTranslated] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showReadyModal, setShowReadyModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactText, setContactText] = useState("");
  const [contactSent, setContactSent] = useState(false);
  const [showCalDropdown, setShowCalDropdown] = useState(false);
  const [reported, setReported] = useState(false);

  const existingRsvp = rsvps[event.slug];
  const latestEventEmail = sentEmails.find((e) => e.slug === event.slug);
  const isApproved =
    existingRsvp?.status === "approved" || existingRsvp?.status === "going";
  const isPending =
    existingRsvp?.status === "pending" || existingRsvp?.status === "requested";
  const isWalletSaved = Boolean(addedToWallet[event.slug]);
  const isFollowingPresenter =
    event.presentedBy && followedCalendars.includes(event.presentedBy.slug);

  const reminderLabels = [];
  if (user?.reminders?.sms !== false) reminderLabels.push("SMS");
  if (user?.reminders?.email !== false) reminderLabels.push("Email");
  const reminderSummary =
    reminderLabels.length > 0 ? reminderLabels.join(" & ") : "Off";

  const countdown = formatEventCountdown(event);
  const linkColor = event.linkColor || event.brandColor || "#d97757";

  const displayedVenue = isApproved
    ? event.revealedVenue || event.venue
    : isPending &&
      (event.venue === "Register to See Address" ||
        event.venue === "Location Shown Upon Approval")
    ? "Location Shown Upon Approval"
    : event.venue;

  const displayedAddress = isApproved
    ? event.revealedAddress || event.address || event.city
    : event.address || event.city;

  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    event.title
  )}&location=${encodeURIComponent(event.city || "Bhopal, Madhya Pradesh")}`;

  return (
    <div
      className="event-page-wrap"
      style={{
        backgroundColor: event.pageBg || "#151515",
        backgroundImage: `radial-gradient(circle at 28% 12%, ${
          event.brandColor ? `${event.brandColor}24` : "rgba(255,255,255,0.05)"
        }, transparent 52%)`,
        "--brand-color": event.brandColor || "#fc8db4",
      }}
    >
      <SubpageNav transparent />

      <main className="event-page-content">
        {/* Left Column (330px) */}
        <div className="flex-column" style={{ gap: "1.5rem" }}>
          <div className="event-cover-wrap">
            <img src={event.cover} alt="" className="event-cover-glow" aria-hidden="true" />
            <img src={event.cover} alt={event.title} className="event-cover-img" />
          </div>

          {event.presentedBy && (
            <div>
              <div className="flex-center spread" style={{ gap: "0.75rem" }}>
                <Link
                  to={`/${event.presentedBy.slug}?k=c`}
                  className="flex-center"
                  style={{ gap: "0.625rem", minWidth: 0, flex: 1 }}
                >
                  <img
                    src={event.presentedBy.avatar}
                    alt={event.presentedBy.name}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 7,
                      objectFit: "cover",
                      background: "#fff",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.6)",
                        lineHeight: 1.2,
                      }}
                    >
                      Presented by
                    </div>
                    <div
                      className="flex-center"
                      style={{ fontSize: 14, fontWeight: 500, gap: 2, marginTop: 1 }}
                    >
                      <span
                        style={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {event.presentedBy.name}
                      </span>
                      <ChevronRight size={14} style={{ flexShrink: 0 }} />
                    </div>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleFollow(event.presentedBy.slug)}
                  className={`follow-pill ${isFollowingPresenter ? "following" : ""}`}
                >
                  {isFollowingPresenter ? "Following" : "Follow"}
                </button>
              </div>

              {event.presentedBy.bio && (
                <div>
                  <p
                    className={`event-expandable-bio ${
                      bioExpanded ? "" : "collapsed"
                    }`}
                    onClick={() => setBioExpanded((v) => !v)}
                    style={{ cursor: "pointer" }}
                    title={bioExpanded ? "Collapse bio" : "Expand bio"}
                  >
                    {event.presentedBy.bio}
                    {bioExpanded && event.presentedBy.bioUrl && (
                      <>
                        {" "}
                        <a
                          href={event.presentedBy.bioUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: linkColor }}
                        >
                          {event.presentedBy.bioUrlLabel || event.presentedBy.bioUrl}
                        </a>
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setBioExpanded((v) => !v)}
                    aria-label={bioExpanded ? "Collapse bio" : "Expand bio"}
                    style={{
                      display: "none",
                    }}
                  >
                    <ExpandArrowIcon />
                  </button>
                </div>
              )}

              {event.presentedBy.social && (
                <div
                  className="flex-center"
                  style={{
                    gap: "0.95rem",
                    marginTop: "0.85rem",
                    color: "rgba(255,255,255,0.58)",
                  }}
                >
                  {event.presentedBy.social.instagram && (
                    <a
                      href={event.presentedBy.social.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                    >
                      <InstagramIcon />
                    </a>
                  )}
                  {event.presentedBy.social.x && (
                    <a
                      href={event.presentedBy.social.x}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="X"
                    >
                      <XIcon />
                    </a>
                  )}
                  {event.presentedBy.social.youtube && (
                    <a
                      href={event.presentedBy.social.youtube}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="YouTube"
                    >
                      <YouTubeIcon />
                    </a>
                  )}
                  {event.presentedBy.social.linkedin && (
                    <a
                      href={event.presentedBy.social.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                    >
                      <LinkedInIcon />
                    </a>
                  )}
                  {event.presentedBy.social.website && (
                    <a
                      href={event.presentedBy.social.website}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Website"
                    >
                      <GlobeIcon />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Hosted By */}
          {event.hosts && event.hosts.length > 0 && (
            <div>
              <div className="event-section-label">Hosted By</div>
              <div className="flex-column" style={{ gap: "0.625rem" }}>
                {event.hosts.map((host) => (
                  <div key={host.name} className="flex-center spread">
                    <Link
                      to={host.handle ? `/user/${host.handle}` : "#"}
                      className="flex-center"
                      style={{ gap: "0.625rem" }}
                    >
                      {host.avatar ? (
                        <img
                          src={host.avatar}
                          alt={host.name}
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,255,255,0.08))",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 11,
                            fontWeight: 600,
                          }}
                        >
                          {host.name.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{host.name}</span>
                    </Link>
                    <div
                      className="flex-center"
                      style={{ gap: "0.5rem", color: "rgba(255,255,255,0.5)" }}
                    >
                      {host.hasInstagram && <InstagramIcon />}
                      {host.hasX && (
                        <a
                          href={host.xUrl || "https://x.com"}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${host.name} on X`}
                        >
                          <XIcon />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Going Count (shown only when guest list is public) */}
          {!event.hideGuestList && (
            <div>
              <div className="event-section-label">
                {event.goingCount + (existingRsvp ? 1 : 0)} Going
              </div>
              <div className="flex-center" style={{ marginBottom: 8 }}>
                {[0, 1, 2, 3, 4].map((idx) => (
                  <div key={idx} className="facepile-head">
                    <img
                      src={HERO_CARD_PAIRS[(idx + 4) % HERO_CARD_PAIRS.length].cover}
                      alt=""
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.68)" }}>
                {existingRsvp
                  ? `${user?.name || "You"} and ${event.goingCount} others`
                  : event.goingSummary}
              </div>
            </div>
          )}

          {/* Actions & Optional Category Tag */}
          <div
            className="flex-column"
            style={{
              gap: "0.45rem",
              fontSize: 13,
              color: "rgba(255,255,255,0.62)",
              alignItems: "flex-start",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setContactSent(false);
                setShowContactModal(true);
              }}
              style={{
                background: "transparent",
                border: "none",
                color: "inherit",
                padding: 0,
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              {contactSent ? "Message sent to host ✓" : "Contact the Host"}
            </button>
            <button
              type="button"
              onClick={() => setReported(true)}
              style={{
                background: "transparent",
                border: "none",
                color: "inherit",
                padding: 0,
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              {reported ? "Report submitted — Thank you" : "Report Event"}
            </button>

            {event.categoryName && (
              <div className="flex-center" style={{ gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                <Link
                  to={`/${event.categorySlug}?k=t`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "4px 10px",
                    borderRadius: 100,
                    background: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.82)",
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  # {event.categoryName}
                </Link>
                {event.extraCategory && (
                  <Link
                    to={`/${event.extraCategory.slug}?k=t`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "4px 10px",
                      borderRadius: 100,
                      background: "rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.82)",
                      fontSize: 12,
                      fontWeight: 500,
                    }}
                  >
                    # {event.extraCategory.name}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (566px) */}
        <div className="flex-column" style={{ gap: "1.5rem" }}>
          <div>
            {event.badge &&
              (event.badge.kind === "featured" ? (
                <Link
                  to={event.badge.href || "/discover"}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 10px 4px 6px",
                    borderRadius: 100,
                    background: "rgba(255,255,255,0.08)",
                    fontSize: 13,
                    marginBottom: "0.75rem",
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: event.badge.badgeBg || "#e69f93",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={event.badge.icon}
                      alt=""
                      style={{ width: 14, height: 14, objectFit: "contain" }}
                    />
                  </span>
                  <span>{event.badge.label}</span>
                  <ChevronRight size={13} color="rgba(255,255,255,0.6)" />
                </Link>
              ) : (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 10px",
                    borderRadius: 8,
                    background: "rgba(124, 138, 255, 0.22)",
                    color: "#c7d0ff",
                    fontSize: 13,
                    fontWeight: 500,
                    marginBottom: "0.75rem",
                  }}
                >
                  <Sparkles size={13} />
                  <span>{event.badge.label}</span>
                </div>
              ))}

            <h1
              style={{
                fontSize: "clamp(2rem, 4.4vw, 3rem)",
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              {event.title}
            </h1>
            {event.subtitle && (
              <div
                style={{
                  fontSize: 15,
                  color: "rgba(255,255,255,0.7)",
                  marginTop: 6,
                }}
              >
                {event.subtitle}
              </div>
            )}
          </div>

          {/* Date & Location Meta */}
          <div className="flex-column" style={{ gap: "0.875rem" }}>
            <div className="flex-center" style={{ gap: "0.875rem" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.14)",
                  overflow: "hidden",
                  textAlign: "center",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    fontSize: 8.5,
                    fontWeight: 700,
                    background: "rgba(255,255,255,0.1)",
                    padding: "2px 0",
                    letterSpacing: "0.05em",
                  }}
                >
                  {event.dateMonth}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, lineHeight: "22px" }}>
                  {event.dateDay}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>{event.dateLabel}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
                  {event.timeLabel}
                </div>
              </div>
            </div>

            <div className="flex-center" style={{ gap: "0.875rem" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.14)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <MapPinLumaIcon />
              </div>
              <div>
                <div
                  className="flex-center"
                  style={{ fontSize: 15, fontWeight: 500, gap: 4 }}
                >
                  <span>{displayedVenue}</span>
                  {isApproved && <ArrowUpRight size={14} color="rgba(255,255,255,0.55)" />}
                </div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
                  {event.city}
                </div>
              </div>
            </div>
          </div>

          {/* Registration / Pending Approval / Approved Card */}
          <div className="event-reg-card">
            {existingRsvp ? (
              <div>
                <div style={{ padding: "1rem 1.125rem" }}>
                  <div className="flex-center spread" style={{ alignItems: "flex-start" }}>
                    <LumaFaceAvatar
                      size={40}
                      palette={user?.avatarPalette || "classic"}
                    />
                    <div
                      style={{
                        padding: "4px 10px",
                        borderRadius: 100,
                        background: "rgba(255,255,255,0.08)",
                        fontSize: 12.5,
                        fontWeight: 500,
                      }}
                    >
                      <span style={{ color: "rgba(255,255,255,0.65)" }}>
                        {isApproved
                          ? "Status · "
                          : existingRsvp.status === "waitlist"
                          ? "Status · "
                          : `${countdown.prefix} `}
                      </span>
                      <span style={{ color: isApproved ? "#7ee296" : "#e79a7d" }}>
                        {isApproved
                          ? "Going ✓"
                          : existingRsvp.status === "waitlist"
                          ? "Waitlisted"
                          : countdown.accent}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 600,
                      marginTop: 12,
                      lineHeight: 1.25,
                    }}
                  >
                    {isApproved
                      ? "You're In"
                      : existingRsvp.status === "waitlist"
                      ? "On Waiting List"
                      : "Pending Approval"}
                  </div>
                  <p
                    style={{
                      fontSize: 14,
                      color: "rgba(255,255,255,0.76)",
                      margin: "4px 0 0",
                    }}
                  >
                    {isApproved
                      ? `Your spot for ${event.title} is confirmed.`
                      : existingRsvp.status === "waitlist"
                      ? "We'll notify you if a spot becomes available."
                      : "We will let you know when the host approves your registration."}
                  </p>

                  {/* Action Pill Row */}
                  <div
                    className="flex-center spread"
                    style={{
                      marginTop: "1rem",
                      gap: "0.75rem",
                      flexWrap: "wrap",
                      position: "relative",
                    }}
                  >
                    <div className="flex-center" style={{ gap: 8, position: "relative", flexWrap: "wrap" }}>
                      {isApproved && (
                        <button
                          type="button"
                          onClick={() => navigate(`/ticket/${event.slug}`)}
                          className="event-action-pill"
                          style={{
                            background: "#ffffff",
                            color: "#151515",
                            borderColor: "#ffffff",
                            fontWeight: 600,
                          }}
                        >
                          <Ticket size={14} />
                          <span>Get Ticket</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowCalDropdown((v) => !v)}
                        className="event-action-pill"
                      >
                        <CalendarPlus size={14} />
                        <span>Add to Calendar</span>
                      </button>

                      {isApproved && (
                        <button
                          type="button"
                          onClick={() => setShowWalletModal(true)}
                          className="event-action-pill"
                        >
                          <GoogleWalletIcon size={15} />
                          <span>{isWalletSaved ? "In Google Wallet ✓" : "Google Wallet"}</span>
                        </button>
                      )}

                      {isApproved && latestEventEmail && (
                        <button
                          type="button"
                          onClick={() => setActiveEmailPreviewId(latestEventEmail.id)}
                          className="event-action-pill"
                        >
                          <Mail size={14} />
                          <span>Confirmation Email</span>
                        </button>
                      )}

                      {showCalDropdown && (
                        <div
                          className="account-menu-popover"
                          style={{ left: 0, right: "auto", width: 220, top: "calc(100% + 6px)" }}
                        >
                          <a
                            href={googleCalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="account-menu-item"
                            onClick={() => setShowCalDropdown(false)}
                          >
                            Google Calendar ↗
                          </a>
                          <button
                            type="button"
                            className="account-menu-item"
                            onClick={() => {
                              downloadEventIcs(event, user);
                              setShowCalDropdown(false);
                            }}
                          >
                            Download invite.ics
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowInviteModal(true)}
                      className="event-action-pill"
                    >
                      <Forward size={14} />
                      <span>Invite a Friend</span>
                    </button>
                  </div>

                  <p
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.68)",
                      margin: "0.95rem 0 0",
                    }}
                  >
                    No longer able to attend? Notify the host by{" "}
                    <button
                      type="button"
                      onClick={() => cancelRsvp(event.slug)}
                      style={{
                        background: "transparent",
                        border: "none",
                        padding: 0,
                        color: "#e28868",
                        fontSize: 13,
                        cursor: "pointer",
                        textDecoration: "underline",
                        textDecorationColor: "rgba(226,136,104,0.45)",
                      }}
                    >
                      cancelling your registration
                    </button>
                    .
                  </p>
                </div>

                {/* Get Ready for the Event Footer Row */}
                <button
                  type="button"
                  onClick={() => setShowReadyModal(true)}
                  className="event-get-ready-row"
                >
                  <div>
                    <div style={{ fontSize: 14.5, fontWeight: 500 }}>
                      Get Ready for the Event
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "rgba(255,255,255,0.58)",
                        marginTop: 2,
                      }}
                    >
                      Profile Complete · Reminder: {reminderSummary}
                    </div>
                  </div>
                  <ChevronRight size={16} color="rgba(255,255,255,0.55)" />
                </button>
              </div>
            ) : (
              <>
                <div className="event-reg-header">{event.registration.headerLabel}</div>
                <div style={{ padding: "1rem" }}>
                  <div className="flex-center" style={{ gap: "0.75rem" }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        background: "rgba(255,255,255,0.08)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {event.registration.mode === "closed" ? (
                        <MinusCircle size={17} />
                      ) : event.registration.mode === "tickets" ? (
                        <Calendar size={17} />
                      ) : (
                        <ApprovalRequiredIcon />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 500 }}>
                        {event.registration.statusTitle}
                      </div>
                      <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.74)" }}>
                        {event.registration.statusDesc}
                      </div>
                    </div>
                  </div>

                  {event.registration.promptText && (
                    <p
                      style={{
                        fontSize: 14.5,
                        color: "rgba(255,255,255,0.9)",
                        margin: "0.95rem 0 0.85rem",
                        paddingTop: "0.85rem",
                        borderTop: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {event.registration.promptText}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowApplyModal(true)}
                    className="lux-button medium primary solid"
                    style={{
                      width: "100%",
                      borderRadius: 16,
                      height: 40,
                      color: "#290700",
                      backgroundColor: "#ffffff",
                      marginTop: event.registration.mode === "closed" ? 12 : 0,
                    }}
                  >
                    {event.registration.buttonLabel}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* About Event */}
          <div>
            <div className="event-section-label flex-center spread">
              <span>About Event</span>
              <button
                type="button"
                onClick={() => setTranslated((v) => !v)}
                className="flex-center"
                title="Translate description"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "rgba(255,255,255,0.55)",
                  cursor: "pointer",
                  gap: 4,
                  fontSize: 12,
                }}
              >
                <Languages size={15} />
                {translated && <span>Original</span>}
              </button>
            </div>
            <div
              className="flex-column"
              style={{
                gap: "0.9rem",
                fontSize: 15.5,
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.9)",
              }}
            >
              {event.aboutBlocks
                ? event.aboutBlocks.map((blk, idx) =>
                    blk.type === "ul" ? (
                      <ul
                        key={idx}
                        style={{
                          margin: "0.15rem 0",
                          paddingLeft: "1.25rem",
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.35rem",
                        }}
                      >
                        {blk.items.map((itemRuns, itemIdx) => (
                          <li key={itemIdx}>
                            {itemRuns.map((run, rIdx) => (
                              <RichRun key={rIdx} run={run} linkColor={linkColor} />
                            ))}
                          </li>
                        ))}
                      </ul>
                    ) : blk.type === "h2" ? (
                      <h2
                        key={idx}
                        style={{
                          margin: "0.2rem 0 0",
                          fontSize: 21,
                          fontWeight: 600,
                          lineHeight: 1.3,
                          color: "#ffffff",
                        }}
                      >
                        {blk.runs.map((run, rIdx) => (
                          <RichRun key={rIdx} run={run} linkColor={linkColor} />
                        ))}
                      </h2>
                    ) : blk.type === "h3" ? (
                      <h3
                        key={idx}
                        style={{
                          margin: "0.35rem 0 0",
                          fontSize: 18,
                          fontWeight: 600,
                          lineHeight: 1.35,
                          color: "#ffffff",
                        }}
                      >
                        {blk.runs.map((run, rIdx) => (
                          <RichRun key={rIdx} run={run} linkColor={linkColor} />
                        ))}
                      </h3>
                    ) : (
                      <p key={idx} style={{ margin: 0 }}>
                        {blk.runs.map((run, rIdx) => (
                          <RichRun key={rIdx} run={run} linkColor={linkColor} />
                        ))}
                      </p>
                    )
                  )
                : (event.aboutParagraphs || []).map((p, idx) => (
                    <p key={idx} style={{ margin: 0 }}>
                      {p}
                    </p>
                  ))}
            </div>
          </div>

          {/* Location & Interactive Map */}
          <div>
            <div className="event-section-label">Location</div>
            {isApproved ? (
              <>
                <div style={{ fontSize: 15, fontWeight: 500 }}>{displayedVenue}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>
                  {displayedAddress}
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 15, fontWeight: 500 }}>
                  {event.venue === "Register to See Address" ||
                  event.venue === "Location Shown Upon Approval"
                    ? "Please register to see the exact location of this event."
                    : event.venue}
                </div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>
                  {event.venue === "Register to See Address" ||
                  event.venue === "Location Shown Upon Approval"
                    ? event.city
                    : event.address || event.city}
                </div>
              </>
            )}

            <BhopalMapCard
              lat={event.lat || 23.260441303241873}
              lng={event.lng || 77.41060207573152}
              city={event.city}
            />
          </div>
        </div>
      </main>

      {showApplyModal && (
        <RegistrationApplyModal
          event={event}
          onClose={() => setShowApplyModal(false)}
        />
      )}
      {showReadyModal && (
        <GetReadyModal
          event={event}
          existingRsvp={existingRsvp}
          onClose={() => setShowReadyModal(false)}
        />
      )}
      {showInviteModal && (
        <InviteFriendModal
          event={event}
          onClose={() => setShowInviteModal(false)}
        />
      )}
      {showWalletModal && (
        <GoogleWalletModal
          event={event}
          onClose={() => setShowWalletModal(false)}
        />
      )}

      {showContactModal && (
        <div
          className="luma-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowContactModal(false);
          }}
        >
          <div className="luma-modal-card" style={{ maxWidth: 420 }}>
            <div className="flex-center spread" style={{ marginBottom: "0.75rem" }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>
                Contact the Host
              </h2>
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                className="nav-icon-btn"
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.68)", margin: "0 0 0.75rem" }}>
              Send a message directly to {event.hosts?.[0]?.name || "the event organizers"}.
            </p>
            <textarea
              rows={4}
              className="luma-field-textarea"
              placeholder="Ask a question about the venue, timing, or registration..."
              value={contactText}
              onChange={(e) => setContactText(e.target.value)}
            />
            <button
              type="button"
              onClick={() => {
                if (!contactText.trim()) return;
                setContactSent(true);
                setContactText("");
                setShowContactModal(false);
              }}
              className="lux-button medium primary solid"
              style={{ width: "100%", borderRadius: 10, marginTop: 12 }}
            >
              Send Message
            </button>
          </div>
        </div>
      )}

      <LumaFooter />
    </div>
  );
}

function CategoryDetailView({ category }) {
  const { subscribedCategories, toggleSubscribeCategory } = useLumaStore();
  const [email, setEmail] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const isSubscribed = subscribedCategories.includes(category.slug);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!isSubscribed) toggleSubscribeCategory(category.slug);
  };

  const featuredCategoryEvents = Object.values(SAMPLE_EVENTS).filter((ev) => {
    if (category.slug === "ai") {
      const q = searchTerm.trim().toLowerCase();
      if (q) {
        return `${ev.title} ${ev.city}`.toLowerCase().includes(q);
      }
      return (
        ev.city?.toLowerCase().includes("bhopal") ||
        ev.calendarSlug === "claudecommunity" ||
        ev.categorySlug === "ai"
      );
    }
    return ev.categorySlug === category.slug;
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
      <SubpageNav activeRoute="discover" />

      <section className="category-hero">
        <div>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 600, margin: "0 0 0.75rem" }}>
            {category.name}
          </h1>
          <div
            className="flex-center"
            style={{
              gap: "1rem",
              fontSize: 14,
              color: "var(--secondary-color-alpha)",
              paddingBottom: "1.25rem",
              borderBottom: "1px solid var(--divider-color)",
            }}
          >
            <span className="flex-center" style={{ gap: 6 }}>
              <Calendar size={15} color="rgba(255,255,255,0.5)" />
              {category.eventCount}
            </span>
            <span className="flex-center" style={{ gap: 6 }}>
              <Users size={15} color="rgba(255,255,255,0.5)" />
              {category.subscribers}
            </span>
          </div>

          <p
            style={{
              fontSize: 16,
              color: "var(--secondary-color-alpha)",
              margin: "1.25rem 0 1.5rem",
              lineHeight: 1.55,
            }}
          >
            {category.description}
          </p>

          <form
            onSubmit={handleSubscribe}
            className="flex-center"
            style={{ gap: "0.5rem", flexWrap: "wrap" }}
          >
            <input
              type="email"
              placeholder="me@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                height: 38,
                padding: "0 14px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
                fontSize: 14,
                outline: "none",
                width: 210,
              }}
            />
            <button type="submit" className="lux-button medium primary solid round">
              {isSubscribed ? "Subscribed ✓" : "Subscribe"}
            </button>
          </form>
        </div>

        <div className="category-showcase-card">
          <div className="flex-center spread" style={{ alignItems: "flex-start" }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src={category.icon} alt="" style={{ width: 24, height: 24 }} />
            </div>
            <div
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
                fontSize: 10,
                letterSpacing: "0.08em",
                color: "rgba(255,255,255,0.22)",
                lineHeight: 1.4,
              }}
            >
              {category.keywords.join(" ")}
            </div>
          </div>

          <div className="category-showcase-circle">
            <img src={category.showcaseImage} alt={category.name} />
          </div>

          <div
            className="flex-center spread"
            style={{ fontSize: 11, letterSpacing: "0.06em" }}
          >
            <span style={{ color: "rgba(255,255,255,0.38)" }}>DISCOVER</span>
            <span>
              <span style={{ color: category.cardAccent, fontWeight: 600 }}>
                {category.name.toUpperCase()}
              </span>{" "}
              <span style={{ color: "rgba(255,255,255,0.38)" }}>EVENTS</span>
            </span>
          </div>
        </div>
      </section>

      <section
        className="zm-container"
        style={{
          maxWidth: 960,
          padding: "2rem 1rem 1rem",
          borderTop: "1px solid var(--divider-color)",
        }}
      >
        <div className="flex-center spread" style={{ marginBottom: "1rem", flexWrap: "wrap", gap: 10 }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            {category.slug === "ai" ? "Claude Community & AI Events" : "Upcoming Events"}
          </h2>

          {category.slug === "ai" && (
            <div style={{ position: "relative" }}>
              <Search
                size={14}
                style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.4)",
                }}
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Bhopal, Claude..."
                className="luma-field-input"
                style={{ paddingLeft: 30, height: 34, width: 220, fontSize: 13 }}
              />
            </div>
          )}
        </div>

        <div className="flex-column" style={{ gap: "0.75rem" }}>
          {featuredCategoryEvents.slice(0, 12).map((ev) => (
            <Link
              key={ev.slug}
              to={`/${ev.slug}`}
              className="discover-cat-card spread"
            >
              <div className="flex-center" style={{ gap: "1rem" }}>
                <img
                  src={ev.cover}
                  alt={ev.title}
                  style={{ width: 58, height: 58, borderRadius: 10, objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: 12.5, color: "var(--tertiary-color-alpha)" }}>
                    {ev.dateLabel} · {ev.timeLabel}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: 15.5 }}>{ev.title}</div>
                  <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                    {ev.city}
                  </div>
                </div>
              </div>
              <span style={{ fontSize: 13, color: "#d97757" }}>View →</span>
            </Link>
          ))}
        </div>

        <h2 className="section-title" style={{ marginTop: "2.5rem" }}>
          Popular Calendars
        </h2>
        <div className="discover-cal-grid">
          <Link to="/claudecommunity?k=c" className="discover-cal-card">
            <img
              src={CLAUDE_COMMUNITY_CALENDAR.avatarSmall}
              alt={CLAUDE_COMMUNITY_CALENDAR.name}
              style={{ width: 44, height: 44, borderRadius: 8, marginBottom: 10 }}
            />
            <div style={{ fontWeight: 500, marginBottom: 4 }}>
              {CLAUDE_COMMUNITY_CALENDAR.name}
            </div>
            <p className="community-desc">{CLAUDE_COMMUNITY_CALENDAR.bio}</p>
          </Link>
          {GLOBAL_COMMUNITIES.slice(0, 2).map((cal) => (
            <Link
              key={cal.slug}
              to={`/${cal.slug}?k=c`}
              className="discover-cal-card"
            >
              <img
                src={cal.avatar}
                alt={cal.name}
                style={{ width: 44, height: 44, borderRadius: 8, marginBottom: 10 }}
              />
              <div style={{ fontWeight: 500, marginBottom: 4 }}>{cal.name}</div>
              <p className="community-desc">{cal.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <LumaFooter />
    </div>
  );
}

function CalendarOrCityView({ item, kind }) {
  const { followedCalendars, toggleFollow } = useLumaStore();
  const isFollowing = followedCalendars.includes(item.slug);
  const eventsList = Object.values(SAMPLE_EVENTS);

  return (
    <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
      <SubpageNav />
      <main className="discover-container" style={{ maxWidth: 880 }}>
        <div
          className="flex-center spread"
          style={{
            paddingBottom: "1.75rem",
            borderBottom: "1px solid var(--divider-color)",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div className="flex-center" style={{ gap: "1rem" }}>
            {kind === "city" ? (
              <div
                className="city-badge"
                style={{ width: 56, height: 56, backgroundColor: item.color }}
              >
                <img src={item.icon} alt="" style={{ width: 32, height: 32 }} />
              </div>
            ) : (
              <img
                src={item.avatar}
                alt={item.name || item.title}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  background: "#fff",
                  objectFit: "cover",
                }}
              />
            )}
            <div>
              <h1 style={{ fontSize: "1.75rem", fontWeight: 600, margin: "0 0 4px" }}>
                {item.name || item.title}
              </h1>
              <div style={{ fontSize: 14, color: "var(--tertiary-color-alpha)" }}>
                {kind === "city"
                  ? `${item.eventCount} upcoming`
                  : `${item.subscribers || ""} ${
                      item.city ? `· ${item.city} (${item.dateRange})` : ""
                    }`}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleFollow(item.slug)}
            className={`lux-button small round ${
              isFollowing ? "primary solid" : "light solid"
            }`}
            style={{ padding: "0 16px", height: 34 }}
          >
            {isFollowing ? "Following ✓" : "Follow"}
          </button>
        </div>

        {item.description && (
          <p
            style={{
              fontSize: 15,
              color: "var(--secondary-color-alpha)",
              margin: "1.25rem 0 0",
              maxWidth: 640,
            }}
          >
            {item.description}
          </p>
        )}

        <section className="discover-section">
          <h2 className="discover-section-title">Upcoming Events</h2>
          <div className="flex-column" style={{ gap: "0.75rem" }}>
            {eventsList.slice(0, 8).map((ev) => (
              <Link
                key={ev.slug}
                to={`/${ev.slug}`}
                className="discover-cat-card spread"
              >
                <div className="flex-center" style={{ gap: "1rem" }}>
                  <img
                    src={ev.cover}
                    alt=""
                    style={{ width: 64, height: 64, borderRadius: 10, objectFit: "cover" }}
                  />
                  <div>
                    <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                      {ev.dateLabel} · {ev.timeLabel}
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 500, margin: "2px 0" }}>
                      {ev.title}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--tertiary-color-alpha)" }}>
                      {ev.venue} · {ev.city}
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: 14, color: "var(--tertiary-color-alpha)" }}>
                  View →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <LumaFooter />
    </div>
  );
}

const LEGAL_PAGES = {
  terms: {
    title: "Terms of Service",
    body: "Welcome to Luma. These Terms of Service govern your use of Luma's event hosting, ticketing, and community discovery platform.",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    body: "Luma respects your privacy and collects only the information needed to deliver event invitations, tickets, reminders, and community updates.",
  },
  security: {
    title: "Security",
    body: "Luma protects organiser and attendee data with encryption in transit and at rest, passkey & two-factor authentication, and continuous monitoring.",
  },
  dmca: {
    title: "DMCA Policy",
    body: "Luma responds promptly to notices of alleged copyright infringement submitted in accordance with the Digital Millennium Copyright Act.",
  },
  help: {
    title: "Luma Help Centre",
    body: "Find answers on hosting events, selling tickets with Stripe, customising calendar invitations, and managing guest approvals.",
  },
};

export function DynamicSlugPage() {
  const { slug } = useParams();
  const { createdEvents } = useLumaStore();

  if (slug === "claudecommunity") {
    return <CalendarDirectoryView mode="claudecommunity" />;
  }
  if (slug === "bhopal") {
    return <CalendarDirectoryView mode="bhopal" />;
  }

  const createdMatch = createdEvents.find((e) => e.slug === slug);
  if (createdMatch) return <EventDetailView event={createdMatch} />;

  if (slug && SAMPLE_EVENTS[slug]) {
    return <EventDetailView event={SAMPLE_EVENTS[slug]} />;
  }

  const categoryMatch = CATEGORIES.find((c) => c.slug === slug);
  if (categoryMatch) return <CategoryDetailView category={categoryMatch} />;

  const communityMatch = GLOBAL_COMMUNITIES.find((c) => c.slug === slug);
  if (communityMatch) return <CalendarOrCityView item={communityMatch} kind="calendar" />;

  const majorMatch = UPCOMING_MAJOR_EVENTS.find((m) => m.slug === slug);
  if (majorMatch) return <CalendarOrCityView item={majorMatch} kind="major" />;

  const cityMatch = ALL_CITIES.find((c) => c.slug === slug);
  if (cityMatch) return <CalendarOrCityView item={cityMatch} kind="city" />;

  if (slug && LEGAL_PAGES[slug]) {
    const doc = LEGAL_PAGES[slug];
    return (
      <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
        <SubpageNav />
        <main className="discover-container" style={{ maxWidth: 680 }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 600, marginBottom: "1rem" }}>
            {doc.title}
          </h1>
          <p style={{ color: "var(--secondary-color-alpha)", lineHeight: 1.7 }}>
            {doc.body}
          </p>
        </main>
        <LumaFooter />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--primary-bg-color)" }}>
      <SubpageNav />
      <main className="discover-container text-center" style={{ paddingTop: "5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 600, marginBottom: "0.75rem" }}>
          Page Not Found
        </h1>
        <p style={{ color: "var(--tertiary-color-alpha)", marginBottom: "1.5rem" }}>
          We couldn&apos;t find the event or calendar at /{slug}.
        </p>
        <Link to="/discover" className="lux-button medium primary solid round">
          Discover Events
        </Link>
      </main>
      <LumaFooter />
    </div>
  );
}
