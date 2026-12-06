// ============================================================
// Le logo de Pelse — le VRAI, celui de l'application.
//
// Le carré bleu de la marque (`--marque`, #1D4ED8, le bleu des boutons et de l'icône de
// l'app depuis le 04/12/2026) et le symbole blanc. En SVG : il se
// redimensionne sans jamais devenir flou, et pèse quelques octets. La
// géométrie est reprise telle quelle de l'app (app/pelse-logo.tsx), pour que
// le site et le logiciel montrent exactement la même marque.
//
// LE CADRE DE L'ICÔNE (06/12/2026, « le logo est pas bon sur pelse.fr ») :
// le symbole tient 30 % de la largeur, centré, comme sur l'icône de l'app et
// dans l'app depuis le 05/12 (viewBox agrandi, pelse/app/pelse-logo.tsx).
// Avec le cadre 0 0 640 640, il en prenait 55 %.
//
// Un seul tracé et non des rectangles juxtaposés : des bords partagés
// laisseraient un fin liseré d'anticrénelage entre les formes.
//
// Tout le site passe par ici. Le jour où la marque évolue, c'est ce fichier
// et lui seul.
// ============================================================
export function Marque({ taille = 26 }: { taille?: number }) {
  return (
    <svg width={taille} height={taille} viewBox="-265 -266 1173 1173"
         aria-hidden="true" focusable="false">
      <rect x="-265" y="-266" width="1173" height="1173" rx="271" fill="var(--marque)" />
      <path d="M205 135 H495 V540 H405 V225 H295 V465 H140 V375 H205 Z" fill="var(--sur-marque)" />
    </svg>
  );
}

/** Marque + mot « Pelse ». `taille` est celle du symbole, en pixels. */
export default function Logo({ taille = 26, mot = true }: { taille?: number; mot?: boolean }) {
  return (
    <span className="logo" style={{ ["--logo-taille" as string]: `${taille}px` }}>
      <Marque taille={taille} />
      {mot && <span className="logo__mot">Pelse</span>}
    </span>
  );
}
