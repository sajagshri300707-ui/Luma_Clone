// Exact RFC5545 Luma invite.ics generator + Dark Luma confirmation email builder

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

export function buildIcsContent(event, user, origin = "https://luma.com") {
  const startIso = event.startIso || "2026-12-18T12:00:00+05:30";
  const endIso = event.endIso || "2026-12-18T18:00:00+05:30";
  const dtStart = formatIcsUtc(startIso);
  const dtEnd = formatIcsUtc(endIso);
  const dtStamp = formatIcsUtc(new Date().toISOString());

  const organizerName = event.presentedBy?.name || "Claude Community Events";
  const attendeeEmail = user?.email || "guest@luma.com";
  const venueName = event.revealedVenue || event.venue || "Bhopal AI Co-Working Hub";
  const fullAddress =
    event.revealedAddress || event.address || event.city || "Bhopal, Madhya Pradesh, India";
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

export function buildConfirmationEmailHtml(event, user, origin = "http://localhost:3000") {
  const eventUrl = `${origin}/${event.slug}`;
  const ticketUrl = `${origin}/ticket/${event.slug}`;
  const organizerName = event.presentedBy?.name || "Claude Community Events";
  const organizerAvatar =
    event.presentedBy?.avatar ||
    "https://images.lumacdn.com/calendars/sb/13f86667-6d25-4717-9a58-0ccf66e330b2.jpg";
  const venueName = event.revealedVenue || event.venue || "AIC-RNTU Foundation · Bhopal";
  const venueAddress = event.revealedAddress || event.address || event.city || "Bhopal, India";
  const mapsUrl =
    event.lat && event.lng
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${event.lat},${event.lng}`
        )}`
      : "https://maps.google.com/?q=Bhopal";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Registration Confirmed: ${event.title}</title></head>
<body style="margin:0;padding:24px;background-color:#0f0f10;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Inter',Segoe UI,Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background-color:#151517;border:1px solid #26262a;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="padding:28px 26px;">
        <table role="presentation" cellspacing="0" cellpadding="0" style="margin-bottom:14px;">
          <tr>
            <td valign="middle" style="padding-right:10px;">
              <img src="${organizerAvatar}" width="24" height="24" alt="${organizerName}" style="border-radius:6px;display:block;" />
            </td>
            <td valign="middle" style="font-size:15px;color:#b4b4bb;font-weight:500;">${organizerName}</td>
          </tr>
        </table>

        <div style="font-size:20px;color:#9d9da6;margin-bottom:6px;">You’ve got a spot at</div>
        <h1 style="margin:0 0 20px;font-size:25px;line-height:1.25;font-weight:700;color:#ffffff;">${event.title}</h1>

        <div style="height:1px;background:#26262b;margin:0 0 18px;"></div>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td width="52" valign="top" style="padding-bottom:14px;">
              <div style="width:42px;height:42px;border-radius:9px;border:1px solid #313136;text-align:center;overflow:hidden;">
                <div style="background:#26262a;font-size:9px;font-weight:700;padding:2px 0;color:#b4b4bb;letter-spacing:0.05em;">${event.dateMonth || "DEC"}</div>
                <div style="font-size:16px;font-weight:600;line-height:24px;color:#ffffff;">${event.dateDay || "18"}</div>
              </div>
            </td>
            <td valign="top" style="padding-bottom:14px;">
              <div style="font-size:16px;font-weight:600;color:#ffffff;">${event.dateLabel}</div>
              <div style="font-size:14px;color:#9a9aa2;margin-top:2px;">${event.timeLabel} GMT+5:30</div>
            </td>
          </tr>
          <tr>
            <td width="52" valign="top" style="padding-bottom:6px;">
              <div style="width:42px;height:42px;border-radius:9px;border:1px solid #313136;text-align:center;line-height:42px;font-size:18px;color:#c9c9cf;">📍</div>
            </td>
            <td valign="top" style="padding-bottom:6px;">
              <a href="${mapsUrl}" style="font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;">${venueName} ↗</a>
              <div style="font-size:14px;color:#9a9aa2;margin-top:2px;">${venueAddress}</div>
            </td>
          </tr>
        </table>

        <div style="height:1px;background:#26262b;margin:18px 0;"></div>

        <table role="presentation" cellspacing="0" cellpadding="0">
          <tr>
            <td style="padding-right:10px;">
              <a href="${eventUrl}" style="display:inline-block;background:#c86441;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;padding:11px 20px;border-radius:8px;">Event Page</a>
            </td>
            <td>
              <a href="${ticketUrl}" style="display:inline-block;background:#27272b;color:#d6d6dc;font-weight:600;font-size:14px;text-decoration:none;padding:11px 20px;border-radius:8px;">My Ticket</a>
            </td>
          </tr>
        </table>

        <div style="margin-top:24px;font-size:14px;line-height:1.5;color:#9a9aa2;">
          <strong style="color:#ffffff;">Download the Luma App</strong> — Access your tickets for quick check-in, receive event updates and blasts, and get directions conveniently.
        </div>

        <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:12px;">
          <tr>
            <td style="padding-right:8px;">
              <a href="${origin}/app" style="display:inline-block;background:#000000;color:#ffffff;border:1px solid #48484f;border-radius:7px;padding:7px 14px;font-size:12px;font-weight:600;text-decoration:none;">Download on App Store</a>
            </td>
            <td>
              <a href="${origin}/app" style="display:inline-block;background:#000000;color:#ffffff;border:1px solid #48484f;border-radius:7px;padding:7px 14px;font-size:12px;font-weight:600;text-decoration:none;">GET IT ON Google Play</a>
            </td>
          </tr>
        </table>

        <div style="margin-top:22px;height:1px;background:#26262b;"></div>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:16px;">
          <tr>
            <td align="left" style="font-size:15px;font-weight:700;color:#8c8c94;">luma✦</td>
            <td align="right">
              <a href="${origin}/discover" style="font-size:13px;color:#8c8c94;text-decoration:none;">Discover Events</a>
            </td>
          </tr>
        </table>
        <div style="margin-top:10px;font-size:12px;color:#72727a;">
          Ticket registered to ${user?.name || "Guest"} (${user?.email || ""}) · invite.ics attached
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEmlFile(event, user, origin = "http://localhost:3000") {
  const boundary = `----=_LumaPart_${Date.now()}`;
  const html = buildConfirmationEmailHtml(event, user, origin);
  const ics = buildIcsContent(event, user, origin);
  const toEmail = user?.email || "guest@luma.com";
  const subject = `You've got a spot at ${event.title}`;

  return [
    `From: "Luma" <noreply@luma.com>`,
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
    `Content-Type: text/calendar; charset="UTF-8"; method=REQUEST; name="invite.ics"`,
    `Content-Disposition: attachment; filename="invite.ics"`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    ics,
    ``,
    `--${boundary}--`,
  ].join("\r\n");
}
