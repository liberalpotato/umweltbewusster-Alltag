import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { alltagSlugs, kriterienFuer } from './data/alltag';

const quelle = z.object({
  titel: z.string(),
  url: z.string().url(),
  hinweis: z.string().optional(),
});

const ratgeber = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ratgeber' }),
  schema: z.object({
    titel: z.string(),
    beschreibung: z.string().max(160),
    /** Slug eines Bereichs aus src/data/alltag.ts, z. B. 'kleidung'. */
    bereich: z.enum(alltagSlugs),
    fazit: z.string(),
    stand: z.coerce.date(),
    entwurf: z.boolean().default(false),
    /** Titelbild aus public/bilder/, z. B. '/bilder/mein-beitrag.svg'. Nur mit geklärter Lizenz. */
    titelbild: z.string().optional(),
    titelbildAlt: z.string().optional(),
    quellen: z.array(quelle).min(1),
  }),
});

const lexikon = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lexikon' }),
  schema: z.object({
    begriff: z.string(),
    beschreibung: z.string().max(160),
    stand: z.coerce.date(),
    titelbild: z.string().optional(),
    titelbildAlt: z.string().optional(),
    quellen: z.array(quelle).min(1),
  }),
});

const kriterium = z.object({
  /** gut = erfüllt, teilweise = teilweise erfüllt, fehlt = nicht erfüllt, offen = keine Angaben gefunden oder Florian entscheidet */
  status: z.enum(['gut', 'teilweise', 'fehlt', 'offen']),
  text: z.string(),
});

const produkte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produkte' }),
  schema: z.object({
    name: z.string(),
    marke: z.string(),
    bereich: z.string(),
    unterkategorie: z.string(),
    /** Weitere Unterkategorien im selben Bereich, in denen das Produkt auch erscheint (z. B. Lyovita bei Nacken- und Kopfkissen). */
    auchIn: z.array(z.string()).default([]),
    beschreibung: z.string().max(160),
    kurz: z.string(),
    material: z.string(),
    preis: z.string(),
    /** Optional: fehlt z. B. bei älteren Modellen, die Florian bewusst zum Vergleich zeigt (Florian, 2026-11-29). */
    shop: z.object({ name: z.string(), url: z.string().url() }).optional(),
    /** Punktzahl 0–10, vergibt ausschließlich Florian. Leer = „Bewertung folgt“. */
    punkte: z.number().min(0).max(10).optional(),
    /** Kurzer Tipp von Florian, erscheint auf der Produktseite unter dem Shop-Knopf. */
    tipp: z.string().optional(),
    /** Eigenes, freigestelltes Foto von Florian in public/produkte/ (keine Herstellerfotos ohne Erlaubnis). */
    foto: z.string().optional(),
    fotoAlt: z.string().optional(),
    /**
     * Status je Kriterium. Welche Kriterien Pflicht sind, hängt vom Bereich ab
     * (kriterienKleidung bzw. kriterienLicht in src/data/alltag.ts), geprüft unten.
     */
    kriterien: z.record(z.string(), kriterium),
    /** Leder-Check mit Florians fünf Bedingungen (nur bei Produkten mit Leder, siehe lederKriterien). */
    leder: z
      .object({
        chromfrei: kriterium,
        beschichtung: kriterium,
        abbautest: kriterium,
        ruecknahme: kriterium,
        /** Nur bei Schuhen. Bei Taschen fällt die Bedingung weg (Florian, 2026-11-29). */
        sohle: kriterium.optional(),
      })
      .optional(),
    /** Eigene Fotos von Florian, freigestellt, in public/produkte/ (keine Herstellerfotos). */
    bilder: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    pluspunkte: z.array(z.string()),
    minuspunkte: z.array(z.string()),
    stand: z.coerce.date(),
    /** Entwürfe erscheinen nur lokal und in Netlify-Vorschauen, nicht auf der Live-Seite. */
    entwurf: z.boolean().default(true),
    quellen: z.array(quelle).min(1),
  }).superRefine((d, ctx) => {
    const pflicht = kriterienFuer(d.bereich, d.unterkategorie).map((k) => k.key);
    for (const key of pflicht) {
      if (!d.kriterien[key]) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['kriterien', key], message: `Kriterium „${key}“ fehlt` });
    }
    const erlaubt = new Set([...pflicht, ...(d.bereich === 'kleidung' || d.bereich === 'freizeit-reisen' ? ['reparatur'] : [])]);
    for (const key of Object.keys(d.kriterien)) {
      if (!erlaubt.has(key)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['kriterien', key], message: `Kriterium „${key}“ gibt es im Bereich ${d.bereich} nicht` });
    }
  }),
});

/**
 * Erfahrungsberichte von Leserinnen und Lesern (Florian, 2026-11-29).
 * Kommen über das Formular /erfahrung-teilen/ (Netlify Forms). Florian prüft jede Einsendung,
 * Claude kürzt/korrigiert und stellt Fotos frei. Live erscheint ein Bericht erst,
 * wenn die Person zugestimmt hat (`zusage: true`) und `entwurf: false` gesetzt ist.
 */
const erfahrungen = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/erfahrungen' }),
  schema: z.object({
    /** Produkt oder Dienstleistung, z. B. „Winterjacke Rasmus“ */
    produkt: z.string(),
    marke: z.string(),
    /** Shop oder Verkäufer, falls es um Rückgabe oder Reklamation geht */
    verkaeufer: z.string().optional(),
    /** Bereich aus src/data/alltag.ts; fehlt = „Weitere Produkte“ */
    bereich: z.enum(alltagSlugs).optional(),
    /** Id einer Produktseite (Dateiname ohne .md), dann erscheint der Bericht auch dort */
    produktSeite: z.string().optional(),
    /** Vorname oder Spitzname, freiwillig. Fehlt = „Ein Leser / eine Leserin“ */
    name: z.string().optional(),
    /** Datum der Einsendung */
    eingereicht: z.coerce.date(),
    /** Wie lange genutzt, z. B. „seit 2 Jahren“ */
    nutzung: z.string().optional(),
    /** Die Person wartet noch auf eine Antwort des Herstellers oder Verkäufers */
    wartetAufAntwort: z.boolean().default(false),
    /** Kurze Antworten zu einzelnen Punkten (alle freiwillig) */
    punkte: z
      .object({
        haltbarkeit: z.string().optional(),
        reparatur: z.string().optional(),
        rueckgabe: z.string().optional(),
        entsorgung: z.string().optional(),
        verpackung: z.string().optional(),
      })
      .default({}),
    /** Freigestellte Fotos in public/erfahrungen/ */
    bilder: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    /** Die Person hat der Veröffentlichung in dieser Form zugestimmt (nach Florians Rückfrage). */
    zusage: z.boolean().default(false),
    entwurf: z.boolean().default(true),
  }),
});


/**
 * Funde aus dem Alltag (Florian, 2026-12-18): Florian fotografiert Gegenstände mit Nachhaltigkeits-Versprechen
 * (z. B. Kosmetik im Bad). Jeder Fund zeigt, welche Aussagen und Siegel auf dem Produkt stehen und was dahinter steckt.
 * Einstufung: Greenwashing, gemischt oder wirklich nachhaltig. Die Einstufung bestätigt Florian, vorher bleibt `entwurf: true`.
 */
const fund = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/funde' }),
  schema: z.object({
    name: z.string(),
    marke: z.string(),
    /** Bereich aus src/data/alltag.ts */
    bereich: z.enum(alltagSlugs),
    /** Freie Kategorie, z. B. „Gesichtscreme“. Gleiche Schreibweise für gleiche Dinge, damit Funde gruppiert werden. */
    kategorie: z.string(),
    beschreibung: z.string().max(160),
    /** Fazit in ein bis zwei Sätzen: Was ist dran an den Versprechen? */
    kurz: z.string(),
    /** greenwashing = Versprechen halten nicht, gemischt = teils belegt, nachhaltig = belegt und überzeugend */
    einstufung: z.enum(['greenwashing', 'gemischt', 'nachhaltig']),
    /** Aussagen und Siegel auf dem Produkt, jeweils geprüft. Mindestens eine. */
    aussagen: z
      .array(
        z.object({
          /** Wortlaut auf der Verpackung, z. B. „klimaneutral“ oder „Vegan“ */
          aussage: z.string(),
          art: z.enum(['siegel', 'werbeaussage']),
          /** gut = belegt und aussagekräftig, teilweise = echt, aber schwacher Anspruch oder nur Teilaspekt, fehlt = nicht belegt oder irreführend */
          status: z.enum(['gut', 'teilweise', 'fehlt']),
          /** Wer vergibt das Siegel, was prüft es wirklich? Bei Werbeaussagen: Was steckt dahinter? */
          text: z.string(),
        }),
      )
      .min(1),
    preis: z.string().optional(),
    /** Florians eigene Fotos (freigestellt oder Etikett lesbar) in public/funde/ */
    bilder: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    /** Florians Satz dazu in der Ich-Form, optional */
    florian: z.string().optional(),
    pluspunkte: z.array(z.string()).default([]),
    minuspunkte: z.array(z.string()).default([]),
    stand: z.coerce.date(),
    entwurf: z.boolean().default(true),
    quellen: z.array(quelle).min(1),
  }),
});

export const collections = { ratgeber, lexikon, produkte, erfahrungen, funde: fund };
