// Unified confirmation email dispatcher: Resend HTTPS API + zero-dep Node TLS/STARTTLS SMTP
import fs from "node:fs";
import net from "node:net";
import tls from "node:tls";

const INLINE_ASSET_MAP = [
  { cid: "organizer-claude@luma", file: "organizer-claude.jpg", mime: "image/jpeg" },
  { cid: "map-pin@luma", file: "map-pin.jpg", mime: "image/jpeg" },
  { cid: "app-store-badge@luma", file: "app-store-badge.png", mime: "image/png" },
  { cid: "google-play-badge@luma", file: "google-play-badge.png", mime: "image/png" },
  { cid: "share-facebook@luma", file: "share-facebook.png", mime: "image/png" },
  { cid: "share-x@luma", file: "share-x.png", mime: "image/png" },
  { cid: "share-linkedin@luma", file: "share-linkedin.png", mime: "image/png" },
  { cid: "share-whatsapp@luma", file: "share-whatsapp.png", mime: "image/png" },
  { cid: "share-messenger@luma", file: "share-messenger.png", mime: "image/png" },
  { cid: "luma-logo@luma", file: "luma-logo.png", mime: "image/png" },
  { cid: "footer-app-store@luma", file: "footer-app-store.png", mime: "image/png" },
  { cid: "footer-google-play@luma", file: "footer-google-play.png", mime: "image/png" },
  { cid: "footer-instagram@luma", file: "footer-instagram.png", mime: "image/png" },
];

const ASSET_CACHE = new Map();

function loadInlineAssetsForHtml(html = "") {
  const results = [];
  for (const item of INLINE_ASSET_MAP) {
    if (!html.includes(`cid:${item.cid}`)) continue;
    let b64 = ASSET_CACHE.get(item.file);
    if (!b64) {
      try {
        const buf = fs.readFileSync(new URL(`./emailAssets/${item.file}`, import.meta.url));
        b64 = buf.toString("base64");
        ASSET_CACHE.set(item.file, b64);
      } catch {
        continue;
      }
    }
    results.push({ ...item, b64 });
  }
  return results;
}

function wrapBase64(b64 = "") {
  return String(b64).replace(/\s+/g, "").replace(/(.{76})/g, "$1\r\n");
}

function sanitizeFilename(name = "attachment") {
  return String(name).replace(/[\r\n"]/g, "").trim() || "attachment";
}

function encodeMimeSubject(subject = "") {
  if (/^[\x20-\x7E]*$/.test(subject)) return subject;
  return `=?UTF-8?B?${Buffer.from(subject, "utf8").toString("base64")}?=`;
}

function readSmtpResponse(socket, timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    let buffer = "";
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("SMTP server response timed out"));
    }, timeoutMs);

    const onData = (chunk) => {
      buffer += chunk.toString("utf8");
      const match = buffer.match(/(?:^|\r\n)(\d{3}) ([^\r\n]*)\r\n$/);
      if (match) {
        cleanup();
        resolve({ code: Number(match[1]), text: buffer.trim() });
      }
    };
    const onErr = (err) => {
      cleanup();
      reject(err);
    };
    const onClose = () => {
      cleanup();
      reject(new Error("SMTP connection closed unexpectedly"));
    };
    const cleanup = () => {
      clearTimeout(timer);
      socket.off("data", onData);
      socket.off("error", onErr);
      socket.off("close", onClose);
    };

    socket.on("data", onData);
    socket.on("error", onErr);
    socket.on("close", onClose);
  });
}

async function sendSmtpCommand(socket, cmd) {
  const promise = readSmtpResponse(socket);
  socket.write(cmd + "\r\n");
  return promise;
}

export async function sendMailViaSmtp({
  host = "smtp.gmail.com",
  port = 465,
  user,
  pass,
  fromName = "Claude Community Events",
  fromEmail,
  replyTo,
  to,
  subject,
  html,
  icsContent,
  pkpassBase64,
  pkpassFilename = "ticket.pkpass",
}) {
  const cleanUser = String(user || "").trim();
  let cleanPass = String(pass || "").trim();
  if (String(host).toLowerCase().includes("gmail")) {
    cleanPass = cleanPass.replace(/\s+/g, "");
  }
  const senderAddr = String(fromEmail || cleanUser).trim();
  const replyToAddr = String(replyTo || senderAddr).trim();

  if (!cleanUser || !cleanPass || !to) {
    throw new Error("Missing SMTP username, password, or recipient email");
  }

  const ts = Date.now();
  const mixedBoundary = `----=_Luma_Mixed_${ts}`;
  const relatedBoundary = `----=_Luma_Related_${ts}`;
  const htmlB64 = wrapBase64(Buffer.from(html || "", "utf8").toString("base64"));
  const inlineAssets = loadInlineAssetsForHtml(html);

  const mimeHeaders = [
    `From: "${fromName}" <${senderAddr}>`,
    `Reply-To: "${fromName}" <${replyToAddr}>`,
    `To: <${to}>`,
    `Subject: ${encodeMimeSubject(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `MIME-Version: 1.0`,
  ];

  const buildRelatedBodyLines = (includeMimeTypeHeader = true) => {
    const htmlPart = [
      `Content-Type: text/html; charset="UTF-8"`,
      `Content-Transfer-Encoding: base64`,
      ``,
      htmlB64,
    ];

    if (inlineAssets.length === 0) {
      return htmlPart;
    }

    const lines = [];
    if (includeMimeTypeHeader) {
      lines.push(`Content-Type: multipart/related; boundary="${relatedBoundary}"`);
      lines.push(``);
    }
    lines.push(`--${relatedBoundary}`);
    lines.push(...htmlPart);
    lines.push(``);

    for (const asset of inlineAssets) {
      lines.push(`--${relatedBoundary}`);
      lines.push(`Content-Type: ${asset.mime}; name="${asset.file}"`);
      lines.push(`Content-Transfer-Encoding: base64`);
      lines.push(`Content-ID: <${asset.cid}>`);
      lines.push(`Content-Disposition: inline; filename="${asset.file}"`);
      lines.push(``);
      lines.push(wrapBase64(asset.b64));
      lines.push(``);
    }

    lines.push(`--${relatedBoundary}--`);
    return lines;
  };

  const hasAttachments = Boolean(pkpassBase64 || icsContent);
  let mimeMessage;

  if (hasAttachments) {
    const bodyLines = [
      ...mimeHeaders,
      `Content-Type: multipart/mixed; boundary="${mixedBoundary}"`,
      ``,
      `--${mixedBoundary}`,
      ...buildRelatedBodyLines(true),
      ``,
    ];

    if (pkpassBase64) {
      const safePkpassName = sanitizeFilename(pkpassFilename);
      bodyLines.push(`--${mixedBoundary}`);
      bodyLines.push(`Content-Type: application/vnd.apple.pkpass; name="${safePkpassName}"`);
      bodyLines.push(`Content-Disposition: attachment; filename="${safePkpassName}"`);
      bodyLines.push(`Content-Transfer-Encoding: base64`);
      bodyLines.push(``);
      bodyLines.push(wrapBase64(pkpassBase64));
      bodyLines.push(``);
    }

    if (icsContent) {
      const icsB64 = wrapBase64(Buffer.from(icsContent, "utf8").toString("base64"));
      bodyLines.push(`--${mixedBoundary}`);
      bodyLines.push(`Content-Type: text/calendar; charset="UTF-8"; method=REQUEST; name="invite.ics"`);
      bodyLines.push(`Content-Disposition: attachment; filename="invite.ics"`);
      bodyLines.push(`Content-Transfer-Encoding: base64`);
      bodyLines.push(``);
      bodyLines.push(icsB64);
      bodyLines.push(``);
    }

    bodyLines.push(`--${mixedBoundary}--`);
    mimeMessage = bodyLines.join("\r\n");
  } else {
    mimeMessage = [...mimeHeaders, ...buildRelatedBodyLines(true)].join("\r\n");
  }

  const numericPort = Number(port) || 465;

  const connectRaw = () =>
    new Promise((resolve, reject) => {
      if (numericPort === 465) {
        const sock = tls.connect(
          { host, port: numericPort, servername: host },
          () => resolve(sock)
        );
        sock.once("error", reject);
      } else {
        const sock = net.connect({ host, port: numericPort }, () => resolve(sock));
        sock.once("error", reject);
      }
    });

  let sock = await connectRaw();
  try {
    const greeting = await readSmtpResponse(sock);
    if (greeting.code >= 400) throw new Error(greeting.text);

    let res = await sendSmtpCommand(sock, "EHLO luma-mail.local");
    if (res.code >= 400) throw new Error(res.text);

    if (numericPort !== 465) {
      res = await sendSmtpCommand(sock, "STARTTLS");
      if (res.code >= 400) throw new Error(res.text);
      sock = await new Promise((resolve, reject) => {
        const tlsSock = tls.connect(
          { socket: sock, servername: host },
          () => resolve(tlsSock)
        );
        tlsSock.once("error", reject);
      });
      res = await sendSmtpCommand(sock, "EHLO luma-mail.local");
      if (res.code >= 400) throw new Error(res.text);
    }

    res = await sendSmtpCommand(sock, "AUTH LOGIN");
    if (res.code !== 334) throw new Error(res.text);
    res = await sendSmtpCommand(sock, Buffer.from(cleanUser, "utf8").toString("base64"));
    if (res.code !== 334) throw new Error(res.text);
    res = await sendSmtpCommand(sock, Buffer.from(cleanPass, "utf8").toString("base64"));
    if (res.code >= 400) throw new Error(`SMTP Auth failed: ${res.text}`);

    res = await sendSmtpCommand(sock, `MAIL FROM:<${senderAddr}>`);
    if (res.code >= 400) throw new Error(res.text);
    res = await sendSmtpCommand(sock, `RCPT TO:<${to}>`);
    if (res.code >= 400) throw new Error(res.text);
    res = await sendSmtpCommand(sock, "DATA");
    if (res.code !== 354) throw new Error(res.text);

    const stuffed = mimeMessage.replace(/(^|\r?\n)\./g, "$1..");
    res = await sendSmtpCommand(sock, `${stuffed}\r\n.`);
    if (res.code >= 400) throw new Error(res.text);

    await sendSmtpCommand(sock, "QUIT").catch(() => {});
    return { ok: true, provider: "smtp", response: res.text };
  } finally {
    try {
      sock.end();
    } catch {
      // Ignore cleanup errors
    }
  }
}

export async function sendMailViaResend({
  apiKey,
  fromName = "Claude Community Events",
  fromEmail = "onboarding@resend.dev",
  replyTo,
  to,
  subject,
  html,
  icsContent,
  pkpassBase64,
  pkpassFilename = "ticket.pkpass",
}) {
  const cleanKey = String(apiKey || "").trim();
  const cleanFrom = String(fromEmail || "onboarding@resend.dev").trim();
  if (!cleanKey || !to) {
    throw new Error("Missing Resend API key or recipient");
  }

  const fromHeader = cleanFrom.includes("<")
    ? cleanFrom
    : `${fromName} <${cleanFrom}>`;

  const inlineAssets = loadInlineAssetsForHtml(html);
  const attachments = [];

  for (const asset of inlineAssets) {
    attachments.push({
      filename: asset.file,
      content: asset.b64,
      content_type: asset.mime,
      content_id: asset.cid,
    });
  }

  if (pkpassBase64) {
    attachments.push({
      filename: sanitizeFilename(pkpassFilename),
      content: String(pkpassBase64).replace(/\s+/g, ""),
      content_type: "application/vnd.apple.pkpass",
    });
  }

  if (icsContent) {
    attachments.push({
      filename: "invite.ics",
      content: Buffer.from(icsContent, "utf8").toString("base64"),
      content_type: "text/calendar; method=REQUEST",
    });
  }

  const bodyPayload = {
    from: fromHeader,
    to: [to],
    subject,
    html,
    attachments,
  };
  if (replyTo) {
    bodyPayload.reply_to = `${fromName} <${replyTo}>`;
  }

  const resp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cleanKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bodyPayload),
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(data?.message || data?.name || `Resend HTTP ${resp.status}`);
  }

  return { ok: true, provider: "resend", id: data.id || "sent" };
}

export function getMailConfigStatus(_payload = {}, env = process.env) {
  const envResend = String(env.RESEND_API_KEY || "").trim();
  const envUser = String(env.LUMA_SMTP_USER || "").trim();
  const envPass = String(env.LUMA_SMTP_PASS || "").trim();

  if (envResend) return { configured: true, mode: "resend", source: "server" };
  if (envUser && envPass) return { configured: true, mode: "smtp", source: "server" };
  return { configured: false, mode: "none", source: "none" };
}

export async function dispatchApprovalEmail(payload = {}, env = process.env) {
  const { to, subject, html, icsContent, pkpassBase64, pkpassFilename, replyTo } = payload;
  if (!to || !subject || !html) {
    throw new Error("Missing recipient email, subject, or HTML content");
  }

  const envResend = String(env.RESEND_API_KEY || "").trim();
  const envUser = String(env.LUMA_SMTP_USER || "").trim();
  const envPass = String(env.LUMA_SMTP_PASS || "").trim();

  if (envResend) {
    const info = await sendMailViaResend({
      apiKey: envResend,
      fromName: payload.fromName || "Claude Community Events",
      fromEmail: env.LUMA_FROM_EMAIL || "onboarding@resend.dev",
      replyTo,
      to,
      subject,
      html,
      icsContent,
      pkpassBase64,
      pkpassFilename,
    });
    return { sentLive: true, provider: "resend", info };
  }

  if (envUser && envPass) {
    const info = await sendMailViaSmtp({
      host: env.LUMA_SMTP_HOST || "smtp.gmail.com",
      port: Number(env.LUMA_SMTP_PORT || 465),
      user: envUser,
      pass: envPass,
      fromName: payload.fromName || "Claude Community Events",
      fromEmail: env.LUMA_FROM_EMAIL || envUser,
      replyTo,
      to,
      subject,
      html,
      icsContent,
      pkpassBase64,
      pkpassFilename,
    });
    return { sentLive: true, provider: "smtp", info };
  }

  return {
    sentLive: false,
    reason: "Email service not configured on server.",
  };
}
