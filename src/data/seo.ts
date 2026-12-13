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
