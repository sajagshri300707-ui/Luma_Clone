import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { getAuthSession, handleAuthPost } from "./server/authService.js";
import { dispatchApprovalEmail, getMailConfigStatus } from "./server/smtpMailer.js";

function readJsonBody(req) {
  return new Promise((resolve) => {
    let rawBody = "";
    req.on("data", (chunk) => {
      rawBody += chunk.toString("utf8");
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(rawBody || "{}"));
      } catch {
        resolve({});
      }
    });
  });
}

function lumaApiPlugin() {
  return {
    name: "luma-api",
    configureServer(server) {
      const getEnv = () => ({
        ...process.env,
        ...loadEnv(server.config.mode, process.cwd(), ""),
      });

      server.middlewares.use("/api/send-approval-email", (req, res, next) => {
        const mergedEnv = getEnv();

        if (req.method === "GET") {
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(getMailConfigStatus({}, mergedEnv)));
          return;
        }

        if (req.method !== "POST") return next();
        readJsonBody(req).then(async (payload) => {
          try {
            const result = await dispatchApprovalEmail(payload, mergedEnv);
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(result));
          } catch (err) {
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                sentLive: false,
                error: err?.message || "Failed to send email",
              })
            );
          }
        });
      });

      server.middlewares.use("/api/auth", (req, res, next) => {
        const mergedEnv = getEnv();

        if (req.method === "GET") {
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(getAuthSession(req, mergedEnv)));
          return;
        }

        if (req.method !== "POST") return next();
        readJsonBody(req).then(async (payload) => {
          try {
            const result = await handleAuthPost(payload, req, mergedEnv);
            if (result.cookie) {
              res.setHeader("Set-Cookie", result.cookie);
            }
            res.statusCode = result.status || 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(result.body));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                ok: false,
                error: err?.message || "Authentication error",
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), lumaApiPlugin()],
  server: {
    port: 3000,
  },
});
