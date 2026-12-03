"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { FOUNDING_CLOSES_LABEL, FOUNDING_TERMS, foundingClosed } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";

let cached: Promise<number | null> | null = null;

/** Uma consulta por página, mesmo com o contador em mais de um lugar. */
function loadLeft(): Promise<number | null> {
  cached ??= fetch("/api/founding/spots")
    .then((r) => (r.ok ? r.json() : null))
    .then((body: { left?: number | null } | null) => (typeof body?.left === "number" ? body.left : null))
    .catch(() => null);
  return cached;
}

/**
 * Quantas vagas de Founding Customer ainda existem, com o número real do banco. Enquanto carrega, ou se o banco
 * não responder, mostra só o limite ("10 vagas"), que é sempre verdade.
 */
export function FoundingSpots({ className, locale = "en" }: { className?: string; locale?: Locale }) {
  const [left, setLeft] = useState<number | null>(null);
  // o prazo é checado no navegador, depois de carregar: a página é estática e o HTML foi gerado antes da data
  const [closed, setClosed] = useState(false);
  const limit = FOUNDING_TERMS.spots;

  useEffect(() => {
    let alive = true;
    const timer = setTimeout(() => setClosed(foundingClosed()), 0);
    void loadLeft().then((value) => {
      if (alive) setLeft(value);
    });
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  const pt = locale === "pt";
  const closes = FOUNDING_CLOSES_LABEL[pt ? "pt" : "en"];
  let text: string;
  if (closed) text = pt ? "Plano de fundador encerrado" : "Founding plan closed";
  else if (left === null) text = pt ? `Só ${limit} vagas · fecha em ${closes}` : `Only ${limit} spots · closes ${closes}`;
  else if (left <= 0) text = pt ? "Vagas esgotadas" : "All spots taken";
  else text = pt ? `${left} de ${limit} vagas · fecha em ${closes}` : `${left} of ${limit} spots left · closes ${closes}`;

  return (
    <p className={cn("flex items-center gap-2 font-pixel text-base text-accent", className)} aria-live="polite">
      <span aria-hidden="true" className="h-2 w-2 bg-action" />
      {text}
    </p>
  );
}
