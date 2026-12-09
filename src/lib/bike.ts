import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'mare' | 'litoranea' | 'ionio' | 'entroterra';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['mare', 'litoranea', 'ionio', 'entroterra'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  mare: { label: { it: 'Mare e lagune', fr: 'Mer et lagunes', en: 'Sea and lagoons' }, claim: { it: 'Percorsi facili verso il mare', fr: 'Des itinéraires faciles vers la mer', en: 'Easy routes to the sea' }, intro: { it: 'Da Lecce a San Cataldo, lo Ionio di Gallipoli e i laghi Alimini: strade quasi pianeggianti.', fr: 'De Lecce à San Cataldo, la mer Ionienne de Gallipoli et les lacs Alimini : des routes presque plates.', en: 'Lecce to San Cataldo, Gallipoli’s Ionian coast and the Alimini lakes: almost flat roads.' }, map: '' },
  litoranea: { label: { it: 'Litoranea', fr: 'Route côtière', en: 'Coast road' }, claim: { it: 'La costa alta da Otranto a Leuca', fr: 'La côte haute d’Otrante à Leuca', en: 'The high coast from Otranto to Leuca' }, intro: { it: 'La strada panoramica a picco sul mare, con saliscendi continui: la più bella del Salento in bici.', fr: 'La route panoramique à pic sur la mer, aux montées et descentes continues : la plus belle du Salento à vélo.', en: 'The panoramic road high above the sea, with constant ups and downs: the finest ride in Salento.' }, map: '' },
  ionio: { label: {"it": "Costa ionica", "fr": "Côte ionienne", "en": "Ionian coast"}, claim: {"it": "Lo Ionio dei parchi e delle torri", "fr": "La mer Ionienne des parcs et des tours", "en": "The Ionian sea of parks and towers"}, intro: {"it": "Porto Selvaggio, le dune di Porto Cesareo e il litorale da Leuca a Torre San Giovanni: strade quasi piane, tra riserve naturali e torri costiere.", "fr": "Porto Selvaggio, les dunes de Porto Cesareo et le littoral de Leuca à Torre San Giovanni : des routes presque plates, entre réserves naturelles et tours côtières.", "en": "Porto Selvaggio, the dunes of Porto Cesareo and the coast from Leuca to Torre San Giovanni: almost flat roads between nature reserves and coastal towers."}, map: '' },
  entroterra: { label: {"it": "Entroterra", "fr": "Arrière-pays", "en": "Inland"}, claim: {"it": "Ulivi, muretti a secco e borghi griki", "fr": "Oliviers, murets en pierre sèche et villages grecs", "en": "Olive groves, dry-stone walls and Griko villages"}, intro: {"it": "Le strade di campagna intorno a Otranto e nella Grecìa Salentina: poco traffico, dolmen, menhir e paesi dove si parla ancora il griko.", "fr": "Les routes de campagne autour d’Otrante et dans la Grecìa Salentina : peu de circulation, dolmens, menhirs et villages où l’on parle encore le griko.", "en": "Country roads around Otranto and in the Grecìa Salentina: little traffic, dolmens, menhirs and villages where Griko is still spoken."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', fr: 'Facile', en: 'Easy' },
  mid: { it: 'Intermedio', fr: 'Intermédiaire', en: 'Intermediate' },
  hard: { it: 'Difficile', fr: 'Difficile', en: 'Hard' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  cataldo: { it: 'Strada provinciale aperta al traffico, intenso d’estate: luci accese e attenzione. Sola andata.', fr: 'Route départementale ouverte à la circulation, dense en été : éclairage allumé et prudence. Aller simple.', en: 'A provincial road open to traffic, heavy in summer: lights on and take care. One way.' },
  ionio: { it: 'Adatto a qualsiasi bicicletta. Sola andata; si torna sulla stessa strada.', fr: 'Adapté à tous les vélos. Aller simple ; retour par la même route.', en: 'Suitable for any bike. One way; back the same way.' },
  alimini: { it: 'Sola andata, su strade costiere con traffico estivo.', fr: 'Aller simple, sur des routes côtières fréquentées en été.', en: 'One way, on coastal roads that are busy in summer.' },
  litoranea: { it: 'Strada panoramica senza corsia ciclabile, con saliscendi e traffico estivo: per ciclisti allenati. Sola andata.', fr: 'Route panoramique sans piste cyclable, avec montées, descentes et circulation estivale : pour cyclistes entraînés. Aller simple.', en: 'A panoramic road without a cycle lane, with ups and downs and summer traffic: for fit riders. One way.' },
  leuca: { it: 'Strada panoramica senza corsia ciclabile, per ciclisti allenati. Sola andata. D’estate parti presto per evitare il caldo.', fr: 'Route panoramique sans piste cyclable, pour cyclistes entraînés. Aller simple. En été, partez tôt pour éviter la chaleur.', en: 'A panoramic road without a cycle lane, for fit riders. One way. In summer set off early to avoid the heat.' },
  selvaggio: {"it": "Anello con qualche breve salita verso Santa Caterina. D’estate il lungomare è trafficato: meglio la mattina presto.", "fr": "Boucle avec quelques courtes montées vers Santa Caterina. En été, le bord de mer est fréquenté : mieux vaut partir tôt.", "en": "A loop with a few short climbs towards Santa Caterina. In summer the seafront is busy: best early in the morning."},
  cesareo: {"it": "Tutto in piano, adatto a tutti. Sola andata; si torna sulla stessa strada.", "fr": "Entièrement plat, pour tous. Aller simple ; retour par la même route.", "en": "Entirely flat, for everyone. One way; back the same way."},
  sangiovanni: {"it": "Quasi tutto in piano sulla litoranea, con traffico estivo. Sola andata.", "fr": "Presque entièrement plat sur la route côtière, circulation estivale. Aller simple.", "en": "Almost all flat on the coast road, with summer traffic. One way."},
  palascia: {"it": "Strade di campagna e un tratto di provinciale; la strada del faro è stretta e senza uscita. Anello per ciclisti abituati a qualche saliscendi.", "fr": "Routes de campagne et un tronçon de départementale ; la route du phare est étroite et sans issue. Boucle pour cyclistes habitués à quelques montées et descentes.", "en": "Country lanes and a stretch of provincial road; the lighthouse road is narrow and a dead end. A loop for riders used to some ups and downs."},
  grecia: {"it": "Strade secondarie quasi piane e poco trafficate. Anello adatto a tutti.", "fr": "Routes secondaires presque plates et peu fréquentées. Boucle pour tous.", "en": "Quiet, almost flat minor roads. A loop for everyone."},
  capo: {"it": "Anello con salite brevi ma ripide e traffico estivo sulla litoranea. Per ciclisti allenati.", "fr": "Boucle aux montées courtes mais raides, circulation estivale sur la route côtière. Pour cyclistes entraînés.", "en": "A loop with short but steep climbs and summer traffic on the coast road. For fit riders."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
