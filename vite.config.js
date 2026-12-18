import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { sendMailViaSmtp } from "./server/smtpMailer.js";

function lumaEmailApiPlugin() {
  return {
    name: "luma-email-api",
    configureServer(server) {
      server.middlewares.use("/api/send-approval-email", (req, res, next) => {
        if (req.method !== "POST") return next();
        let rawBody = "";
        req.on("data", (chunk) => {
          rawBody += chunk.toString("utf8");
        });
        req.on("end", async () => {
          try {
            const payload = JSON.parse(rawBody || "{}");
            const smtpUser = payload.smtpConfig?.user || process.env.LUMA_SMTP_USER || "";
            const smtpPass = payload.smtpConfig?.pass || process.env.LUMA_SMTP_PASS || "";
            const smtpHost =
              payload.smtpConfig?.host || process.env.LUMA_SMTP_HOST || "smtp.gmail.com";
            const smtpPort = Number(
              payload.smtpConfig?.port || process.env.LUMA_SMTP_PORT || 465
            );

            if (!smtpUser || !smtpPass) {
              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  sentLive: false,
                  reason: "SMTP credentials not configured",
                })
              );
              return;
            }

            const result = await sendMailViaSmtp({
              host: smtpHost,
              port: smtpPort,
              user: smtpUser,
              pass: smtpPass,
              to: payload.to,
              subject: payload.subject,
              html: payload.html,
              icsContent: payload.icsContent,
            });

            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ sentLive: true, info: result.response }));
          } catch (err) {
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                sentLive: false,
                error: err?.message || "Failed to send via SMTP",
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), lumaEmailApiPlugin()],
  server: {
    port: 3000,
  },
});
