// Exact RFC5545 Luma invite.ics generator, Apple Wallet .pkpass builder,
// Light Luma confirmation email HTML, and Gmail Print Email HTML builder

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatIcsUtc(dateLike) {
  const d = new Date(dateLike);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    "T" +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    "Z"
  );
}

function escapeIcsText(str = "") {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

// RFC5545 75-octet folding
function foldIcsLine(line) {
  if (line.length <= 75) return line;
  const parts = [];
  parts.push(line.slice(0, 75));
  let idx = 75;
  while (idx < line.length) {
    parts.push(" " + line.slice(idx, idx + 74));
    idx += 74;
  }
  return parts.join("\r\n");
}

function formatTime24To12(hhStr, mmStr) {
  const h24 = Number(hhStr);
  const mm = String(mmStr).padStart(2, "0");
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mm} ${suffix}`;
}

function parseTimezoneLabel(isoOrLabel = "") {
  const gmtMatch = String(isoOrLabel).match(/(GMT[+-]\d{1,2}(?::\d{2})?|[A-Z]{2,4})$/);
  if (gmtMatch) return gmtMatch[1];
  const offMatch = String(isoOrLabel).match(/([+-])(\d{2}):(\d{2})$/);
  if (offMatch) {
    const sign = offMatch[1];
    const hrs = String(Number(offMatch[2]));
    const mins = offMatch[3];
    return mins === "00" ? `GMT${sign}${hrs}` : `GMT${sign}${hrs}:${mins}`;
  }
  return "GMT+5:30";
}

export function formatEmailDateLabel(event = {}) {
  if (event.startIso) {
    const m = String(event.startIso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) {
      const utcDate = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
      const weekday = utcDate.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
      const month = utcDate.toLocaleDateString("en-US", { month: "long", timeZone: "UTC" });
      const day = utcDate.toLocaleDateString("en-US", { day: "numeric", timeZone: "UTC" });
      return `${weekday}, ${month} ${day}`;
    }
  }
  const raw = String(event.dateLabel || "").trim();
  const match = raw.match(/^([A-Za-z]+),?\s+(\d{1,2})\s+([A-Za-z]+)$/);
  if (match) {
    return `${match[1]}, ${match[3]} ${Number(match[2])}`;
  }
  return raw || "Monday, December 21";
}

export function formatEmailTimeLabel(event = {}) {
  if (event.startIso && event.endIso) {
    const sMatch = String(event.startIso).match(/T(\d{2}):(\d{2})/);
    const eMatch = String(event.endIso).match(/T(\d{2}):(\d{2})/);
    if (sMatch && eMatch) {
      const tz = parseTimezoneLabel(event.startIso);
      return `${formatTime24To12(sMatch[1], sMatch[2])} - ${formatTime24To12(
        eMatch[1],
        eMatch[2]
      )} ${tz}`;
    }
  }
  const raw = String(event.timeLabel || "12:00 - 17:00").trim();
  const rangeMatch = raw.match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)?\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)?(?:\s+(.*))?$/i
  );
  if (rangeMatch) {
    const startText = rangeMatch[3]
      ? `${Number(rangeMatch[1])}:${rangeMatch[2]} ${rangeMatch[3].toUpperCase()}`
      : formatTime24To12(rangeMatch[1], rangeMatch[2]);
    const endText = rangeMatch[6]
      ? `${Number(rangeMatch[4])}:${rangeMatch[5]} ${rangeMatch[6].toUpperCase()}`
      : formatTime24To12(rangeMatch[4], rangeMatch[5]);
    const tz = rangeMatch[7]?.trim() || "GMT+5:30";
    return `${startText} - ${endText} ${tz}`;
  }
  return raw.includes("GMT") ? raw : `${raw} GMT+5:30`;
}

export function getEmailLocationInfo(event = {}) {
  const rawVenue = String(event.venue || "").trim();
  const hasPublicVenue =
    rawVenue &&
    rawVenue !== "Location Shown Upon Approval" &&
    rawVenue !== "Register to See Address";

  const venueName =
    event.revealedVenue ||
    (hasPublicVenue ? rawVenue : "") ||
    event.city ||
    "Bhopal, India";

  const rawAddress = event.revealedAddress || event.address || event.city || "Bhopal, India";
  const venueSubline =
    rawAddress === venueName ? event.city || "" : rawAddress;

  const mapsUrl =
    event.lat && event.lng
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${event.lat},${event.lng}`
        )}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          venueSubline ? `${venueName}, ${venueSubline}` : venueName
        )}`;

  return { venueName, venueSubline, mapsUrl };
}

export function formatGmailTimestamp(dateLike) {
  const d = dateLike ? new Date(dateLike) : new Date();
  const safeDate = Number.isNaN(d.getTime()) ? new Date() : d;
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec",
  ];
  const wday = weekdays[safeDate.getDay()];
  const day = safeDate.getDate();
  const mon = months[safeDate.getMonth()];
  const year = safeDate.getFullYear();
  let hours = safeDate.getHours();
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12;
  const mins = String(safeDate.getMinutes()).padStart(2, "0");
  return `${wday}, ${day} ${mon} ${year} at ${hours}:${mins} ${ampm}`;
}

export function getApprovalSubject(event = {}) {
  return `Registration approved for ${event.title || "Event"}`;
}

export function getEmailHeaderIdentity(event = {}) {
  const organizerName = event.presentedBy?.name || "Claude Community Events";
  const calSlug = event.calendarSlug || event.presentedBy?.slug || "claudecommunity";
  const fromEmail = `${calSlug}@calendar.luma-mail.com`;
  const replyToEmail =
    calSlug === "claudecommunity" ? "community@anthropic.com" : `${calSlug}@luma-mail.com`;
  return { organizerName, calSlug, fromEmail, replyToEmail };
}

export function getPkpassFilename(event = {}) {
  return `${event.title || "luma-ticket"}.pkpass`;
}

export function buildIcsContent(event, user, origin = "https://luma.com") {
  const startIso = event.startIso || "2026-12-21T12:00:00+05:30";
  const endIso = event.endIso || "2026-12-21T17:00:00+05:30";
  const dtStart = formatIcsUtc(startIso);
  const dtEnd = formatIcsUtc(endIso);
  const dtStamp = formatIcsUtc(new Date().toISOString());

  const organizerName = event.presentedBy?.name || "Claude Community Events";
  const attendeeEmail = user?.email || "guest@luma.com";
  const { venueName, venueSubline } = getEmailLocationInfo(event);
  const fullAddress = venueSubline || venueName;
  const hostLine = event.hosts?.length
    ? `\n\nHosted by ${event.hosts.map((h) => h.name).join(" & ")}`
    : "";
  const aboutSummary = (event.aboutParagraphs || []).join("\n");
  const eventUrl = `${origin}/${event.slug}`;

  const rawDescription = `Get up-to-date information at: ${eventUrl}\n\nAddress:\n${venueName}\n${
    event.city || "Bhopal, India"
  }\n\n${aboutSummary}${hostLine}`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `DTSTAMP:${dtStamp}`,
    `ORGANIZER;CN="${organizerName}":MAILTO:calendar-invite@luma-mail.com`,
    `UID:evt-${event.slug}@events.lu.ma`,
    `ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;CN=${attendeeEmail};X-NUM-GUESTS=0:mailto:${attendeeEmail}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(rawDescription)}`,
    `LOCATION:${escapeIcsText(fullAddress)}`,
    ...(event.lat && event.lng ? [`GEO:${event.lat};${event.lng}`] : []),
    "SEQUENCE:1",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.map(foldIcsLine).join("\r\n");
}

export function downloadInviteIcs(event, user, filename = "invite.ics") {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://luma.com";
  const content = buildIcsContent(event, user, origin);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return content;
}

// Pure-JS uncompressed ZIP archive builder for valid .pkpass files
const CRC_TABLE = (() => {
  const tbl = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    tbl[i] = c >>> 0;
  }
  return tbl;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZipStore(entries) {
  const enc = new TextEncoder();
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const dataBytes =
      typeof entry.data === "string" ? enc.encode(entry.data) : entry.data;
    const crc = crc32(dataBytes);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    localChunks.push(localHeader, dataBytes);
    centralChunks.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  const centralSize = centralChunks.reduce((s, c) => s + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLen = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalLen);
  let ptr = 0;
  for (const ch of localChunks) {
    out.set(ch, ptr);
    ptr += ch.length;
  }
  for (const ch of centralChunks) {
    out.set(ch, ptr);
    ptr += ch.length;
  }
  out.set(eocd, ptr);
  return out;
}

export function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function buildPkpassBytes(event, user, origin = "https://luma.com") {
  const { organizerName } = getEmailHeaderIdentity(event);
  const { venueName, venueSubline } = getEmailLocationInfo(event);
  const emailDate = formatEmailDateLabel(event);
  const emailTime = formatEmailTimeLabel(event);

  const passJson = JSON.stringify(
    {
      formatVersion: 1,
      passTypeIdentifier: "pass.lu.ma.event",
      serialNumber: `luma-${event.slug}-${user?.email || "guest"}`,
      teamIdentifier: "LUMA",
      organizationName: organizerName,
      description: event.title || "Luma Event Ticket",
      foregroundColor: "rgb(255, 255, 255)",
      backgroundColor: "rgb(21, 21, 21)",
      labelColor: "rgb(180, 180, 187)",
      relevantDate: event.startIso || "2026-12-21T12:00:00+05:30",
      eventTicket: {
        primaryFields: [
          {
            key: "event",
            label: organizerName,
            value: event.title,
          },
        ],
        secondaryFields: [
          {
            key: "date",
            label: "DATE & TIME",
            value: `${emailDate} · ${emailTime}`,
          },
        ],
        auxiliaryFields: [
          {
            key: "location",
            label: "LOCATION",
            value: venueSubline ? `${venueName}, ${venueSubline}` : venueName,
          },
          {
            key: "attendee",
            label: "GUEST",
            value: user?.name || "Registered Guest",
          },
        ],
      },
      barcode: {
        format: "PKBarcodeFormatQR",
        message: `${origin}/ticket/${event.slug}`,
        messageEncoding: "iso-8859-1",
      },
    },
    null,
    2
  );

  const manifestJson = JSON.stringify(
    {
      "pass.json": "luma-pass",
    },
    null,
    2
  );

  return buildZipStore([
    { name: "pass.json", data: passJson },
    { name: "manifest.json", data: manifestJson },
  ]);
}

export function buildPkpassBase64(event, user, origin = "https://luma.com") {
  return bytesToBase64(buildPkpassBytes(event, user, origin));
}

export function downloadPkpassFile(event, user) {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://luma.com";
  const bytes = buildPkpassBytes(event, user, origin);
  const blob = new Blob([bytes], { type: "application/vnd.apple.pkpass" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = getPkpassFilename(event);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return bytes;
}

function resolveEmailAssetUrls(event, origin, assetMode = "url") {
  const isClaude =
    event?.calendarSlug === "claudecommunity" ||
    event?.presentedBy?.slug === "claudecommunity";

  if (assetMode === "cid") {
    return {
      organizerAvatar: isClaude
        ? "cid:organizer-claude@luma"
        : event?.presentedBy?.avatar || "cid:organizer-claude@luma",
      mapPin: "cid:map-pin@luma",
      appStoreBadge: "cid:app-store-badge@luma",
      googlePlayBadge: "cid:google-play-badge@luma",
      shareFacebook: "cid:share-facebook@luma",
      shareX: "cid:share-x@luma",
      shareLinkedin: "cid:share-linkedin@luma",
      shareWhatsapp: "cid:share-whatsapp@luma",
      shareMessenger: "cid:share-messenger@luma",
      lumaLogo: "cid:luma-logo@luma",
      footerAppStore: "cid:footer-app-store@luma",
      footerGooglePlay: "cid:footer-google-play@luma",
      footerX: "cid:share-x@luma",
      footerInstagram: "cid:footer-instagram@luma",
    };
  }

  const base = `${origin.replace(/\/$/, "")}/email-assets`;
  return {
    organizerAvatar: isClaude
      ? `${base}/organizer-claude.jpg`
      : event?.presentedBy?.avatar || `${base}/organizer-claude.jpg`,
    mapPin: `${base}/map-pin.jpg`,
    appStoreBadge: `${base}/app-store-badge.png`,
    googlePlayBadge: `${base}/google-play-badge.png`,
    shareFacebook: `${base}/share-facebook.png`,
    shareX: `${base}/share-x.png`,
    shareLinkedin: `${base}/share-linkedin.png`,
    shareWhatsapp: `${base}/share-whatsapp.png`,
    shareMessenger: `${base}/share-messenger.png`,
    lumaLogo: `${base}/luma-logo.png`,
    footerAppStore: `${base}/footer-app-store.png`,
    footerGooglePlay: `${base}/footer-google-play.png`,
    footerX: `${base}/share-x.png`,
    footerInstagram: `${base}/footer-instagram.png`,
  };
}

export function buildConfirmationEmailBodyInnerHtml(
  event,
  _user,
  origin = "http://localhost:3000",
  options = {}
) {
  const { assetMode = "url" } = options;
  const assets = resolveEmailAssetUrls(event, origin, assetMode);
  const { organizerName, calSlug } = getEmailHeaderIdentity(event);
  const eventUrl = `${origin}/${event.slug}`;
  const ticketUrl = `${origin}/ticket/${event.slug}`;
  const calendarUrl = `${origin}/${calSlug}`;
  const appUrl = `${origin}/app`;
  const discoverUrl = `${origin}/discover?ref=email`;

  const emailDate = formatEmailDateLabel(event);
  const emailTime = formatEmailTimeLabel(event);
  const { venueName, venueSubline, mapsUrl } = getEmailLocationInfo(event);

  const shareText = encodeURIComponent(`${event.title} — ${eventUrl}`);
  const shareUrlEnc = encodeURIComponent(eventUrl);
  const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${shareUrlEnc}`;
  const xShare = `https://twitter.com/intent/tweet?text=${shareText}`;
  const liShare = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrlEnc}`;
  const waShare = `https://wa.me/?text=${shareText}`;
  const msgShare = `https://www.facebook.com/dialog/send?link=${shareUrlEnc}&app_id=291494419107518&redirect_uri=${shareUrlEnc}`;

  const safeTitle = escapeHtml(event.title || "");
  const safeOrganizer = escapeHtml(organizerName);
  const safeMonth = escapeHtml((event.dateMonth || "DEC").toUpperCase());
  const safeDay = escapeHtml(String(event.dateDay || "21"));
  const safeDate = escapeHtml(emailDate);
  const safeTime = escapeHtml(emailTime);
  const safeVenue = escapeHtml(venueName);
  const safeSubline = escapeHtml(venueSubline);

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:564px;margin:0 auto;background-color:#ffffff;font-family:Roboto,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;border-collapse:collapse;">
  <tr>
    <td style="padding:0;">
      <!-- Organizer row -->
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td valign="middle" style="padding-right:8px;">
            <a href="${escapeHtml(calendarUrl)}" target="_blank" rel="noreferrer" style="text-decoration:none;">
              <img src="${escapeHtml(assets.organizerAvatar)}" width="18" height="18" alt="${safeOrganizer}" style="display:block;width:18px;height:18px;border-radius:4px;border:0;object-fit:cover;" />
            </a>
          </td>
          <td valign="middle" style="font-size:16px;line-height:22px;color:#757575;font-weight:400;">
            <a href="${escapeHtml(calendarUrl)}" target="_blank" rel="noreferrer" style="color:#757575;text-decoration:none;">${safeOrganizer}</a>
          </td>
        </tr>
      </table>

      <!-- Heading -->
      <div style="margin-top:16px;font-size:22px;line-height:29px;color:#b5b5b5;font-weight:400;letter-spacing:-0.01em;">
        You&#8217;ve got a spot at
      </div>
      <h1 style="margin:2px 0 0 0;font-size:22px;line-height:30px;font-weight:700;color:#151515;letter-spacing:-0.01em;">
        ${safeTitle}
      </h1>

      <!-- Divider 1 -->
      <div style="height:1px;line-height:1px;font-size:1px;background-color:#ececec;margin:18px 0 21px 0;">&nbsp;</div>

      <!-- Date & Time -->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td width="39" valign="top" style="width:39px;padding:0;">
            <table role="presentation" width="39" cellspacing="0" cellpadding="0" border="0" style="width:39px;border:1px solid #eceeef;border-radius:8px;border-collapse:separate;border-spacing:0;overflow:hidden;background-color:#ffffff;">
              <tr>
                <td align="center" style="background-color:#eceeef;height:17px;line-height:17px;font-size:8px;font-weight:600;color:#757575;letter-spacing:0.04em;text-transform:uppercase;padding:0;">
                  ${safeMonth}
                </td>
              </tr>
              <tr>
                <td align="center" style="background-color:#ffffff;height:25px;line-height:25px;font-size:16px;font-weight:600;color:#757575;padding:0;">
                  ${safeDay}
                </td>
              </tr>
            </table>
          </td>
          <td valign="top" style="padding:1px 0 0 12px;">
            <div style="font-size:16px;line-height:22px;font-weight:600;color:#151515;">
              ${safeDate}
            </div>
            <div style="font-size:14px;line-height:20px;font-weight:400;color:#757575;margin-top:1px;">
              ${safeTime}
            </div>
          </td>
        </tr>
      </table>

      <!-- Location -->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;margin-top:14px;">
        <tr>
          <td width="39" valign="top" style="width:39px;padding:0;">
            <table role="presentation" width="39" cellspacing="0" cellpadding="0" border="0" style="width:39px;height:39px;border:1px solid #eceeef;border-radius:8px;border-collapse:separate;border-spacing:0;background-color:#ffffff;">
              <tr>
                <td align="center" valign="middle" style="height:37px;padding:0;">
                  <img src="${escapeHtml(assets.mapPin)}" width="20" height="20" alt="" style="display:block;width:20px;height:20px;margin:0 auto;border:0;" />
                </td>
              </tr>
            </table>
          </td>
          <td valign="top" style="padding:0 0 0 12px;">
            <div style="font-size:16px;line-height:22px;font-weight:600;color:#151515;">
              <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noreferrer" style="color:#151515;text-decoration:none;">${safeVenue} <span style="font-weight:400;font-size:14px;">&#8599;</span></a>
            </div>
            ${
              safeSubline
                ? `<div style="font-size:14px;line-height:20px;font-weight:400;color:#757575;margin-top:1px;"><a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noreferrer" style="color:#757575;text-decoration:none;">${safeSubline}</a></div>`
                : ""
            }
          </td>
        </tr>
      </table>

      <!-- Divider 2 -->
      <div style="height:1px;line-height:1px;font-size:1px;background-color:#ececec;margin:20px 0 35px 0;">&nbsp;</div>

      <!-- Action Buttons -->
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding-right:10px;">
            <a href="${escapeHtml(eventUrl)}" target="_blank" rel="noreferrer" style="display:inline-block;background-color:#b65838;color:#ffffff;font-size:16px;font-weight:700;line-height:40px;height:40px;padding:0 20px;border-radius:8px;text-decoration:none;white-space:nowrap;">Event Page</a>
          </td>
          <td>
            <a href="${escapeHtml(ticketUrl)}" target="_blank" rel="noreferrer" style="display:inline-block;background-color:#f8f8f8;color:#757575;font-size:16px;font-weight:600;line-height:40px;height:40px;padding:0 20px;border-radius:8px;text-decoration:none;white-space:nowrap;">My Ticket</a>
          </td>
        </tr>
      </table>

      <!-- Download the Luma App -->
      <div style="margin-top:34px;font-size:16px;line-height:26px;color:#757575;font-weight:400;">
        <strong style="color:#151515;font-weight:600;">Download the Luma App</strong> &#8212; Access your tickets for quick check-in, receive event updates and blasts, and get directions conveniently.
      </div>

      <!-- Store Badges -->
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;margin-top:16px;">
        <tr>
          <td style="padding-right:10px;">
            <a href="${escapeHtml(appUrl)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.appStoreBadge)}" width="120" height="40" alt="Download on the App Store" style="display:block;width:120px;height:40px;border:0;" />
            </a>
          </td>
          <td>
            <a href="${escapeHtml(appUrl)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.googlePlayBadge)}" width="120" height="40" alt="GET IT ON Google Play" style="display:block;width:120px;height:40px;border:0;" />
            </a>
          </td>
        </tr>
      </table>

      <!-- Share with friends -->
      <div style="margin-top:39px;font-size:12px;line-height:16px;color:#b5b5b5;font-weight:400;">
        Share with friends
      </div>
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;margin-top:11px;">
        <tr>
          <td style="padding-right:24px;">
            <a href="${escapeHtml(fbShare)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.shareFacebook)}" width="20" height="20" alt="Facebook" style="display:block;width:20px;height:20px;border:0;" />
            </a>
          </td>
          <td style="padding-right:24px;">
            <a href="${escapeHtml(xShare)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.shareX)}" width="20" height="20" alt="X" style="display:block;width:20px;height:20px;border:0;" />
            </a>
          </td>
          <td style="padding-right:24px;">
            <a href="${escapeHtml(liShare)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.shareLinkedin)}" width="20" height="20" alt="LinkedIn" style="display:block;width:20px;height:20px;border:0;" />
            </a>
          </td>
          <td style="padding-right:24px;">
            <a href="${escapeHtml(waShare)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.shareWhatsapp)}" width="20" height="20" alt="WhatsApp" style="display:block;width:20px;height:20px;border:0;" />
            </a>
          </td>
          <td>
            <a href="${escapeHtml(msgShare)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.shareMessenger)}" width="20" height="20" alt="Messenger" style="display:block;width:20px;height:20px;border:0;" />
            </a>
          </td>
        </tr>
      </table>

      <!-- Divider 3 -->
      <div style="height:1px;line-height:1px;font-size:1px;background-color:#ececec;margin:36px 0 28px 0;">&nbsp;</div>

      <!-- Footer -->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;">
        <tr>
          <td align="left" valign="middle">
            <a href="${escapeHtml(origin)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
              <img src="${escapeHtml(assets.lumaLogo)}" width="48" height="16" alt="luma" style="display:block;width:48px;height:16px;border:0;" />
            </a>
          </td>
          <td align="right" valign="middle">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;display:inline-table;">
              <tr>
                <td style="padding-left:16px;">
                  <a href="${escapeHtml(appUrl)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
                    <img src="${escapeHtml(assets.footerAppStore)}" width="16" height="16" alt="App Store" style="display:block;width:16px;height:16px;border:0;" />
                  </a>
                </td>
                <td style="padding-left:16px;">
                  <a href="${escapeHtml(appUrl)}" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
                    <img src="${escapeHtml(assets.footerGooglePlay)}" width="16" height="16" alt="Google Play" style="display:block;width:16px;height:16px;border:0;" />
                  </a>
                </td>
                <td style="padding-left:16px;">
                  <a href="https://luma.link/x" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
                    <img src="${escapeHtml(assets.footerX)}" width="16" height="16" alt="X" style="display:block;width:16px;height:16px;border:0;" />
                  </a>
                </td>
                <td style="padding-left:16px;">
                  <a href="https://luma.link/instagram" target="_blank" rel="noreferrer" style="display:inline-block;text-decoration:none;">
                    <img src="${escapeHtml(assets.footerInstagram)}" width="16" height="16" alt="Instagram" style="display:block;width:16px;height:16px;border:0;" />
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <div style="margin-top:18px;font-size:12px;line-height:16px;">
        <a href="${escapeHtml(discoverUrl)}" target="_blank" rel="noreferrer" style="color:#b5b5b5;text-decoration:none;">Discover Events</a>
      </div>
    </td>
  </tr>
</table>`;
}

export function buildConfirmationEmailHtml(
  event,
  user,
  origin = "http://localhost:3000",
  options = {}
) {
  const subject = getApprovalSubject(event);
  const inner = buildConfirmationEmailBodyInnerHtml(event, user, origin, options);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:24px 16px;background-color:#ffffff;color:#151515;font-family:Roboto,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
  ${inner}
</body>
</html>`;
}

export function buildPrintableGmailEmailHtml(
  emailRecord,
  event,
  user,
  origin = "http://localhost:3000"
) {
  const { organizerName, fromEmail, replyToEmail } = getEmailHeaderIdentity(event);
  const subject = getApprovalSubject(event);
  const toEmail = user?.email || emailRecord?.to || "guest@luma.com";
  const timestampStr = formatGmailTimestamp(emailRecord?.sentAt);
  const base = `${origin.replace(/\/$/, "")}/email-assets`;

  const pkpassName = getPkpassFilename(event);
  const pkpassBytes = buildPkpassBytes(event, user, origin);
  const pkpassKb = Math.max(1, Math.round(pkpassBytes.length / 1024));
  const icsContent = emailRecord?.icsContent || buildIcsContent(event, user, origin);
  const icsKb = Math.max(1, Math.round(new TextEncoder().encode(icsContent).length / 1024));

  const bodyHtml = buildConfirmationEmailBodyInnerHtml(event, user, origin, {
    assetMode: "url",
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Gmail - ${escapeHtml(subject)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #000000;
      font-family: Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .gmail-print-page {
      width: 794px;
      max-width: 100%;
      margin: 0 auto;
      padding: 8px 8px 24px 8px;
      box-sizing: border-box;
      background: #ffffff;
    }
    .gmail-hr {
      border: 0;
      height: 0;
      border-top: 1px solid #9a9a9a;
      border-bottom: 1px solid #eeeeee;
      margin: 0;
    }
  </style>
</head>
<body>
  <div class="gmail-print-page">
    <!-- Gmail Logo -->
    <div style="padding: 8px 0 8px 17px;">
      <img src="${escapeHtml(base)}/gmail-logo.png" width="59" height="59" alt="Gmail" style="display:block;width:59px;height:59px;border:0;" />
    </div>

    <hr class="gmail-hr" />

    <!-- Subject + 1 message -->
    <div style="padding: 8px 0 7px 0;">
      <div style="font-size:18px;line-height:22px;font-weight:700;color:#000000;margin:0;">
        ${escapeHtml(subject)}
      </div>
      <div style="font-size:13px;line-height:16px;color:#777777;margin-top:2px;">
        1 message
      </div>
    </div>

    <hr class="gmail-hr" />

    <!-- Sender & Recipient Metadata -->
    <div style="padding: 6px 0 28px 0; font-size:13px; line-height:15px; color:#000000;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;">
        <tr>
          <td align="left" valign="top" style="font-size:13px;line-height:15px;color:#000000;">
            <strong style="font-weight:700;">${escapeHtml(organizerName)}</strong> &lt;${escapeHtml(fromEmail)}&gt;
          </td>
          <td align="right" valign="top" style="font-size:13px;line-height:15px;color:#000000;white-space:nowrap;">
            ${escapeHtml(timestampStr)}
          </td>
        </tr>
      </table>
      <div style="margin-top:2px;font-size:13px;line-height:15px;color:#000000;">
        Reply to: ${escapeHtml(organizerName)} &lt;${escapeHtml(replyToEmail)}&gt;
      </div>
      <div style="margin-top:2px;font-size:13px;line-height:15px;color:#000000;">
        To: ${escapeHtml(toEmail)}
      </div>
    </div>

    <!-- Centered Luma Email Content -->
    <div style="padding: 0 2px;">
      ${bodyHtml}
    </div>

    <!-- Gmail Attachments Block -->
    <div style="margin: 34px 0 0 12px;">
      <div style="width:377px;max-width:100%;height:2px;background-color:#aaaaaa;margin-bottom:8px;"></div>
      <div style="font-size:13px;line-height:16px;font-weight:700;color:#000000;margin-bottom:10px;">
        2 attachments
      </div>

      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td valign="top" style="padding: 0 7px 10px 0;">
            <img src="${escapeHtml(base)}/attachment-file.png" width="16" height="16" alt="" style="display:block;width:16px;height:16px;border:0;" />
          </td>
          <td valign="top" style="padding: 0 0 10px 0;">
            <div style="font-size:13px;line-height:16px;font-weight:700;color:#000000;">
              ${escapeHtml(pkpassName)}
            </div>
            <div style="font-size:13px;line-height:16px;font-weight:400;color:#000000;">
              ${pkpassKb} KB
            </div>
          </td>
        </tr>
        <tr>
          <td valign="top" style="padding: 0 7px 0 0;">
            <img src="${escapeHtml(base)}/attachment-file.png" width="16" height="16" alt="" style="display:block;width:16px;height:16px;border:0;" />
          </td>
          <td valign="top" style="padding: 0;">
            <div style="font-size:13px;line-height:16px;font-weight:700;color:#000000;">
              invite.ics
            </div>
            <div style="font-size:13px;line-height:16px;font-weight:400;color:#000000;">
              ${icsKb} KB
            </div>
          </td>
        </tr>
      </table>
    </div>
  </div>
</body>
</html>`;
}

export function buildEmlFile(event, user, origin = "http://localhost:3000") {
  const boundary = `----=_LumaPart_${Date.now()}`;
  const html = buildConfirmationEmailHtml(event, user, origin, { assetMode: "url" });
  const ics = buildIcsContent(event, user, origin);
  const pkpassB64 = buildPkpassBase64(event, user, origin).replace(/(.{76})/g, "$1\r\n");
  const pkpassName = getPkpassFilename(event);
  const toEmail = user?.email || "guest@luma.com";
  const subject = getApprovalSubject(event);
  const { organizerName, fromEmail, replyToEmail } = getEmailHeaderIdentity(event);

  return [
    `From: "${organizerName}" <${fromEmail}>`,
    `Reply-To: "${organizerName}" <${replyToEmail}>`,
    `To: ${toEmail}`,
    `Subject: ${subject}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="UTF-8"`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    html,
    ``,
    `--${boundary}`,
    `Content-Type: application/vnd.apple.pkpass; name="${pkpassName}"`,
    `Content-Disposition: attachment; filename="${pkpassName}"`,
    `Content-Transfer-Encoding: base64`,
    ``,
    pkpassB64,
    ``,
    `--${boundary}`,
    `Content-Type: text/calendar; charset="UTF-8"; method=REQUEST; name="invite.ics"`,
    `Content-Disposition: attachment; filename="invite.ics"`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    ics,
    ``,
    `--${boundary}--`,
  ].join("\r\n");
}
