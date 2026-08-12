import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The card is dark, so it takes the reverse cut of the lockup. Read once at
 * module scope — the asset never varies by request.
 */
const lockup = await readFile(
  join(process.cwd(), "public", "brand", "execovate-lockup-reverse.png"),
  "base64",
);
const lockupSrc = `data:image/png;base64,${lockup}`;

const INK = "#0b1220";
const BRAND = "#70d6d1";
const STEEL = "#6b8ead";

const practices = [
  "SAP & Oracle",
  "AI & Automation",
  "Software Engineering",
  "Cloud & DevOps",
];

/**
 * Social card. Composed from the same primitives as the site: deep dark field,
 * blueprint rules, the brand lockup and a single teal accent. Drawn with flex
 * boxes only, which is all the OG image renderer supports.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: INK,
          backgroundImage: `radial-gradient(900px 520px at 88% 4%, rgba(112,214,209,0.20), transparent 62%), radial-gradient(700px 460px at 2% 104%, rgba(107,142,173,0.20), transparent 66%)`,
          color: "#ffffff",
          fontSize: 32,
        }}
      >
        {/* Blueprint rules, drawn individually — no repeating gradients here. */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 240 * (i + 1),
              width: 1,
              backgroundColor: "rgba(255,255,255,0.055)",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 210,
            height: 1,
            backgroundColor: "rgba(255,255,255,0.055)",
          }}
        />

        {/* --- Identity ------------------------------------------------- */}
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the OG
              renderer only understands <img>; next/image has no effect here. */}
          <img src={lockupSrc} alt="" width={347} height={70} />
        </div>

        {/* --- Statement ------------------------------------------------ */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              maxWidth: 900,
            }}
          >
            Digital Transformation, Done Right.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 27,
              lineHeight: 1.45,
              maxWidth: 780,
              color: "#c3ccd8",
            }}
          >
            Enterprise technology partner — strategy, ERP, AI, software, cloud
            and the support that keeps it running.
          </div>
        </div>

        {/* --- Practices and contact ------------------------------------ */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              height: 1,
              width: "100%",
              backgroundColor: "rgba(255,255,255,0.12)",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 21,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              {practices.map((practice, i) => (
                <div
                  key={practice}
                  style={{ display: "flex", alignItems: "center", gap: 18 }}
                >
                  {i > 0 ? (
                    <div
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: STEEL,
                      }}
                    />
                  ) : null}
                  <div style={{ color: "#dbe2ea" }}>{practice}</div>
                </div>
              ))}
            </div>
            <div style={{ color: BRAND }}>
              {site.url.replace(/^https?:\/\//, "")}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
