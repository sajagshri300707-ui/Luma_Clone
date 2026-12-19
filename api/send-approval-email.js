import { dispatchApprovalEmail, getMailConfigStatus } from "../server/smtpMailer.js";

async function parseJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(getMailConfigStatus({}, process.env));
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const payload = await parseJsonBody(req);
    const result = await dispatchApprovalEmail(payload, process.env);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(200).json({
      sentLive: false,
      error: err?.message || "Failed to dispatch approval email",
    });
  }
}
