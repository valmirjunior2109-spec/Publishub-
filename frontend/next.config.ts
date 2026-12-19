import type { NextConfig } from "next";

/*
 * O site é a Pearcrow de verificação de aplicações feitas com IA. Os endereços dos produtos
 * anteriores levam para a home, para links salvos e o Google não caírem num 404:
 * - a análise de vídeo (em 11 idiomas; o código antigo foi removido e fica só no histórico do git);
 * - as landings do scanner de acessibilidade para lojas Shopify, descontinuado.
 * Os relatórios do scanner (/scan/...) e a página de sucesso da reserva dele (/reserve/success)
 * NÃO redirecionam: não existe substituto, então respondem 404.
 */
// o português voltou em /pt (a home, o teste grátis e o Founding Customers): fica fora desta lista e tem regra própria abaixo
const LOCALES = "es|fr|de|it|hi|id|tr|ja|ko|en";
const OLD_ROUTES = [
  "/try",
  "/new-analysis",
  "/results/:path*",
  "/dashboard",
  "/memory",
  "/account",
  "/tools/:path*",
  "/tools",
  "/s/:path*",
  "/partners",
  "/appsumo",
  "/welcome",
  "/thank-you",
  "/success",
  "/notion/:path*",
  "/signup",
  "/reset-password",
  "/design-system",
  // as landings do scanner de acessibilidade para lojas Shopify (descontinuado)
  "/scanner",
  "/shopify-ada-compliance-checker",
  "/accessibility-statement",
  // os endereços em português de antes da troca para o inglês
  "/planos",
  "/experimentar",
  "/guias",
  "/nova-analise",
  "/conta",
  "/memoria",
  "/obrigado",
  "/bem-vindo",
  "/redefinir-senha",
  "/termos",
  "/privacidade",
  "/analise/:path*",
];

async function redirects() {
  return [
    // o domínio antigo (getpublishub.com, com e sem www) leva para o novo, com o mesmo caminho: links salvos e o Google seguem
    { source: "/:path*", has: [{ type: "host" as const, value: "(?:www\\.)?getpublishub\\.com" }], destination: "https://pearcrow.com/:path*", permanent: true },
    // /es/terms → /terms: esses idiomas não existem mais
    { source: `/:locale(${LOCALES})`, destination: "/", permanent: true },
    { source: `/:locale(${LOCALES})/:path*`, destination: "/:path*", permanent: true },
    // /pt, /pt/check (e os relatórios em /pt/check/...), /pt/founding, /pt/billing e /pt/go/... (anúncios) existem;
    // os outros endereços antigos em /pt vão para a versão sem /pt
    { source: "/pt/:path((?!check(?:/|$)|founding$|billing$|go/).+)", destination: "/:path", permanent: true },
    { source: "/pricing", destination: "/#pricing", permanent: true },
    // a lista de espera morou em /verify antes de virar a home (temporário: o endereço pode voltar a ser usado)
    { source: "/verify", destination: "/", permanent: false },
    { source: "/termos", destination: "/terms", permanent: true },
    { source: "/privacidade", destination: "/privacy", permanent: true },
    ...OLD_ROUTES.filter((source) => source !== "/termos" && source !== "/privacidade").map((source) => ({ source, destination: "/", permanent: true })),
  ];
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  // Abas abertas durante um deploy: com o id do deploy nos assets, o Next percebe a troca e recarrega.
  deploymentId: process.env.VERCEL_DEPLOYMENT_ID,
  // O Chromium do teste grátis (binários comprimidos) precisa ir junto em toda função que roda um teste:
  // o /check, o "testar de novo" e a execução do monitor diário.
  outputFileTracingIncludes: {
    "/api/check": ["./node_modules/@sparticuz/chromium/bin/**/*"],
    "/api/check/\\[id\\]/recheck": ["./node_modules/@sparticuz/chromium/bin/**/*"],
    "/api/monitors/run": ["./node_modules/@sparticuz/chromium/bin/**/*"],
    "/api/signup-test": ["./node_modules/@sparticuz/chromium/bin/**/*"],
  },
  redirects,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
