/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { EVENT } from "@/config/event";

export const alt = `${EVENT.titleEnglish} | ${EVENT.eventLabel}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  let bmjLogoSrc = null;
  let riseNShineLogoSrc = null;

  try {
    const bmjData = await readFile(join(process.cwd(), "public", "bmj-logo.png"));
    bmjLogoSrc = `data:image/png;base64,${bmjData.toString("base64")}`;
  } catch (e) {
    // fallback
  }

  try {
    const rnsData = await readFile(join(process.cwd(), "public", "rise-n-shine-logo.jpg"));
    riseNShineLogoSrc = `data:image/jpeg;base64,${rnsData.toString("base64")}`;
  } catch (e) {
    // fallback
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #FFF9F0 0%, #FAF2F6 45%, #E9D7EB 100%)",
          padding: "50px 60px",
          fontFamily: "sans-serif",
          position: "relative",
          border: "12px solid #D5A14A",
        }}
      >
        {/* Top Header Row with both logos */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {bmjLogoSrc && (
              <img
                src={bmjLogoSrc}
                width={70}
                height={70}
                style={{ objectFit: "contain", borderRadius: "50%", background: "#FFFFFF", padding: "4px" }}
                alt="BMJ"
              />
            )}
            {riseNShineLogoSrc && (
              <img
                src={riseNShineLogoSrc}
                width={70}
                height={70}
                style={{ objectFit: "cover", borderRadius: "50%", border: "2px solid #D5A14A" }}
                alt="Rise N Shine"
              />
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#69083F",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Bantva Memon Jamat &amp; Rise N Shine
              </span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#3D2233",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                }}
              >
                Present Free Masterclass For Women
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#69083F",
              border: "2px solid #D5A14A",
              borderRadius: "50px",
              padding: "10px 24px",
              color: "#FFF9F0",
              fontWeight: 800,
              fontSize: "16px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Limited Seats • Free Entry
          </div>
        </div>

        {/* Center Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span
            style={{
              fontSize: "58px",
              fontWeight: 900,
              color: "#69083F",
              lineHeight: 1.05,
              textTransform: "uppercase",
            }}
          >
            BA HUNAR BA IKHTIYAR
          </span>
          <span
            style={{
              fontSize: "36px",
              fontWeight: 900,
              color: "#3D2233",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
            }}
          >
            ZERO TO PRO — Learn to Use AI to Earn from Home
          </span>
          <span
            style={{
              fontSize: "22px",
              color: "#69083F",
              fontWeight: 700,
            }}
          >
            Empowering Women with Practical Artificial Intelligence Skills
          </span>
        </div>

        {/* Bottom Details Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(255, 255, 255, 0.95)",
            border: "2px solid #D5A14A",
            borderRadius: "20px",
            padding: "18px 30px",
          }}
        >
          <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
            <span style={{ fontSize: "18px", fontWeight: 800, color: "#69083F" }}>
              Sunday, 15 Nov 2026
            </span>
            <span style={{ fontSize: "18px", fontWeight: 800, color: "#3D2233" }}>
              3:30 PM PKT
            </span>
            <span style={{ fontSize: "18px", fontWeight: 700, color: "#3D2233" }}>
              Hoor Bai Hajiani Bantva Memon Community Hall
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 800,
              color: "#69083F",
              textTransform: "uppercase",
            }}
          >
            Trainer: Ms. Saba Vayani
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
