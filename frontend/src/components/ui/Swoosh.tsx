"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * A curva amarela da marca. "top" continua o cabeçalho amarelo e desce em curva para dentro do hero
 * (mais funda na esquerda); "bottom" sobe da esquerda para a direita e fecha o hero.
 *
 * Movimento: a curva ondula de leve (os pontos de controle sobem e descem poucos pixels).
 * - Ao abrir a página, ondula por ~4,5 s e desacelera até parar (nada se move sozinho por mais de 5 s).
 * - Depois, só se mexe junto com a rolagem: quem move é a pessoa, não a página.
 * - Com "reduzir movimento", fica parada.
 * Decorativa: aria-hidden, sem conteúdo.
 */

// viewBox 1440 x 110: a curva parada ocupa 0..96 (topo) ou 14..110 (base); a folga é para a onda
const VIEW_H = 110;
const INTRO_MS = 4500;
// quanto a fase anda por pixel rolado
const SCROLL_RATE = 0.006;

function path(edge: "top" | "bottom", p: number): string {
  const s = (k: number, amp: number) => amp * Math.sin(p + k);
  if (edge === "top") {
    // parada: M0 0H1440V18C1040 18 640 96 0 96Z
    const y1 = 18 + s(0, 5);
    const c1 = 18 + s(1.3, 9);
    const c2 = 96 - s(2.4, 9);
    const y4 = 96 + s(0.7, 6);
    return `M0 0H1440V${y1.toFixed(2)}C1040 ${c1.toFixed(2)} 640 ${c2.toFixed(2)} 0 ${y4.toFixed(2)}Z`;
  }
  // parada: M0 110V98C520 98 1000 78 1440 14V110Z
  const y0 = 98 + s(0.4, 6);
  const c1 = 98 - s(1.6, 9);
  const c2 = 78 + s(2.7, 9);
  const y3 = 14 + s(1.1, 5);
  return `M0 ${VIEW_H}V${y0.toFixed(2)}C520 ${c1.toFixed(2)} 1000 ${c2.toFixed(2)} 1440 ${y3.toFixed(2)}V${VIEW_H}Z`;
}

export function Swoosh({ edge, className }: { edge: "top" | "bottom"; className?: string }) {
  const ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let introPhase = 0;
    const start = performance.now();
    const draw = () => el.setAttribute("d", path(edge, introPhase + window.scrollY * SCROLL_RATE));

    // a entrada: a velocidade cai até zero em INTRO_MS (ease-out), então a onda assenta sozinha
    const intro = (now: number) => {
      const t = Math.min(1, (now - start) / INTRO_MS);
      introPhase = 2.6 * (1 - (1 - t) * (1 - t));
      draw();
      if (t < 1) raf = requestAnimationFrame(intro);
    };
    raf = requestAnimationFrame(intro);

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        draw();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [edge]);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 1440 ${VIEW_H}`}
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 block h-[clamp(40px,7.5vw,110px)] w-full", edge === "top" ? "top-0" : "bottom-0", className)}
    >
      <path ref={ref} d={path(edge, 0)} fill="var(--brand-yellow)" />
    </svg>
  );
}
