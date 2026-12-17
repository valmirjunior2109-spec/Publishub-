import { ImageResponse } from "next/og";
import { OG_SIZE, OgFrame } from "@/lib/brand/og";

/** A prévia do link da home: a promessa da Publishub sobre o Midnight, com a logo pixel-art e a oferta no rodapé. */
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Publishub: know your AI-built app broke before your users do. Free check; daily monitoring for US$ 19/month.";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <OgFrame badge="For apps built with AI" footer="Free check in a minute. Daily monitoring for US$ 19/month.">
        <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, lineHeight: 1.08 }}>
          <div style={{ display: "flex", color: "#A6A6B8" }}>Know your app broke</div>
          <div style={{ display: "flex", alignItems: "flex-end", color: "#FAEA08" }}>
            before your users do.
            <div style={{ display: "flex", width: 34, height: 66, marginLeft: 10, marginBottom: 8, backgroundColor: "#7C43EE" }} />
          </div>
        </div>
      </OgFrame>
    ),
    size,
  );
}
