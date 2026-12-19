/**
 * Strukturierte Daten (JSON-LD) für Google und KI-Suchdienste.
 * Sie beschreiben, was auf der Seite steht: Produkt mit Bewertung, Artikel, Liste, Brotkrumen.
 */
export const SITE = 'https://www.umweltbewusster-alltag.de';
export const HERAUSGEBER = { '@type': 'Organization', name: 'Umweltbewusster Alltag', url: `${SITE}/` };

export function url(pfad: string) {
  return new URL(pfad, SITE).toString();
}

export function brotkrumen(liste: { name: string; href?: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: liste.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      ...(b.href ? { item: url(b.href) } : {}),
    })),
  };
}

export function isoDatum(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** Marke + Name, ohne die Marke doppelt zu nennen (z. B. „WMF WMF Silk“). */
export function produktName(marke: string, name: string) {
  return name.toLowerCase().includes(marke.toLowerCase()) ? name : `${marke} ${name}`;
}

/** Produkt-Titel für Google: Klammerzusatz weglassen, wenn der Titel sonst über etwa 60 Zeichen geht. */
export function produktTitel(marke: string, name: string, punkte?: number) {
  const ende = ` nachhaltig?${punkte !== undefined ? ` ${punkte}/10 Punkte` : ' Der Check'}`;
  const voll = produktName(marke, name) + ende;
  if (voll.length <= 60) return voll;
  const kurz = produktName(marke, name.replace(/\s*\([^)]*\)\s*/g, ' ').trim()) + ende;
  return kurz;
}
