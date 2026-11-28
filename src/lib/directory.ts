/**
 * Sezioni "elenco" leggere (matrimoni, by night): schede compilate dalla redazione
 * con informazioni pubbliche, che i gestori possono completare aderendo.
 */
import wedding from '../data/wedding.json';
import nightlife from '../data/nightlife.json';
import type { Lang } from './i18n';

type L3 = Record<Lang, string>;
export interface DirItem { slug: string; name: string; kind: string; town: string; group: string; site: string; desc: L3 }
export type DirKey = 'wedding' | 'nightlife';
interface Block { key: string; label: L3; match: (i: DirItem) => boolean }
export interface DirConfig {
  items: DirItem[];
  eyebrow: L3;
  title: L3;
  intro: (n: number) => L3;
  kinds: Record<string, L3>;
  blocks: Block[];
  image: string;
  seo: Record<Lang, { t: string; d: string }>;
  itemTitle: (i: DirItem, kind: string) => L3;
  cta: L3;
  owner: L3;
  claimBody: L3;
  verify: L3;
  more: L3;
}

const zone = (g: string): L3 => ({
  piste: { it: 'Sulle piste', fr: 'Sur les pistes', en: 'On the slopes' },
  centro: { it: 'In paese', fr: 'En ville', en: 'In town' },
}[g] ?? { it: g, fr: g, en: g });
export const zoneLabel = (g: string, lang: Lang) => zone(g)[lang];

export const DIR: Record<DirKey, DirConfig> = {
  wedding: {
    items: wedding as DirItem[],
    eyebrow: { it: 'Wedding sul Lago di Garda', fr: 'Mariage sur la Riviera', en: 'Wedding on Lake Garda' },
    title: { it: 'Sposarsi sul Garda, dalle ville sul lago alle cantine in collina.', fr: 'Se marier sur la Riviera des Fleurs, des villas face à la mer aux villages perchés.', en: 'Getting married on Lake Garda, from lakeside villas to hillside wineries.' },
    intro: (n) => ({
      it: `${n} indirizzi tra ville storiche, castelli, hotel sul lago, sedi comunali per il rito civile e wedding planner che lavorano sul Garda in italiano, tedesco e inglese. Per ognuno trovi dove si trova, cosa offre e il collegamento diretto al sito.`,
      fr: `${n} adresses : villas historiques, hôtels face à la mer, lieux pour le mariage civil et wedding planners qui travaillent en français, italien et anglais. Pour chaque adresse, l’emplacement, l’offre et le lien direct vers le site.`,
      en: `${n} addresses across historic villas, castles, lakeside hotels, town hall venues for civil ceremonies and wedding planners who work on Lake Garda in English, Italian and German. For each you'll find where it is, what it offers and a direct link to its website.`,
    }),
    kinds: {
      location: { it: 'Location', fr: 'Lieu de réception', en: 'Venue' },
      civile: { it: 'Rito civile', fr: 'Mariage civil', en: 'Civil ceremony' },
      planner: { it: 'Wedding planner', fr: 'Wedding planner', en: 'Wedding planner' },
    },
    blocks: [
      ...['bresciana', 'veronese', 'trentina', 'entroterra'].map((g) => ({ key: g, label: zone(g), match: (i: DirItem) => i.kind !== 'planner' && i.group === g })),
      { key: 'planner', label: { it: 'Wedding planner', fr: 'Wedding planner', en: 'Wedding planners' }, match: (i: DirItem) => i.kind === 'planner' },
    ],
    image: '/img/og.jpg',
    seo: {
      it: { t: 'Matrimonio sul Lago di Garda: location e wedding planner', d: 'Ville storiche, castelli, hotel sul lago, riti civili e wedding planner per sposarsi sul Lago di Garda, sulla sponda bresciana, veronese e trentina.' },
      fr: { t: 'Se marier sur la Riviera : lieux et wedding planners', d: 'Villas historiques, hôtels face à la mer, lieux de mariage civil et wedding planners pour se marier sur la Riviera des Fleurs.' },
      en: { t: 'Lake Garda weddings: venues and wedding planners', d: 'Historic villas, castles, lakeside hotels, civil ceremony venues and wedding planners for getting married on Lake Garda, on all three shores.' },
    },
    itemTitle: (i, k) => ({
      it: `${i.name}, ${k.toLowerCase()} per matrimoni a ${i.town}`,
      fr: `${i.name}, ${k} pour mariages à ${i.town}`,
      en: `${i.name}, wedding ${k.toLowerCase()} in ${i.town}`,
    }),
    cta: { it: 'Contatta e richiedi disponibilità', fr: 'Contact et disponibilités', en: 'Contact and check availability' },
    owner: { it: 'Siete voi?', fr: 'C’est votre établissement ?', en: 'Is this your business?' },
    claimBody: {
      it: 'Le schede di questa pagina sono compilate dalla redazione con informazioni pubbliche. Completando la scheda aggiungete foto, testi vostri in italiano, tedesco e inglese, capienza, pacchetti e richieste di disponibilità che arrivano direttamente a voi, senza commissioni.',
      fr: 'Les fiches de cette page ont été rédigées par la rédaction à partir d’informations publiques. En complétant votre fiche, vous ajoutez photos, textes en français, italien et anglais, capacité, formules et demandes qui vous arrivent directement, sans commission.',
      en: 'The listings on this page are compiled by our editors from public information. By completing your listing you add photos, your own texts in English, Italian and German, capacity, packages and availability requests that come straight to you, commission-free.',
    },
    verify: { it: 'Disponibilità, capienze e condizioni cambiano di anno in anno: verificale sempre direttamente con la location o la planner.', fr: 'Disponibilités, capacités et conditions changent d’une année à l’autre : vérifiez-les toujours directement auprès du lieu ou du planner.', en: 'Availability, capacity and terms change from year to year: always check directly with the venue or planner.' },
    more: { it: 'Altri indirizzi per sposarsi sul Garda', fr: 'Autres adresses pour se marier sur la Riviera', en: 'More Lake Garda wedding addresses' },
  },
  nightlife: {
    items: nightlife as DirItem[],
    eyebrow: { it: 'Après-ski a Campiglio', fr: 'Après-ski à Campiglio', en: 'Après-ski in Campiglio' },
    title: { it: 'Dopo lo sci a Campiglio, dal Grostè alla piazza.', fr: 'Après le ski à Campiglio, du Grostè à la place.', en: 'After skiing in Campiglio, from the Grostè to the square.' },
    intro: (n) => ({
      it: `${n} indirizzi per il dopo sci: rifugi e chalet sulle piste per l'ultima sosta al sole, bar e cocktail bar in paese per l'aperitivo e i locali per la sera. Orari e serate cambiano spesso: prima di andare controlla sul sito o sui social del locale.`,
      fr: `${n} adresses pour l’après-ski : refuges et chalets sur les pistes, bars et bars à cocktails en ville pour l’apéritif et lieux pour la soirée. Horaires et programme changent souvent : vérifiez avant sur le site ou les réseaux de l’établissement.`,
      en: `${n} places for after skiing: huts and chalets on the slopes for a last stop in the sun, bars and cocktail bars in town for aperitivo, and venues for the night. Hours and line-ups change often: check the venue's website or social media before you go.`,
    }),
    kinds: {
      rifugio: { it: 'Rifugio', fr: 'Refuge', en: 'Mountain hut' },
      chalet: { it: 'Chalet sulle piste', fr: 'Chalet sur les pistes', en: 'On-slope chalet' },
      bar: { it: 'Bar', fr: 'Bar', en: 'Bar' },
      hotel: { it: "Bar d'albergo", fr: 'Bar d’hôtel', en: 'Hotel bar' },
      cocktail: { it: 'Cocktail bar', fr: 'Bar à cocktails', en: 'Cocktail bar' },
      wine: { it: 'Wine bar', fr: 'Bar à vin', en: 'Wine bar' },
      club: { it: 'Club', fr: 'Club', en: 'Club' },
      discoteca: { it: 'Discoteca', fr: 'Discothèque', en: 'Nightclub' },
      live: { it: 'Musica dal vivo', fr: 'Musique live', en: 'Live music' },
    },
    blocks: ['piste', 'centro'].map((g) => ({ key: g, label: zone(g), match: (i: DirItem) => i.group === g })),
    image: '/img/xp-groste.jpg',
    seo: {
      it: { t: 'Après-ski a Campiglio: rifugi, bar e locali', d: "Dove fare après-ski a Madonna di Campiglio: rifugi e bar ai piedi delle piste del Grostè e dello Spinale, bar storici e pub in centro." },
      fr: { t: 'Après-ski à Campiglio : refuges, bars et lieux', d: 'Après-ski à Madonna di Campiglio : refuges et bars sur les pistes du Grostè et du Spinale, bars historiques et pubs du centre.' },
      en: { t: 'Après-ski in Campiglio: huts, bars and nightlife', d: "Where to après-ski in Madonna di Campiglio: huts and bars by the Grostè and Spinale runs, historic bars and pubs in town." },
    },
    itemTitle: (i, k) => ({
      it: `${i.name}, ${k.toLowerCase()} per l'après-ski a ${i.town}`,
      fr: `${i.name}, ${k} pour l’après-ski à ${i.town}`,
      en: `${i.name}, après-ski ${k.toLowerCase()} in ${i.town}`,
    }),
    cta: { it: 'Sito e serate in programma', fr: 'Site et programme', en: "Website and what's on" },
    owner: { it: 'Gestite questo locale?', fr: 'C’est votre établissement ?', en: 'Is this your venue?' },
    claimBody: {
      it: 'Le schede di questa pagina sono compilate dalla redazione con informazioni pubbliche. Completando la scheda aggiungete foto, testi vostri in italiano, tedesco e inglese, orari, serate ed eventi in calendario e prenotazione dei tavoli, senza commissioni.',
      fr: 'Les fiches de cette page ont été rédigées par la rédaction à partir d’informations publiques. En complétant votre fiche, vous ajoutez photos, textes en français, italien et anglais, horaires, soirées au calendrier et réservations de table, sans commission.',
      en: 'The listings on this page are compiled by our editors from public information. By completing your listing you add photos, your own texts in English, Italian and German, opening hours, nights and events in the calendar and table bookings, commission-free.',
    },
    verify: { it: 'Orari, aperture stagionali e serate cambiano spesso: verificali sempre sul sito o sui social del locale.', fr: 'Horaires, ouvertures saisonnières et programme changent souvent : vérifiez toujours sur le site ou les réseaux sociaux de l’établissement.', en: "Opening hours, seasonal openings and line-ups change often: always check the venue's website or social media." },
    more: { it: "Altri indirizzi per l'après-ski", fr: 'Autres adresses après-ski', en: 'More après-ski addresses' },
  },
};

export const kindLabel = (d: DirKey, k: string, lang: Lang) => DIR[d].kinds[k]?.[lang] ?? k;
export const claimMail = (name: string) => `mailto:info@lovesalento.eu?subject=${encodeURIComponent('Scheda Lovesalento: ' + name)}`;
