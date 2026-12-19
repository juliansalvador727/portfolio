import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/*
 * The link-preview card (Open Graph + Twitter). It is drawn from the same
 * assets as the home page hero — the lake landscape, the photo, the serif
 * name — so a redesign of those carries into the preview without a new PNG.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Julian Salvador — computer engineering at uwaterloo";

const asset = (...path: string[]) => readFile(join(process.cwd(), ...path));
const dataUrl = (bytes: Buffer, type: string) =>
  `data:${type};base64,${bytes.toString("base64")}`;

// Matches globals.css: laid paper, cobalt ink.
const glaze = "#faf9f5";
const cobalt = "#2555c6";
const foreground = "#192338";
const muted = "#596476";

// The lake strip is 480 × 108 per layer; its top layer is the still frame.
const SCALE = 2;
const STRIP = { width: 480 * SCALE, height: 108 * SCALE };

export async function renderOgCard() {
  const [lake, photo, serif, sans] = await Promise.all([
    asset("public/landscapes/lake.png"),
    asset("public/about-photo.jpg"),
    asset("src/assets/fonts/InstrumentSerif-Italic.ttf"),
    asset("src/assets/fonts/Geist-Regular.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: glaze,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: STRIP.width }}>
          <div
            style={{
              display: "flex",
              width: STRIP.width,
              height: STRIP.height,
              overflow: "hidden",
              borderRadius: 8,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              src={dataUrl(lake, "image/png")}
              width={STRIP.width}
              height={324 * SCALE}
              style={{ imageRendering: "pixelated" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 52,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontFamily: "Instrument Serif",
                  fontStyle: "italic",
                  fontSize: 104,
                  lineHeight: 1,
                  letterSpacing: -2,
                  color: cobalt,
                }}
              >
                julian salvador
              </div>
              <div style={{ marginTop: 22, fontSize: 32, color: foreground, opacity: 0.85 }}>
                computer engineering at uwaterloo
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              src={dataUrl(photo, "image/jpeg")}
              width={156}
              height={156}
              style={{ borderRadius: 9999, objectFit: "cover" }}
            />
          </div>

          <div style={{ marginTop: 40, fontSize: 22, color: muted }}>
            juliansalvador.com
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "italic", weight: 400 },
        { name: "Geist", data: sans, style: "normal", weight: 400 },
      ],
    },
  );
}
