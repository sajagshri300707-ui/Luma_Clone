import React, { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "luma_clone_state_v2";

const LumaStoreContext = createContext(null);

function normalizeHandle(raw, fallbackEmail = "") {
  const base = (raw || fallbackEmail.split("@")[0] || "member")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "")
    .slice(0, 24);
  return base || "member";
}

function buildAccountObject(data = {}, existing = {}) {
  const email = (data.email ?? existing.email ?? "").trim();
  const phone = (data.phone ?? existing.phone ?? "").trim();
  const identifier = email || phone || "guest@luma.com";
  const rawName = (data.name ?? existing.name ?? "").trim();
  const derivedName =
    rawName ||
    (email
      ? email
          .split("@")[0]
          .replace(/[._-]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase())
      : phone || "Guest");

  const handle = normalizeHandle(data.handle ?? existing.handle ?? rawName, email || derivedName);

  return {
    id: existing.id || `usr-${handle}`,
    name: derivedName,
    email: email || (phone ? `${handle}@phone.luma` : "guest@luma.com"),
    phone: phone || "",
    handle,
    bio: data.bio ?? existing.bio ?? "",
    avatarPalette: data.avatarPalette ?? existing.avatarPalette ?? "classic",
    reminders: {
      sms: data.reminders?.sms ?? existing.reminders?.sms ?? true,
      email: data.reminders?.email ?? existing.reminders?.email ?? true,
      whatsapp: data.reminders?.whatsapp ?? existing.reminders?.whatsapp ?? false,
    },
    joinedAt: existing.joinedAt || "December 2026",
    hasPasskey: data.hasPasskey ?? existing.hasPasskey ?? false,
    provider: data.provider ?? existing.provider ?? "email",
    profileComplete: Boolean(derivedName && (email || phone)),
  };
}

export function LumaStoreProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState({});
  const [followedCalendars, setFollowedCalendars] = useState([]);
  const [subscribedCategories, setSubscribedCategories] = useState([]);
  const [rsvps, setRsvps] = useState({});
  const [createdEvents, setCreatedEvents] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawV2 = window.localStorage.getItem(STORAGE_KEY);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        if (parsed.user) setUser(parsed.user);
        if (parsed.accounts && typeof parsed.accounts === "object") {
          setAccounts(parsed.accounts);
        }
        if (Array.isArray(parsed.followedCalendars)) {
          setFollowedCalendars(parsed.followedCalendars);
        }
        if (Array.isArray(parsed.subscribedCategories)) {
          setSubscribedCategories(parsed.subscribedCategories);
        }
        if (parsed.rsvps && typeof parsed.rsvps === "object") {
          setRsvps(parsed.rsvps);
        }
        if (Array.isArray(parsed.createdEvents)) {
          setCreatedEvents(parsed.createdEvents);
        }
        if (Array.isArray(parsed.notifications)) {
          setNotifications(parsed.notifications);
        }
      } else {
        const rawV1 = window.localStorage.getItem("luma_clone_state_v1");
        if (rawV1) {
          const parsed = JSON.parse(rawV1);
          if (parsed.user) {
            const migrated = buildAccountObject(parsed.user);
            setUser(migrated);
            setAccounts({ [migrated.email.toLowerCase()]: migrated });
          }
          if (Array.isArray(parsed.followedCalendars)) {
            setFollowedCalendars(parsed.followedCalendars);
          }
          if (Array.isArray(parsed.subscribedCategories)) {
            setSubscribedCategories(parsed.subscribedCategories);
          }
          if (parsed.rsvps && typeof parsed.rsvps === "object") {
            setRsvps(parsed.rsvps);
          }
          if (Array.isArray(parsed.createdEvents)) {
            setCreatedEvents(parsed.createdEvents);
          }
        }
      }
    } catch {
      // Ignore invalid localStorage payload
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          accounts,
          followedCalendars,
          subscribedCategories,
          rsvps,
          createdEvents,
          notifications,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    user,
    accounts,
    followedCalendars,
    subscribedCategories,
    rsvps,
    createdEvents,
    notifications,
  ]);

  const signIn = (emailOrPhone, nameOrData) => {
    const cleanedKey = (emailOrPhone || "").trim().toLowerCase() || "guest@luma.com";
    const extra =
      typeof nameOrData === "string"
        ? { name: nameOrData }
        : nameOrData && typeof nameOrData === "object"
        ? nameOrData
        : {};
    const existing = accounts[cleanedKey] || {};
    const nextUser = buildAccountObject(
      {
        ...(cleanedKey.includes("@") ? { email: cleanedKey } : { phone: cleanedKey }),
        ...extra,
      },
      existing
    );
    const key = (nextUser.email || cleanedKey).toLowerCase();
    setAccounts((prev) => ({ ...prev, [key]: nextUser }));
    setUser(nextUser);
    return nextUser;
  };

  const updateProfile = (patch) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = buildAccountObject(patch, prev);
      const key = updated.email.toLowerCase();
      setAccounts((accPrev) => ({ ...accPrev, [key]: updated }));
      return updated;
    });
  };

  const signOut = () => {
    setUser(null);
  };

  const toggleFollow = (slug) => {
    setFollowedCalendars((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const toggleSubscribeCategory = (slug) => {
    setSubscribedCategories((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const pushNotification = (note) => {
    setNotifications((prev) => [
      {
        id: `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        read: false,
        ...note,
      },
      ...prev.slice(0, 24),
    ]);
  };

  const markNotificationsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const rsvpEvent = (slug, status, ticketLabel, extra = {}) => {
    const entry = {
      status,
      ticketLabel,
      answers: extra.answers || null,
      eventTitle: extra.eventTitle || "",
      createdAt: new Date().toISOString(),
    };
    setRsvps((prev) => ({
      ...prev,
      [slug]: entry,
    }));
    if (extra.eventTitle) {
      pushNotification({
        slug,
        title:
          status === "requested" || status === "pending"
            ? `Pending Approval · ${extra.eventTitle}`
            : status === "approved" || status === "going"
            ? `Approved! You're Going · ${extra.eventTitle}`
            : `Waitlisted · ${extra.eventTitle}`,
        body:
          status === "requested" || status === "pending"
            ? "We will let you know when the host approves your registration."
            : "Your spot is confirmed and added to your events.",
      });
    }
  };

  const cancelRsvp = (slug) => {
    setRsvps((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
  };

  const addCreatedEvent = (event) => {
    setCreatedEvents((prev) => [event, ...prev.filter((e) => e.slug !== event.slug)]);
  };

  return (
    <LumaStoreContext.Provider
      value={{
        user,
        accounts,
        followedCalendars,
        subscribedCategories,
        rsvps,
        createdEvents,
        notifications,
        hydrated,
        signIn,
        updateProfile,
        signOut,
        toggleFollow,
        toggleSubscribeCategory,
        rsvpEvent,
        cancelRsvp,
        addCreatedEvent,
        pushNotification,
        markNotificationsRead,
      }}
    >
      {children}
    </LumaStoreContext.Provider>
  );
}

export function useLumaStore() {
  const ctx = useContext(LumaStoreContext);
  if (!ctx) {
    throw new Error("useLumaStore must be used inside LumaStoreProvider");
  }
  return ctx;
}
