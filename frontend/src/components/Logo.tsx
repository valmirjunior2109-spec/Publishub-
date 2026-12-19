import { useId, type CSSProperties } from "react";
import Link from "next/link";
import { LOGO_VIEWBOX, PEAR, PEAR_GRADIENTS } from "@/lib/brand/logo-art";
import { cn } from "@/lib/cn";
import { SITE_NAME } from "@/lib/site";

/**
 * A marca: a pera verde-limão em degradê, mordida do lado direito, com o cabinho e a folha.
 * A mordida faz parte do contorno: o fundo aparece por ela. Decorativa: quem dá o nome é o texto ou o aria-label de quem usa.
 */
export function LogoMark({ size = 32, className, style }: { size?: number | string; className?: string; style?: CSSProperties }) {
  // um id por logo: duas logos na mesma página não podem dividir os mesmos degradês
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const parts = (["body", "leaf", "stem"] as const).map((part) => ({ part, id: `pear-${part}-${id}`, g: PEAR_GRADIENTS[part] }));
  return (
    <svg width={size} height={size} viewBox={LOGO_VIEWBOX} aria-hidden="true" focusable="false" className={cn("shrink-0", className)} style={style}>
      <defs>
        {parts.map(({ id: gid, g }) => (
          <linearGradient key={gid} id={gid} gradientUnits="userSpaceOnUse" x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>
            {g.stops.map(([offset, color], index) => (
              <stop key={index} offset={offset} stopColor={color} />
            ))}
          </linearGradient>
        ))}
      </defs>
      {parts.map(({ part, id: gid }) => (
        <path key={part} d={PEAR[part]} fill={`url(#${gid})`} />
      ))}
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
