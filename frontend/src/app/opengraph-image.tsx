import { ImageResponse } from "next/og";
import { OG_SIZE, OgFrame } from "@/lib/brand/og";

/** A prévia do link da home: a promessa da Publishub sobre o Midnight, com a logo pixel-art e o posicionamento no rodapé. */
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Publishub, the AI software quality agent: Build with AI. Ship with confidence.";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <OgFrame badge="AI software quality agent" footer="AI builds software. Publishub makes it reliable.">
        <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, lineHeight: 1.08 }}>
          <div style={{ display: "flex", color: "#A6A6B8" }}>Build with AI.</div>
          <div style={{ display: "flex", alignItems: "flex-end", color: "#FAEA08" }}>
            Ship with confidence.
            <div style={{ display: "flex", width: 34, height: 66, marginLeft: 10, marginBottom: 8, backgroundColor: "#7C43EE" }} />
          </div>
        </div>
      </OgFrame>
    ),
    size,
  );
}
