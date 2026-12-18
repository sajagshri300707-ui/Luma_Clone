import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  QrCode,
  XCircle,
} from "lucide-react";
import { SAMPLE_EVENTS } from "../data/lumaData";
import { useLumaStore } from "../context/LumaStoreContext";
import { ConfirmationEmailModal } from "./ConfirmationEmailModal";
import { LumaFaceAvatar } from "./LumaIcons";

export function AccountMenu() {
  const {
    user,
    signOut,
    rsvps,
    createdEvents,
    notifications,
    sentEmails,
    activeEmailPreviewId,
    setActiveEmailPreviewId,
    approvePendingRsvp,
    cancelRsvp,
    markNotificationsRead,
  } = useLumaStore();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [approvingSlug, setApprovingSlug] = useState(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setMenuOpen(false);
        setNotifOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const allEventsMap = useMemo(() => {
    const map = { ...SAMPLE_EVENTS };
    createdEvents.forEach((ev) => {
      map[ev.slug] = ev;
    });
    return map;
  }, [createdEvents]);

  const pendingEntries = useMemo(() => {
    return Object.entries(rsvps || {})
      .filter(([, rec]) => rec?.status === "pending" || rec?.status === "requested")
      .map(([slug, rec]) => ({ slug, rec, event: allEventsMap[slug] }))
      .filter((x) => Boolean(x.event));
  }, [rsvps, allEventsMap]);

  if (!user) return null;

  const unreadCount =
    notifications.filter((n) => !n.read).length + pendingEntries.length;

  const toggleNotifs = () => {
    setMenuOpen(false);
    setNotifOpen((prev) => {
      const next = !prev;
      if (next) markNotificationsRead();
      return next;
    });
  };

  const toggleMenu = () => {
    setNotifOpen(false);
    setMenuOpen((prev) => !prev);
  };

  const handleApproveFromBell = async (slug) => {
    setApprovingSlug(slug);
    const emailRec = await approvePendingRsvp(slug);
    setApprovingSlug(null);
    if (emailRec) {
      setNotifOpen(false);
      setActiveEmailPreviewId(emailRec.id);
    }
  };

  const activeEmailRecord = activeEmailPreviewId
    ? sentEmails.find((e) => e.id === activeEmailPreviewId)
    : null;
  const activeEmailEvent = activeEmailRecord
    ? allEventsMap[activeEmailRecord.slug]
    : null;

  return (
    <div className="nav-user-cluster" ref={wrapRef}>
      {/* Notification Bell */}
      <button
        type="button"
        className="nav-icon-btn"
        aria-label="Notifications"
        aria-expanded={notifOpen}
        onClick={toggleNotifs}
      >
        <Bell size={16} strokeWidth={1.75} />
        {unreadCount > 0 && <span className="nav-notif-dot" />}
      </button>

      {/* Luma Blob Face Avatar */}
      <button
        type="button"
        className="nav-avatar-btn"
        aria-label={`Account menu for ${user.name}`}
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        <LumaFaceAvatar
          size={26}
          palette={user.avatarPalette || "classic"}
        />
      </button>

      {/* Notifications & Host Approvals Popover */}
      {notifOpen && (
        <div
          className="notif-menu-popover"
          style={{ width: 340 }}
          role="dialog"
          aria-label="Notifications"
        >
          <div
            className="flex-center spread"
            style={{
              padding: "6px 8px 8px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              marginBottom: 8,
            }}
          >
            <span style={{ fontSize: 13.5, fontWeight: 600 }}>Notifications</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.52)" }}>
              {pendingEntries.length > 0
                ? `${pendingEntries.length} pending approval`
                : "All caught up"}
            </span>
          </div>

          {/* Pending Approvals Section directly inside Bell */}
          {pendingEntries.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "#f0997b",
                  padding: "0 6px 6px",
                }}
              >
                Pending Approvals
              </div>
              <div className="flex-column" style={{ gap: 6 }}>
                {pendingEntries.map(({ slug, rec, event }) => (
                  <div
                    key={slug}
                    style={{
                      padding: "10px",
                      borderRadius: 10,
                      background: "rgba(217,119,87,0.1)",
                      border: "1px solid rgba(217,119,87,0.28)",
                    }}
                  >
                    <div className="flex-center" style={{ gap: 10 }}>
                      <img
                        src={event.cover}
                        alt={event.title}
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 7,
                          objectFit: "cover",
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <Link
                          to={`/${slug}`}
                          onClick={() => setNotifOpen(false)}
                          style={{
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: "#fff",
                            display: "block",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {event.title}
                        </Link>
                        <div
                          className="flex-center"
                          style={{
                            gap: 4,
                            fontSize: 12,
                            color: "rgba(255,255,255,0.68)",
                            marginTop: 2,
                          }}
                        >
                          <Clock size={11} />
                          <span
                            style={{
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {rec.answers?.name || user.name} · {rec.answers?.email || user.email}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-center" style={{ gap: 6, marginTop: 9 }}>
                      <button
                        type="button"
                        disabled={approvingSlug === slug}
                        onClick={() => handleApproveFromBell(slug)}
                        style={{
                          flex: 1,
                          height: 30,
                          borderRadius: 8,
                          border: "none",
                          background: "#ffffff",
                          color: "#151515",
                          fontSize: 12.5,
                          fontWeight: 600,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          cursor: "pointer",
                        }}
                      >
                        <Check size={14} />
                        <span>
                          {approvingSlug === slug
                            ? "Approving..."
                            : "Approve & Send Mail"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => cancelRsvp(slug)}
                        title="Decline / Cancel"
                        style={{
                          height: 30,
                          padding: "0 9px",
                          borderRadius: 8,
                          border: "1px solid rgba(255,255,255,0.12)",
                          background: "rgba(255,255,255,0.06)",
                          color: "rgba(255,255,255,0.75)",
                          fontSize: 12,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          cursor: "pointer",
                        }}
                      >
                        <XCircle size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sent Confirmation Emails & Activity */}
          {notifications.length === 0 && pendingEntries.length === 0 ? (
            <div
              style={{
                padding: "1.25rem 0.75rem",
                textAlign: "center",
                fontSize: 13,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              No notifications yet. Request to join an event to see pending approvals &amp; email confirmations here.
            </div>
          ) : (
            <div className="flex-column" style={{ gap: 6 }}>
              {notifications.slice(0, 8).map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: "9px 10px",
                    borderRadius: 9,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="flex-center" style={{ gap: 8, alignItems: "flex-start" }}>
                    <CheckCircle2
                      size={15}
                      color={n.kind === "approved" ? "#52cc71" : "#d97757"}
                      style={{ marginTop: 2, flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: "#fff" }}>
                        {n.title}
                      </div>
                      {n.body && (
                        <div
                          style={{
                            fontSize: 12,
                            color: "rgba(255,255,255,0.58)",
                            marginTop: 2,
                          }}
                        >
                          {n.body}
                        </div>
                      )}

                      {n.kind === "approved" && n.slug && (
                        <div className="flex-center" style={{ gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                          {n.emailId && (
                            <button
                              type="button"
                              onClick={() => {
                                setNotifOpen(false);
                                setActiveEmailPreviewId(n.emailId);
                              }}
                              className="event-action-pill"
                              style={{ height: 26, fontSize: 12, padding: "0 9px" }}
                            >
                              <Mail size={12} /> Open Mail
                            </button>
                          )}
                          <Link
                            to={`/${n.slug}`}
                            onClick={() => setNotifOpen(false)}
                            className="event-action-pill"
                            style={{ height: 26, fontSize: 12, padding: "0 9px" }}
                          >
                            Event Page
                          </Link>
                          <Link
                            to={`/ticket/${n.slug}`}
                            onClick={() => setNotifOpen(false)}
                            className="event-action-pill"
                            style={{
                              height: 26,
                              fontSize: 12,
                              padding: "0 9px",
                              background: "rgba(82,204,113,0.16)",
                              color: "#8ce9a2",
                            }}
                          >
                            <QrCode size={12} /> Get Ticket
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Account Menu Dropdown */}
      {menuOpen && (
        <div className="account-menu-popover" role="menu">
          <div className="account-menu-header">
            <LumaFaceAvatar
              size={34}
              palette={user.avatarPalette || "classic"}
            />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="account-menu-name">{user.name}</div>
              <div className="account-menu-email">{user.email}</div>
            </div>
          </div>

          <div className="account-menu-divider" />

          <Link
            to="/profile"
            role="menuitem"
            className="account-menu-item"
            onClick={() => setMenuOpen(false)}
          >
            View Profile
          </Link>
          <Link
            to="/settings"
            role="menuitem"
            className="account-menu-item"
            onClick={() => setMenuOpen(false)}
          >
            Settings
          </Link>
          <button
            type="button"
            role="menuitem"
            className="account-menu-item"
            onClick={() => {
              setMenuOpen(false);
              signOut();
              navigate("/");
            }}
          >
            Sign Out
          </button>
        </div>
      )}

      {activeEmailRecord && activeEmailEvent && (
        <ConfirmationEmailModal
          emailRecord={activeEmailRecord}
          event={activeEmailEvent}
          onClose={() => setActiveEmailPreviewId(null)}
        />
      )}
    </div>
  );
}
