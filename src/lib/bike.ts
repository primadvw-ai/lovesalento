import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'mare' | 'litoranea';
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
export const CATS: BikeCat[] = ['mare', 'litoranea'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  mare: { label: { it: 'Mare e lagune', fr: 'Mer et lagunes', en: 'Sea and lagoons' }, claim: { it: 'Percorsi facili verso il mare', fr: 'Des itinéraires faciles vers la mer', en: 'Easy routes to the sea' }, intro: { it: 'Da Lecce a San Cataldo, lo Ionio di Gallipoli e i laghi Alimini: strade quasi pianeggianti.', fr: 'De Lecce à San Cataldo, la mer Ionienne de Gallipoli et les lacs Alimini : des routes presque plates.', en: 'Lecce to San Cataldo, Gallipoli’s Ionian coast and the Alimini lakes: almost flat roads.' }, map: '' },
  litoranea: { label: { it: 'Litoranea', fr: 'Route côtière', en: 'Coast road' }, claim: { it: 'La costa alta da Otranto a Leuca', fr: 'La côte haute d’Otrante à Leuca', en: 'The high coast from Otranto to Leuca' }, intro: { it: 'La strada panoramica a picco sul mare, con saliscendi continui: la più bella del Salento in bici.', fr: 'La route panoramique à pic sur la mer, aux montées et descentes continues : la plus belle du Salento à vélo.', en: 'The panoramic road high above the sea, with constant ups and downs: the finest ride in Salento.' }, map: '' },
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
