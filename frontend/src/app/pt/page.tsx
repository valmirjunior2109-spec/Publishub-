import type { Metadata } from "next";
import { FoundingPage } from "@/components/founding/FoundingPage";
import { FOUNDING_COPY } from "@/content/founding";
import { SITE_NAME } from "@/lib/site";

/** A home em português: a página do Founding Customers (veja app/page.tsx). /pt/founding redireciona para cá. */
const t = FOUNDING_COPY.pt.meta;

export const metadata: Metadata = {
  title: { absolute: `${t.title} · ${SITE_NAME}` },
  description: t.description,
  alternates: { canonical: "/pt", languages: { "en-US": "/", "pt-BR": "/pt" } },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "pt_BR", alternateLocale: ["en_US"], url: "/pt", title: t.title, description: t.description },
  twitter: { card: "summary_large_image", title: t.title, description: t.description },
};

export default function HomePt() {
  return <FoundingPage locale="pt" />;
}
