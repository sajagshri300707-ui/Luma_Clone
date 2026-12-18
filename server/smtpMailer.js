// Zero-dependency Node TLS/STARTTLS SMTP sender for confirmation emails + invite.ics
import net from "node:net";
import tls from "node:tls";

function readSmtpResponse(socket) {
  return new Promise((resolve, reject) => {
    let buffer = "";
    const onData = (chunk) => {
      buffer += chunk.toString("utf8");
      const lines = buffer.split(/\r?\n/);
      // Check if final line has space at index 3 (e.g. "250 OK")
      for (let i = lines.length - 1; i >= 0; i--) {
        const l = lines[i];
        if (!l) continue;
        if (/^\d{3} /.test(l)) {
          cleanup();
          resolve({ code: Number(l.slice(0, 3)), text: buffer });
          return;
        }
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
      socket.off("data", onData);
      socket.off("error", onErr);
      socket.off("close", onClose);
    };
    socket.on("data", onData);
    socket.on("error", onErr);
    socket.on("close", onClose);
  });
}

async function sendCommand(socket, cmd) {
  const promise = readSmtpResponse(socket);
  socket.write(cmd + "\r\n");
  return promise;
}

export async function sendMailViaSmtp({
  host = "smtp.gmail.com",
  port = 465,
  user,
  pass,
  to,
  subject,
  html,
  icsContent,
}) {
  if (!user || !pass || !to) {
    throw new Error("Missing SMTP user, pass, or recipient");
  }

  const boundary = `----=_Luma_Mime_${Date.now()}`;
  const icsB64 = Buffer.from(icsContent, "utf8")
    .toString("base64")
    .replace(/(.{76})/g, "$1\r\n");
  const htmlB64 = Buffer.from(html, "utf8")
    .toString("base64")
    .replace(/(.{76})/g, "$1\r\n");

  const mimeMessage = [
    `From: "Luma · Claude Community Events" <${user}>`,
    `To: ${to}`,
    `Subject: ${subject}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="UTF-8"`,
    `Content-Transfer-Encoding: base64`,
    ``,
    htmlB64,
    ``,
    `--${boundary}`,
    `Content-Type: text/calendar; charset="UTF-8"; method=REQUEST; name="invite.ics"`,
    `Content-Disposition: attachment; filename="invite.ics"`,
    `Content-Transfer-Encoding: base64`,
    ``,
    icsB64,
    ``,
    `--${boundary}--`,
  ].join("\r\n");

  const connectRaw = () =>
    new Promise((resolve, reject) => {
      if (Number(port) === 465) {
        const sock = tls.connect({ host, port: Number(port), servername: host }, () =>
          resolve(sock)
        );
        sock.once("error", reject);
      } else {
        const sock = net.connect({ host, port: Number(port) }, () => resolve(sock));
        sock.once("error", reject);
      }
    });

  let sock = await connectRaw();
  const greeting = await readSmtpResponse(sock);
  if (greeting.code >= 400) throw new Error(greeting.text);

  let res = await sendCommand(sock, `EHLO localhost`);
  if (res.code >= 400) throw new Error(res.text);

  if (Number(port) !== 465) {
    res = await sendCommand(sock, "STARTTLS");
    if (res.code >= 400) throw new Error(res.text);
    sock = await new Promise((resolve, reject) => {
      const tlsSock = tls.connect({ socket: sock, servername: host }, () => resolve(tlsSock));
      tlsSock.once("error", reject);
    });
    res = await sendCommand(sock, `EHLO localhost`);
    if (res.code >= 400) throw new Error(res.text);
  }

  res = await sendCommand(sock, "AUTH LOGIN");
  if (res.code !== 334) throw new Error(res.text);
  res = await sendCommand(sock, Buffer.from(user, "utf8").toString("base64"));
  if (res.code !== 334) throw new Error(res.text);
  res = await sendCommand(sock, Buffer.from(pass, "utf8").toString("base64"));
  if (res.code >= 400) throw new Error(`SMTP Auth failed: ${res.text}`);

  res = await sendCommand(sock, `MAIL FROM:<${user}>`);
  if (res.code >= 400) throw new Error(res.text);
  res = await sendCommand(sock, `RCPT TO:<${to}>`);
  if (res.code >= 400) throw new Error(res.text);
  res = await sendCommand(sock, `DATA`);
  if (res.code !== 354) throw new Error(res.text);

  // Dot-stuff body per RFC 5321
  const stuffed = mimeMessage.replace(/\r?\n\./g, "\r\n..");
  res = await sendCommand(sock, `${stuffed}\r\n.`);
  if (res.code >= 400) throw new Error(res.text);

  await sendCommand(sock, "QUIT").catch(() => {});
  sock.end();
  return { ok: true, response: res.text.trim() };
}
