// Real stateless HMAC-signed Email OTP & Google OAuth verification (zero DB required)
import crypto from "node:crypto";
import { dispatchApprovalEmail, getMailConfigStatus } from "./smtpMailer.js";

const SESSION_COOKIE = "luma_session";
const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function getSecret(env = process.env) {
  const seed =
    env.AUTH_SECRET ||
    env.LUMA_SMTP_PASS ||
    env.RESEND_API_KEY ||
    "luma-ephemeral-dev-key";
  return crypto.createHash("sha256").update(`luma-auth:${seed}`).digest();
}

function signPayload(obj, env = process.env) {
  const data = Buffer.from(JSON.stringify(obj), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret(env))
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

function verifyToken(token, env = process.env) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = crypto
    .createHmac("sha256", getSecret(env))
    .update(data)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function hashOtp(email, code, env = process.env) {
  return crypto
    .createHmac("sha256", getSecret(env))
    .update(`otp:${email.toLowerCase()}:${code}`)
    .digest("hex");
}

function parseCookies(cookieHeader = "") {
  const out = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  }
  return out;
}

function buildSessionCookie(user, isSecure, env = process.env) {
  const token = signPayload(
    {
      ...user,
      exp: Date.now() + SESSION_TTL_MS,
    },
    env
  );
  const secureFlag = isSecure ? "; Secure" : "";
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(
    SESSION_TTL_MS / 1000
  )}${secureFlag}`;
}

function buildClearCookie(isSecure) {
  const secureFlag = isSecure ? "; Secure" : "";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`;
}

function buildOtpEmailHtml(code, email) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>${code} is your Luma sign-in code</title></head>
<body style="margin:0;padding:28px;background-color:#0f0f10;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Inter',Segoe UI,Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:460px;margin:0 auto;background-color:#17171a;border:1px solid #28282d;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="padding:28px 26px;">
        <div style="font-size:18px;font-weight:700;color:#ffffff;margin-bottom:18px;">luma✦</div>
        <h1 style="margin:0 0 8px;font-size:20px;font-weight:600;color:#ffffff;">Sign in to Luma</h1>
        <p style="margin:0 0 20px;font-size:14px;line-height:1.5;color:#a1a1aa;">
          Enter this verification code to sign in with <strong style="color:#ffffff;">${email}</strong>:
        </p>
        <div style="background:#232328;border:1px solid #34343c;border-radius:10px;padding:16px;text-align:center;font-size:32px;font-weight:700;letter-spacing:8px;color:#ffffff;">
          ${code}
        </div>
        <p style="margin:18px 0 0;font-size:12.5px;color:#82828b;line-height:1.5;">
          This code expires in 10 minutes. If you didn’t request this email, you can safely ignore it.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function getAuthSession(req, env = process.env) {
  const cookies = parseCookies(req.headers?.cookie || "");
  const token = cookies[SESSION_COOKIE];
  const session = verifyToken(token, env);
  const mailStatus = getMailConfigStatus({}, env);
  const googleClientId = String(
    env.GOOGLE_CLIENT_ID || env.VITE_GOOGLE_CLIENT_ID || ""
  ).trim();

  if (!session || !session.email) {
    return {
      user: null,
      emailAuthEnabled: mailStatus.configured,
      googleClientId,
    };
  }
  return {
    user: {
      email: session.email,
      name: session.name || "",
      picture: session.picture || "",
      provider: session.provider || "email",
      verified: true,
    },
    emailAuthEnabled: mailStatus.configured,
    googleClientId,
  };
}

export async function handleAuthPost(payload, req, env = process.env) {
  const action = String(payload?.action || "").trim();
  const isSecure =
    req.headers?.["x-forwarded-proto"] === "https" ||
    String(req.headers?.origin || "").startsWith("https://");

  if (action === "logout") {
    return {
      status: 200,
      cookie: buildClearCookie(isSecure),
      body: { ok: true },
    };
  }

  if (action === "send-otp") {
    const email = String(payload?.email || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return {
        status: 400,
        body: { ok: false, error: "Please enter a valid email address." },
      };
    }

    const code = String(crypto.randomInt(100000, 999999));
    const challengeToken = signPayload(
      {
        email,
        hash: hashOtp(email, code, env),
        exp: Date.now() + OTP_TTL_MS,
      },
      env
    );

    const dispatch = await dispatchApprovalEmail(
      {
        to: email,
        fromName: "Luma",
        subject: `${code} is your Luma sign-in code`,
        html: buildOtpEmailHtml(code, email),
      },
      env
    );

    if (!dispatch.sentLive) {
      return {
        status: 500,
        body: {
          ok: false,
          error:
            dispatch.error ||
            dispatch.reason ||
            "Could not send verification email. Please try again.",
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        email,
        challengeToken,
        expiresInSeconds: 600,
      },
    };
  }

  if (action === "verify-otp") {
    const email = String(payload?.email || "").trim().toLowerCase();
    const code = String(payload?.code || "").replace(/\D/g, "");
    const challengeToken = String(payload?.challengeToken || "");

    const parsed = verifyToken(challengeToken, env);
    if (!parsed || parsed.email !== email) {
      return {
        status: 401,
        body: { ok: false, error: "Verification code expired. Please request a new code." },
      };
    }

    const providedHash = Buffer.from(hashOtp(email, code, env), "hex");
    const expectedHash = Buffer.from(parsed.hash, "hex");
    if (
      code.length !== 6 ||
      providedHash.length !== expectedHash.length ||
      !crypto.timingSafeEqual(providedHash, expectedHash)
    ) {
      return {
        status: 401,
        body: { ok: false, error: "Incorrect code. Please check your inbox and try again." },
      };
    }

    const user = {
      email,
      name: "",
      provider: "email",
      verified: true,
    };

    return {
      status: 200,
      cookie: buildSessionCookie(user, isSecure, env),
      body: { ok: true, user },
    };
  }

  if (action === "google") {
    const idToken = String(payload?.idToken || "").trim();
    if (!idToken) {
      return { status: 400, body: { ok: false, error: "Missing Google token." } };
    }

    const resp = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    const info = await resp.json().catch(() => null);
    if (!resp.ok || !info || info.email_verified !== "true") {
      return {
        status: 401,
        body: { ok: false, error: "Google sign-in verification failed." },
      };
    }

    const expectedClientId = String(
      env.GOOGLE_CLIENT_ID || env.VITE_GOOGLE_CLIENT_ID || ""
    ).trim();
    if (expectedClientId && info.aud !== expectedClientId) {
      return {
        status: 401,
        body: { ok: false, error: "Invalid Google OAuth audience." },
      };
    }

    const user = {
      email: String(info.email).toLowerCase(),
      name: info.name || "",
      picture: info.picture || "",
      provider: "google",
      verified: true,
    };

    return {
      status: 200,
      cookie: buildSessionCookie(user, isSecure, env),
      body: { ok: true, user },
    };
  }

  if (action === "update-session-name") {
    const current = getAuthSession(req, env).user;
    if (!current) {
      return { status: 401, body: { ok: false, error: "Not signed in." } };
    }
    const updated = {
      ...current,
      name: String(payload?.name || current.name || "").trim(),
    };
    return {
      status: 200,
      cookie: buildSessionCookie(updated, isSecure, env),
      body: { ok: true, user: updated },
    };
  }

  return { status: 400, body: { ok: false, error: "Unknown auth action." } };
}
