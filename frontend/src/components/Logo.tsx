import { useId, type CSSProperties } from "react";
import Link from "next/link";
import { LOGO_VIEWBOX, PEAR } from "@/lib/brand/logo-art";
import { cn } from "@/lib/cn";
import { SITE_NAME } from "@/lib/site";

/**
 * A marca: a pera verde-pera (#018D3E), inclinada e mordida. O cabinho e a folha usam --logo-pen, a cor do texto do
 * contexto (tinta no claro, creme no escuro e nas faixas). A mordida é uma máscara: o fundo aparece por ela.
 * Decorativa: quem dá o nome é o texto ou o aria-label de quem usa.
 */
export function LogoMark({ size = 32, className, style, body = "#018D3E" }: { size?: number | string; className?: string; style?: CSSProperties; body?: string }) {
  // um id por logo: duas logos na mesma página não podem dividir a mesma máscara
  const mask = `bite-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg width={size} height={size} viewBox={LOGO_VIEWBOX} aria-hidden="true" focusable="false" className={cn("shrink-0", className)} style={style}>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="-50" y="-50" width="200" height="200">
          <rect x="-50" y="-50" width="200" height="200" fill="#fff" />
          {PEAR.bite.map(([cx, cy, r]) => (
            <circle key={cy} cx={cx} cy={cy} r={r} fill="#000" />
          ))}
        </mask>
      </defs>
      <g transform={PEAR.transform}>
        <path d={PEAR.body} fill={body} mask={`url(#${mask})`} />
        {/* pelo style: var() num atributo fill/stroke não funciona em todo navegador */}
        <path d={PEAR.stem} strokeWidth={4} fill="none" strokeLinecap="round" style={{ stroke: "var(--logo-pen)" }} />
        <path d={PEAR.leaf} style={{ fill: "var(--logo-pen)" }} />
      </g>
    </svg>
  );
}

/** A pera e o nome. O link leva à home (ou ao início da página de quem chama) e se chama "Pearcrow" para os leitores de tela. */
export function Logo({ href = "/", label = `${SITE_NAME} home` }: { href?: string; label?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center text-ink no-underline hover:text-ink" aria-label={label}>
      <span aria-hidden="true" className="inline-flex items-center gap-1.5 whitespace-nowrap font-brand text-[1.2rem] font-bold leading-none tracking-[-0.02em] sm:text-[1.6rem]">
        <LogoMark size="1.55em" />
        {SITE_NAME}
      </span>
    </Link>
  );
}
