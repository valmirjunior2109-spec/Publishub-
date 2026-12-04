import { cn } from "@/lib/cn";

/**
 * A curva amarela da marca. "top" continua o cabeçalho amarelo e desce em curva para dentro do hero
 * (mais funda na esquerda); "bottom" sobe da esquerda para a direita e fecha o hero.
 * Decorativa: aria-hidden, sem conteúdo.
 */
const PATHS = {
  top: "M0 0H1440V18C1040 18 640 96 0 96Z",
  bottom: "M0 96V84C520 84 1000 64 1440 0V96Z",
} as const;

export function Swoosh({ edge, className }: { edge: keyof typeof PATHS; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 block h-[clamp(36px,6.5vw,96px)] w-full", edge === "top" ? "top-0" : "bottom-0", className)}
    >
      <path d={PATHS[edge]} fill="var(--brand-yellow)" />
    </svg>
  );
}
