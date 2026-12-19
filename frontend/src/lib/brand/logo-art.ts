/**
 * A logo da Pearcrow: uma pera verde, inclinada, com uma mordida do lado direito, o cabinho e a folha.
 * Desenhada num quadro de 100 × 100. A mordida é uma máscara (três círculos que recortam o corpo), então o que fica
 * atrás da logo aparece pela mordida, em qualquer fundo.
 *
 * A mesma arte serve ao componente (components/Logo.tsx) e às imagens geradas (favicon, ícone do iPhone, prévias de link).
 */

export const LOGO_COLORS = { pear: "#018D3E", ink: "#0E2A18", cream: "#FDF7E6", red: "#E71506" } as const;

export const LOGO_VIEWBOX = "0 0 100 100";

/** A pera em pé; o grupo inteiro gira e encolhe para ela ficar inclinada e caber no quadro. */
export const PEAR = {
  transform: "translate(7.5 8.7) scale(0.85) rotate(-47 50 58)",
  body: "M50 22C42 22 38 30 38 39C38 47 22 52 22 70C22 86 35 96 50 96C65 96 78 86 78 70C78 52 62 47 62 39C62 30 58 22 50 22Z",
  stem: "M50 24C50 17 52 12 56 8",
  leaf: "M54 15C59 7 68 5 75 8C71 15 62 19 54 15Z",
  /** a mordida: [cx, cy, r] de cada dente */
  bite: [
    [79, 55, 11],
    [81, 67, 11],
    [78, 79, 9],
  ],
} as const;

/**
 * A logo como SVG em texto (favicon, imagens de prévia). body é a cor da pera, detail a do cabinho e da folha.
 * Com background, a logo vai sobre um quadrado dessa cor (radius arredonda os cantos); pad é a margem, em unidades.
 */
export function logoSvg({
  body = LOGO_COLORS.pear,
  detail = LOGO_COLORS.ink,
  background,
  radius = 0,
  pad = 0,
}: { body?: string; detail?: string; background?: string; radius?: number; pad?: number } = {}): string {
  const size = 100 + pad * 2;
  const bite = PEAR.bite.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#000"/>`).join("");
  const bg = background ? `<rect x="${-pad}" y="${-pad}" width="${size}" height="${size}" rx="${radius}" fill="${background}"/>` : "";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${size} ${size}">${bg}` +
    `<defs><mask id="bite" maskUnits="userSpaceOnUse" x="-50" y="-50" width="200" height="200"><rect x="-50" y="-50" width="200" height="200" fill="#fff"/>${bite}</mask></defs>` +
    `<g transform="${PEAR.transform}"><path d="${PEAR.body}" fill="${body}" mask="url(#bite)"/>` +
    `<path d="${PEAR.stem}" stroke="${detail}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="${PEAR.leaf}" fill="${detail}"/></g></svg>`
  );
}
