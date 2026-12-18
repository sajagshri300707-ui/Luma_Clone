import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, CheckCircle2 } from "lucide-react";
import { useLumaStore } from "../context/LumaStoreContext";
import { LumaFaceAvatar } from "./LumaIcons";

export function AccountMenu() {
  const {
    user,
    signOut,
    notifications,
    markNotificationsRead,
  } = useLumaStore();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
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

  if (!user) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const toggleNotifs = () => {
    setMenuOpen(false);
    setNotifOpen((prev) => {
      const next = !prev;
      if (next && unreadCount > 0) {
        markNotificationsRead();
      }
      return next;
    });
  };

  const toggleMenu = () => {
    setNotifOpen(false);
    setMenuOpen((prev) => !prev);
  };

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

      {/* Notifications Popover */}
      {notifOpen && (
        <div className="notif-menu-popover" role="dialog" aria-label="Notifications">
          <div
            className="flex-center spread"
            style={{
              padding: "6px 8px 8px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              marginBottom: 6,
            }}
          >
            <span style={{ fontSize: 13.5, fontWeight: 600 }}>Notifications</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.48)" }}>
              {notifications.length > 0 ? "Up to date" : "All caught up"}
            </span>
          </div>

          {notifications.length === 0 ? (
            <div
              style={{
                padding: "1.25rem 0.75rem",
                textAlign: "center",
                fontSize: 13,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              No notifications yet. Request to join an event or follow a calendar to see updates here.
            </div>
          ) : (
            <div className="flex-column" style={{ gap: 4 }}>
              {notifications.slice(0, 8).map((n) => (
                <Link
                  key={n.id}
                  to={n.slug ? `/${n.slug}` : "/home"}
                  onClick={() => setNotifOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 8,
                    padding: "8px 10px",
                    borderRadius: 8,
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <CheckCircle2
                    size={15}
                    color="#d97757"
                    style={{ marginTop: 2, flexShrink: 0 }}
                  />
                  <div>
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
                  </div>
                </Link>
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
    </div>
  );
}
