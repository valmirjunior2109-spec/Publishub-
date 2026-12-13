import type { Metadata } from "next";
import { FoundingPage } from "@/components/founding/FoundingPage";
import { FOUNDING_COPY } from "@/content/founding";
import { SITE_NAME } from "@/lib/site";

/**
 * A home é a página do Founding Customers (desde dezembro de 2026): a validação é por cliente pagante, então o
 * domínio principal vende o plano pago. /founding redireciona para cá (next.config.ts).
 */
const t = FOUNDING_COPY.en.meta;

export const metadata: Metadata = {
  title: { absolute: `${t.title} · ${SITE_NAME}` },
  description: t.description,
  alternates: { canonical: "/", languages: { "en-US": "/", "pt-BR": "/pt" } },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US", alternateLocale: ["pt_BR"], url: "/", title: t.title, description: t.description },
  twitter: { card: "summary_large_image", title: t.title, description: t.description },
};

export default function Home() {
  return <FoundingPage locale="en" />;
}
