import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { alltagsBereiche } from '../data/alltag';
import { sichtbareProdukte, veroeffentlichteRatgeber } from '../data/inhalte';

/**
 * Suchindex für die Suche auf der Startseite (src/components/Suche.astro).
 * Entsteht beim Build aus denselben Quellen wie die Seiten, Entwürfe fehlen also live automatisch.
 * Felder: t = Art, n = Titel, s = Zeile darunter, u = Adresse, p = Punkte (nur Produkte), k = weitere Suchwörter.
 */
export const GET: APIRoute = async () => {
  const produkte = await sichtbareProdukte();
  const ratgeber = await veroeffentlichteRatgeber();
  const lexikon = await getCollection('lexikon');
  const index: { t: string; n: string; s: string; u: string; p?: number | null; k: string }[] = [];

  for (const b of alltagsBereiche.filter((b) => b.aktiv)) {
    index.push({ t: 'bereich', n: b.name, s: 'Bereich', u: `/alltag/${b.slug}/`, k: b.beschreibung });
    for (const u of b.unterkategorien) {
      const anzahl = produkte.filter((p) => p.data.bereich === b.slug && (p.data.unterkategorie === u.slug || p.data.auchIn.includes(u.slug))).length;
      if (!anzahl) continue;
      index.push({ t: 'kategorie', n: u.name, s: `${b.name} · ${anzahl} ${anzahl === 1 ? 'Produkt' : 'Produkte'}`, u: `/alltag/${b.slug}/${u.slug}/`, k: '' });
    }
  }
  for (const p of produkte) {
    const b = alltagsBereiche.find((x) => x.slug === p.data.bereich);
    const u = b?.unterkategorien.find((x) => x.slug === p.data.unterkategorie);
    index.push({
      t: 'produkt',
      n: `${p.data.marke} ${p.data.name}`,
      s: u ? u.name : (b?.name ?? ''),
      u: `/produkte/${p.id}/`,
      p: p.data.punkte ?? null,
      k: [b?.name, p.data.material].filter(Boolean).join(' '),
    });
  }
  for (const r of ratgeber) index.push({ t: 'ratgeber', n: r.data.titel, s: 'Ratgeber', u: `/ratgeber/${r.id}/`, k: r.data.beschreibung });
  for (const l of lexikon) index.push({ t: 'lexikon', n: l.data.begriff, s: 'Lexikon', u: `/lexikon/${l.id}/`, k: l.data.beschreibung });

  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
