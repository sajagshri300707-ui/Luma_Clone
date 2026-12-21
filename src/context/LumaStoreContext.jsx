import React, { createContext, useContext, useEffect, useState } from "react";
import { SAMPLE_EVENTS } from "../data/lumaData";
import {
  buildConfirmationEmailHtml,
  buildIcsContent,
  buildPkpassBase64,
  getApprovalSubject,
  getEmailHeaderIdentity,
  getPkpassFilename,
} from "../utils/icsAndEmail";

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
  const rawName = (data.name ?? existing.name ?? "").trim();
  const derivedName =
    rawName ||
    (email
      ? email
          .split("@")[0]
          .replace(/[._-]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase())
      : phone || "Guest");

  const handle = normalizeHandle(
    data.handle ?? existing.handle ?? rawName,
    email || derivedName
  );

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
  const [sentEmails, setSentEmails] = useState([]);
  const [activeEmailPreviewId, setActiveEmailPreviewId] = useState(null);
  const [walletAccount, setWalletAccount] = useState(null);
  const [addedToWallet, setAddedToWallet] = useState({});
  const [checkedInTickets, setCheckedInTickets] = useState({});
  const [authConfig, setAuthConfig] = useState({
    emailAuthEnabled: true,
    googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || "",
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawV2 = window.localStorage.getItem(STORAGE_KEY);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        if (parsed.user && parsed.user.verified) setUser(parsed.user);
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
        if (Array.isArray(parsed.sentEmails)) {
          setSentEmails(parsed.sentEmails);
        }
        if (parsed.walletAccount) {
          setWalletAccount(parsed.walletAccount);
        }
        if (parsed.addedToWallet && typeof parsed.addedToWallet === "object") {
          setAddedToWallet(parsed.addedToWallet);
        }
        if (parsed.checkedInTickets && typeof parsed.checkedInTickets === "object") {
          setCheckedInTickets(parsed.checkedInTickets);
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

  // Hydrate server-verified HttpOnly session cookie from /api/auth
  useEffect(() => {
    fetch("/api/auth", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setAuthConfig({
          emailAuthEnabled: Boolean(data.emailAuthEnabled),
          googleClientId:
            data.googleClientId || import.meta.env.VITE_GOOGLE_CLIENT_ID || "",
        });
        if (data.user && data.user.email) {
          setAccounts((prev) => {
            const key = data.user.email.toLowerCase();
            const existing = prev[key] || {};
            const merged = buildAccountObject(
              {
                ...data.user,
                name: data.user.name || existing.name || "",
                verified: true,
              },
              existing
            );
            setUser(merged);
            return { ...prev, [key]: merged };
          });
        }
      })
      .catch(() => {});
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
          sentEmails: sentEmails.slice(0, 12),
          walletAccount,
          addedToWallet,
          checkedInTickets,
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
    sentEmails,
    walletAccount,
    addedToWallet,
    checkedInTickets,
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
        verified: Boolean(extra.verified),
      },
      existing
    );
    const key = (nextUser.email || cleanedKey).toLowerCase();
    setAccounts((prev) => ({ ...prev, [key]: nextUser }));
    setUser(nextUser);
    return nextUser;
  };

  const sendLoginCode = async (email) => {
    const resp = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "send-otp", email }),
    });
    return resp.json().catch(() => ({ ok: false, error: "Could not reach auth server." }));
  };

  const verifyLoginCode = async (email, code, challengeToken) => {
    const resp = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "verify-otp", email, code, challengeToken }),
    });
    const data = await resp.json().catch(() => ({ ok: false, error: "Verification failed." }));
    if (data.ok && data.user) {
      const key = data.user.email.toLowerCase();
      const existing = accounts[key];
      const merged = buildAccountObject(
        {
          ...data.user,
          name: existing?.name || data.user.name || "",
          verified: true,
        },
        existing || {}
      );
      setAccounts((prev) => ({ ...prev, [key]: merged }));
      if (existing?.name) {
        setUser(merged);
      }
      return { ...data, existingUser: Boolean(existing?.name), mergedUser: merged };
    }
    return data;
  };

  const verifyGoogleIdToken = async (idToken) => {
    const resp = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "google", idToken }),
    });
    const data = await resp.json().catch(() => ({ ok: false, error: "Google sign-in failed." }));
    if (data.ok && data.user) {
      const merged = signIn(data.user.email, {
        name: data.user.name,
        avatarUrl: data.user.picture,
        provider: "google",
        verified: true,
      });
      return { ok: true, user: merged };
    }
    return data;
  };

  const updateProfile = (patch) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = buildAccountObject({ ...patch, verified: prev.verified }, prev);
      const key = updated.email.toLowerCase();
      setAccounts((accPrev) => ({ ...accPrev, [key]: updated }));
      if (patch.name) {
        fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ action: "update-session-name", name: patch.name }),
        }).catch(() => {});
      }
      return updated;
    });
  };

  const signOut = () => {
    fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "logout" }),
    }).catch(() => {});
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
    const item = {
      id: `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      read: false,
      ...note,
    };
    setNotifications((prev) => [item, ...prev.slice(0, 24)]);
    return item;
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
      ticketToken:
        extra.ticketToken ||
        `LUMA-${slug.toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    setRsvps((prev) => ({
      ...prev,
      [slug]: entry,
    }));
    if (extra.eventTitle) {
      pushNotification({
        slug,
        kind: status === "requested" || status === "pending" ? "pending" : "approved",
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

  const approvePendingRsvp = async (slug) => {
    const existing = rsvps[slug] || {};
    const allEventsMap = { ...SAMPLE_EVENTS };
    createdEvents.forEach((ev) => {
      allEventsMap[ev.slug] = ev;
    });
    const event = allEventsMap[slug];
    if (!event) return null;

    const targetEmail =
      existing.answers?.email || user?.email || "guest@luma.com";
    const targetName = existing.answers?.name || user?.name || "Guest";
    const targetUser = {
      name: targetName,
      email: targetEmail,
    };

    const ticketToken =
      existing.ticketToken ||
      `LUMA-${slug.toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    const updatedRsvp = {
      ...existing,
      status: "approved",
      approvedAt: new Date().toISOString(),
      ticketToken,
      eventTitle: event.title,
    };

    setRsvps((prev) => ({
      ...prev,
      [slug]: updatedRsvp,
    }));

    const origin =
      typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const icsContent = buildIcsContent(event, targetUser, origin);
    const pkpassBase64 = buildPkpassBase64(event, targetUser, origin);
    const pkpassFilename = getPkpassFilename(event);
    const html = buildConfirmationEmailHtml(event, targetUser, origin, { assetMode: "cid" });
    const subject = getApprovalSubject(event);
    const { organizerName, fromEmail, replyToEmail } = getEmailHeaderIdentity(event);

    let sentLive = false;
    let deliveryNote = "Email & invite.ics generated in Luma Mail Preview";

    try {
      const resp = await fetch("/api/send-approval-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: targetEmail,
          subject,
          fromName: organizerName,
          replyTo: replyToEmail,
          html,
          icsContent,
          pkpassBase64,
          pkpassFilename,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        sentLive = Boolean(data.sentLive);
        if (sentLive) {
          deliveryNote = `Confirmation email sent to ${targetEmail} ✓`;
        } else {
          deliveryNote = data.error || data.reason || `Email generated for ${targetEmail}`;
        }
      }
    } catch {
      deliveryNote = `Confirmation email generated for ${targetEmail}`;
    }

    const emailRecord = {
      id: `eml-${Date.now()}`,
      slug,
      to: targetEmail,
      toName: targetName,
      fromName: organizerName,
      fromEmail,
      replyToEmail,
      subject,
      icsContent,
      sentLive,
      deliveryNote,
      sentAt: new Date().toISOString(),
    };

    setSentEmails((prev) => [emailRecord, ...prev]);

    // Replace/update pending notification for this event and push approval confirmation
    setNotifications((prev) => [
      {
        id: `ntf-${Date.now()}`,
        slug,
        kind: "approved",
        emailId: emailRecord.id,
        title: `Approved! ${event.title}`,
        body: `Confirmation email & invite.ics prepared for ${targetEmail}.`,
        createdAt: new Date().toISOString(),
        read: false,
      },
      ...prev.filter((n) => !(n.slug === slug && n.kind === "pending")),
    ]);

    return emailRecord;
  };

  const cancelRsvp = (slug) => {
    setRsvps((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
    setNotifications((prev) => prev.filter((n) => !(n.slug === slug && n.kind === "pending")));
  };

  const addCreatedEvent = (event) => {
    setCreatedEvents((prev) => [event, ...prev.filter((e) => e.slug !== event.slug)]);
  };

  const connectGoogleWallet = (email, name) => {
    const cleanEmail = (email || user?.email || "").trim();
    const cleanName = (name || user?.name || "Google User").trim();
    const acct = { email: cleanEmail, name: cleanName, connectedAt: new Date().toISOString() };
    setWalletAccount(acct);
    return acct;
  };

  const addPassToWallet = (slug) => {
    setAddedToWallet((prev) => ({ ...prev, [slug]: new Date().toISOString() }));
  };

  const toggleTicketCheckIn = (slug) => {
    setCheckedInTickets((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const resendApprovalEmail = async (emailRecord) => {
    const allEventsMap = { ...SAMPLE_EVENTS };
    createdEvents.forEach((ev) => {
      allEventsMap[ev.slug] = ev;
    });
    const event = allEventsMap[emailRecord.slug];
    if (!event) return { sentLive: false, error: "Event not found" };

    const targetUser = {
      name: emailRecord.toName || user?.name || "Guest",
      email: emailRecord.to || user?.email || "guest@luma.com",
    };
    const origin =
      typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const icsContent = buildIcsContent(event, targetUser, origin);
    const pkpassBase64 = buildPkpassBase64(event, targetUser, origin);
    const pkpassFilename = getPkpassFilename(event);
    const html = buildConfirmationEmailHtml(event, targetUser, origin, { assetMode: "cid" });
    const subject = getApprovalSubject(event);
    const { organizerName, replyToEmail } = getEmailHeaderIdentity(event);

    const resp = await fetch("/api/send-approval-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: targetUser.email,
        subject,
        fromName: organizerName,
        replyTo: replyToEmail,
        html,
        icsContent,
        pkpassBase64,
        pkpassFilename,
      }),
    });

    const data = await resp.json().catch(() => ({ sentLive: false }));
    const nextNote = data.sentLive
      ? `Confirmation email sent to ${targetUser.email} ✓`
      : data.error || data.reason || emailRecord.deliveryNote;

    setSentEmails((prev) =>
      prev.map((item) =>
        item.id === emailRecord.id
          ? { ...item, subject, sentLive: Boolean(data.sentLive), deliveryNote: nextNote }
          : item
      )
    );
    return data;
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
        sentEmails,
        activeEmailPreviewId,
        setActiveEmailPreviewId,
        walletAccount,
        addedToWallet,
        checkedInTickets,
        authConfig,
        hydrated,
        signIn,
        sendLoginCode,
        verifyLoginCode,
        verifyGoogleIdToken,
        updateProfile,
        signOut,
        toggleFollow,
        toggleSubscribeCategory,
        rsvpEvent,
        approvePendingRsvp,
        resendApprovalEmail,
        cancelRsvp,
        addCreatedEvent,
        pushNotification,
        markNotificationsRead,
        connectGoogleWallet,
        addPassToWallet,
        toggleTicketCheckIn,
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
