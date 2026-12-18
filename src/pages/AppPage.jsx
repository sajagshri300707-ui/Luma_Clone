import React from "react";
import {
  AppStoreSticker,
  LumaAppQrCode,
  PhoneSticker,
  PlayStoreSticker,
  TicketSticker,
} from "../components/LumaIcons";
import { SubpageNav } from "../components/SubpageNav";

export function AppPage() {
  return (
    <div className="app-download-page">
      <SubpageNav activeRoute="app" transparent />

      <main className="app-download-center">
        <div className="app-download-stage">
          <div className="app-sticker app-sticker-app-store" aria-hidden="true">
            <AppStoreSticker />
          </div>
          <div className="app-sticker app-sticker-play-store" aria-hidden="true">
            <PlayStoreSticker />
          </div>
          <div className="app-sticker app-sticker-ticket" aria-hidden="true">
            <TicketSticker />
          </div>
          <div className="app-sticker app-sticker-phone" aria-hidden="true">
            <PhoneSticker />
          </div>

          <h1
            className="fw-medium"
            style={{ fontSize: "1.65rem", margin: "0 0 0.5rem" }}
          >
            Get the Luma App
          </h1>
          <div
            style={{
              fontSize: 15,
              color: "var(--secondary-color-alpha)",
              maxWidth: 360,
              marginBottom: "2rem",
              lineHeight: 1.5,
            }}
          >
            Scan the QR code below or open{" "}
            <code
              className="mono"
              style={{
                background: "rgba(255,255,255,0.08)",
                padding: "2px 6px",
                borderRadius: 6,
                fontSize: 14,
              }}
            >
              lu.ma/app
            </code>{" "}
            on your phone to download the Luma app.
          </div>

          <div className="qr-wrapper">
            <div className="qr-inner-box">
              <LumaAppQrCode />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
