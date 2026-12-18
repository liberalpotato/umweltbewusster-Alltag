import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { alltagsBereiche } from '../data/alltag';
import { sichtbareProdukte, veroeffentlichteRatgeber, sichtbareFunde, einstufungen } from '../data/inhalte';
import { url } from '../data/seo';

/**
 * /llms.txt: Übersicht der Seite für KI-Suchdienste (Vorschlag llmstxt.org).
 * Wird beim Build aus den Inhalten erzeugt, also immer aktuell.
 */
export const GET: APIRoute = async () => {
  const produkte = await sichtbareProdukte();
  const ratgeber = await veroeffentlichteRatgeber();
  const funde = await sichtbareFunde();
  const lexikon = (await getCollection('lexikon')).sort((a, b) => a.data.begriff.localeCompare(b.data.begriff, 'de'));
  const z: string[] = [
    '# Umweltbewusster Alltag',
    '',
    '> Unabhängiger, nicht-kommerzieller Ratgeber auf Deutsch: Welche Alltagsgegenstände sind wirklich nachhaltig? Produkte werden nach festen Kriterien geprüft (Kreislauf nach Cradle to Cradle, Rücknahme, Klima und externe Kosten, Greenwashing) und mit 0 bis 10 Punkten bewertet. Ohne Werbung, ohne Affiliate-Links, mit Quellen.',
    '',
    'Jede Produktseite nennt Material, Preis, Stand der Recherche, den Status jedes Kriteriums mit Begründung und die Quellen. Einschätzungen ohne Zahl sind als Einschätzung gekennzeichnet.',
    '',
  ];
  for (const b of alltagsBereiche.filter((b) => b.aktiv)) {
    for (const u of b.unterkategorien) {
      const liste = produkte.filter((p) => p.data.bereich === b.slug && (p.data.unterkategorie === u.slug || p.data.auchIn.includes(u.slug)));
      if (!liste.length) continue;
      z.push(`## ${b.name}: ${u.name}`, '', `- [Nachhaltige ${u.name} im Vergleich](${url(`/alltag/${b.slug}/${u.slug}/`)})`);
      for (const p of liste) {
        const punkte = p.data.punkte !== undefined ? ` (${p.data.punkte}/10 Punkte)` : '';
        z.push(`- [${p.data.marke} ${p.data.name}${punkte}](${url(`/produkte/${p.id}/`)}): ${p.data.beschreibung}`);
      }
      z.push('');
    }
  }
  if (funde.length) {
    z.push('## Funde aus dem Alltag (Greenwashing-Check)', '', `- [Alle Funde](${url('/funde/')})`);
    for (const f of funde) z.push(`- [${f.data.marke} ${f.data.name} (${einstufungen[f.data.einstufung].name})](${url(`/funde/${f.id}/`)}): ${f.data.beschreibung}`);
    z.push('');
  }
  if (ratgeber.length) {
    z.push('## Ratgeber', '');
    for (const r of ratgeber) z.push(`- [${r.data.titel}](${url(`/ratgeber/${r.id}/`)}): ${r.data.fazit}`);
    z.push('');
  }
  if (lexikon.length) {
    z.push('## Lexikon', '');
    for (const l of lexikon) z.push(`- [${l.data.begriff}](${url(`/lexikon/${l.id}/`)}): ${l.data.beschreibung}`);
    z.push('');
  }
  z.push('## Über', '', `- [Über das Projekt](${url('/ueber/')}): Wie und nach welchen Regeln geprüft wird.`, '');
  return new Response(z.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
