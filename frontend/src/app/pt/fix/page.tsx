import type { Metadata } from "next";
import { FixPage, fixPreset } from "@/components/fix/FixPage";
import { FIX_COPY } from "@/content/fix";
import { SITE_NAME } from "@/lib/site";

const t = FIX_COPY.pt.meta;

export const metadata: Metadata = {
  title: { absolute: `${t.title} · ${SITE_NAME}` },
  description: t.description,
  alternates: { canonical: "/pt/fix", languages: { "en-US": "/fix", "pt-BR": "/pt/fix" } },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "pt_BR", url: "/pt/fix", title: t.title, description: t.description },
  twitter: { card: "summary_large_image", title: t.title, description: t.description },
};

export default async function FixPt({ searchParams }: { searchParams: Promise<{ url?: string | string[]; check?: string | string[]; from?: string | string[] }> }) {
  return <FixPage locale="pt" preset={fixPreset(await searchParams)} />;
}
