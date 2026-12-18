import { getCollection } from 'astro:content';

/**
 * Entwürfe zeigen wir lokal (npm run dev) und in Netlify-Vorschauen (CONTEXT=deploy-preview),
 * aber nie auf der Live-Seite (CONTEXT=production).
 */
export const zeigeEntwuerfe = import.meta.env.DEV || (process.env.CONTEXT !== undefined && process.env.CONTEXT !== 'production');

/** Alle veröffentlichten Ratgeber, neueste zuerst. */
export async function veroeffentlichteRatgeber() {
  const alle = await getCollection('ratgeber', ({ data }) => zeigeEntwuerfe || !data.entwurf);
  return alle.sort((a, b) => b.data.stand.getTime() - a.data.stand.getTime());
}

/** Alle sichtbaren Produkte, bewertete zuerst (höchste Punktzahl oben), dann alphabetisch. */
export async function sichtbareProdukte() {
  const alle = await getCollection('produkte', ({ data }) => zeigeEntwuerfe || !data.entwurf);
  return alle.sort((a, b) => {
    const pa = a.data.punkte ?? -1;
    const pb = b.data.punkte ?? -1;
    if (pa !== pb) return pb - pa;
    return a.data.marke.localeCompare(b.data.marke, 'de');
  });
}

/**
 * Sichtbare Leserberichte, neueste zuerst. Live nur mit Zusage der Person und ohne Entwurf.
 * Optional nur die Berichte zu einer Produktseite.
 */
export async function sichtbareErfahrungen(produktSeite?: string) {
  const alle = await getCollection('erfahrungen', ({ data }) => {
    if (produktSeite && data.produktSeite !== produktSeite) return false;
    return zeigeEntwuerfe || (data.zusage && !data.entwurf);
  });
  return alle.sort((a, b) => b.data.eingereicht.getTime() - a.data.eingereicht.getTime());
}

/** Fragen des Formulars zu einzelnen Punkten, auch für die Anzeige der Berichte. */
export const erfahrungsPunkte = [
  { key: 'haltbarkeit', name: 'Haltbarkeit', frage: 'Wie lange hat es gehalten? Was ist kaputtgegangen?' },
  { key: 'reparatur', name: 'Reparatur', frage: 'Konntest du es reparieren oder reparieren lassen? Wie hat der Hersteller reagiert?' },
  { key: 'rueckgabe', name: 'Rückgabe, Garantie, Reklamation', frage: 'Wie lief eine Rückgabe oder Reklamation beim Hersteller oder Verkäufer?' },
  { key: 'entsorgung', name: 'Entsorgung und Rücknahme', frage: 'Wohin damit am Ende? Nimmt der Hersteller es zurück?' },
  { key: 'verpackung', name: 'Verpackung und Versand', frage: 'Wie kam es verpackt an? Viel Plastik?' },
] as const;

export function datum(d: Date): string {
  return d.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
}

/** Geschätzte Lesezeit in Minuten (rund 200 Wörter pro Minute, HTML-Bausteine nicht mitgezählt). */
export function lesezeit(text: string | undefined): number {
  const ohneHtml = (text ?? '').replace(/<[^>]+>/g, ' ');
  const woerter = ohneHtml.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(woerter / 200));
}

/** Alle sichtbaren Funde aus dem Alltag, neueste zuerst. */
export async function sichtbareFunde() {
  const alle = await getCollection('funde', ({ data }) => zeigeEntwuerfe || !data.entwurf);
  return alle.sort((a, b) => b.data.stand.getTime() - a.data.stand.getTime());
}

export const einstufungen = {
  greenwashing: { name: 'Greenwashing', status: 'fehlt', kurz: 'Die Versprechen halten nicht.' },
  gemischt: { name: 'Teils echt, teils Werbung', status: 'teilweise', kurz: 'Einiges ist belegt, anderes nur Werbung.' },
  nachhaltig: { name: 'Wirklich nachhaltig', status: 'gut', kurz: 'Die Versprechen sind belegt.' },
} as const;

export const aussagenWort = {
  siegel: { gut: 'Aussagekräftiges Siegel', teilweise: 'Echtes Siegel, schwacher Anspruch', fehlt: 'Siegel ohne Aussagekraft' },
  werbeaussage: { gut: 'Belegt', teilweise: 'Nur teilweise belegt', fehlt: 'Nicht belegt oder irreführend' },
} as const;
