export const LANGS = ['it', 'fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'it';

/** Nomi delle sezioni nell'URL, per lingua */
export const ROUTES = {
  it: { esperienze: 'esperienze', notizie: 'notizie', eventi: 'eventi', mercati: 'mercati', localita: 'localita', bike: 'in-bici', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'diventa-partner', chi: 'chi-siamo', privacy: 'privacy', crediti: 'crediti' },
  fr: { esperienze: 'experiences', notizie: 'actualites', eventi: 'evenements', mercati: 'marches', localita: 'lieux', bike: 'a-velo', golf: 'golf', wedding: 'mariage', nightlife: 'by-night', partner: 'devenir-partenaire', chi: 'a-propos', privacy: 'confidentialite', crediti: 'credits' },
  en: { esperienze: 'experiences', notizie: 'news', eventi: 'events', mercati: 'markets', localita: 'places', bike: 'by-bike', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'become-a-partner', chi: 'about', privacy: 'privacy', crediti: 'credits' },
} as const;
export type Section = keyof (typeof ROUTES)['it'];

export function url(lang: Lang, section?: Section, slug?: string, hash?: string) {
  const parts: string[] = [];
  if (lang !== DEFAULT_LANG) parts.push(lang);
  if (section) parts.push(ROUTES[lang][section]);
  if (slug) parts.push(slug);
  return '/' + parts.join('/') + (parts.length ? '/' : '') + (hash ? '#' + hash : '');
}

export const SPONDE = {
  lecce: { it: 'Lecce e dintorni', fr: 'Lecce et ses environs', en: 'Lecce and around' },
  adriatico: { it: 'Otranto e la costa adriatica', fr: 'Otrante et la côte adriatique', en: 'Otranto and the Adriatic coast' },
  ionio: { it: 'Gallipoli e la costa ionica', fr: 'Gallipoli et la côte ionienne', en: 'Gallipoli and the Ionian coast' },
  capo: { it: 'Capo di Leuca', fr: 'Cap de Leuca', en: 'Cape of Leuca' },
} as const;
export type Sponda = keyof typeof SPONDE;

export const XP_CATS = {
  spiagge: { it: 'Spiagge e mare', fr: 'Plages et mer', en: 'Beaches and sea' },
  barca: { it: 'In barca', fr: 'En bateau', en: 'By boat' },
  famiglie: { it: 'Con i bambini', fr: 'En famille', en: 'With children' },
  cultura: { it: 'Cultura e storia', fr: 'Culture et histoire', en: 'Culture and history' },
  sport: { it: 'Sport e golf', fr: 'Sport et golf', en: 'Sport and golf' },
  gusto: { it: 'Gusto', fr: 'Gastronomie', en: 'Food and wine' },
  benessere: { it: 'Benessere', fr: 'Bien-être', en: 'Wellbeing' },
  romantiche: { it: 'Romantiche', fr: 'Romantique', en: 'Romantic' },
  soggiorni: { it: 'Soggiorni', fr: 'Hébergements', en: 'Stays' },
} as const;
export type XpCat = keyof typeof XP_CATS;

export const EV_CATS = {
  sagra: { it: 'Sagre e gusto', fr: 'Fêtes et gastronomie', en: 'Food festivals' },
  mercato: { it: 'Mercati e fiere', fr: 'Marchés et foires', en: 'Markets and fairs' },
  cultura: { it: 'Cultura e musica', fr: 'Culture et musique', en: 'Culture and music' },
  sport: { it: 'Sport', fr: 'Sport', en: 'Sport' },
  famiglie: { it: 'Famiglie', fr: 'Familles', en: 'Families' },
  altro: { it: 'Altri eventi', fr: 'Autres événements', en: 'Other events' },
} as const;

export const WEEKDAYS = {
  it: ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'],
  fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

export const LOCALE: Record<Lang, string> = { it: 'it-IT', fr: 'fr-FR', en: 'en-GB' };

const it = {
  claim: 'Il portale indipendente del Salento',
  nav: { esperienze: 'Esperienze', notizie: 'Notizie', eventi: 'Eventi', mercati: 'Mercati', localita: 'Località', bike: 'In bici', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Diventa partner' },
  book: "Prenota un'esperienza",
  search: 'Cerca',
  openMenu: 'Apri il menu',
  closeMenu: 'Chiudi il menu',
  home: 'Lovesalento, home',
  hero: {
    eyebrow: 'Lecce, Otranto, Gallipoli e Leuca',
    a: 'Salento,',
    pre: 'da',
    words: ['amare.', 'vivere.', 'nuotare.', 'scoprire.'],
    sub: 'Eventi, esperienze e notizie di ogni giorno dal tacco d’Italia: due mari, il barocco di Lecce e le torri lungo la costa.',
    cta1: 'Scopri le esperienze',
    cta2: 'Eventi della settimana',
    images: 'Immagini',
  },
  form: { what: 'Cosa', whatPh: 'Esperienze, luoghi, eventi', where: 'Dove', wherePh: 'Tutto il Salento', when: 'Quando', whenPh: 'Scegli la data', who: 'Chi', whoVal: '2 persone' },
  oggi: {
    title: 'Oggi nel Salento', updated: 'Aggiornato alle', meteo: 'Meteo', wind: 'Vento', knots: 'km/h',
    ferries: 'Battelli', ferriesOk: 'Nessun avviso', ferriesOne: '1 avviso attivo', ferriesWarn: 'avvisi attivi', level: 'Livello del mare', levelAt: 'rilevato il',
  },
  xp: {
    eyebrow: 'Cose da fare', title: 'Scegli come vivere il Salento.', all: 'Tutte', from: 'da', recommended: 'Consigliato',
    allLink: 'Tutte le esperienze', prev: 'Esperienze precedenti', next: 'Esperienze successive', filter: 'Filtra per tipo',
    duration: 'Durata', where: 'Dove', partner: 'Fonte ufficiale', bookNow: 'Vai al sito ufficiale', request: 'Richiedi disponibilità',
    requestText: 'Scrivici la data e il numero di persone: ti rispondiamo con la conferma del partner.',
    name: 'Nome', email: 'Email', date: 'Data preferita', people: 'Persone', message: 'Messaggio', send: 'Invia la richiesta',
    sent: 'Richiesta inviata. Ti rispondiamo entro 24 ore.', example: 'Esempio', soon: 'Prossimamente', soonText: 'Le proposte sono in aggiornamento. Saranno prenotabili da qui appena disponibili.', visitSite: 'Visita il sito', noResults: 'Nessuna esperienza per questa ricerca.',
    others: 'Altre esperienze', listIntro: 'Cose da fare nel Salento, scelte dalla redazione, con il collegamento diretto per orari e prenotazioni.',
    sponsoredNote: 'Contenuto in evidenza di un partner',
  },
  news: {
    eyebrow: 'Notizie', title: 'Dal Salento.', all: 'Tutte le notizie', others: 'Dalle altre testate', live: 'Aggiornato automaticamente',
    read: 'min di lettura', guides: 'Guide e racconti', listIntro: 'Le guide della redazione e le notizie delle testate locali, in un solo posto.',
    feedNote: 'Titoli e link dalle testate locali. Gli articoli si aprono sul sito della fonte.', back: 'Tutte le notizie', related: 'Da leggere anche',
    empty: 'Nessuna notizia al momento.', latest: 'Ultime notizie', source: 'Fonte',
  },
  events: {
    eyebrow: 'Eventi', title: 'Cosa succede nel Salento.', all: 'Tutti gli eventi', week: 'Questa settimana', markets: 'Mercati settimanali',
    marketsIntro: 'I mercati della zona giorno per giorno. Orario indicativo 8-13, salvo diversa indicazione.', today: 'Oggi', source: 'Fonte',
    allSponde: 'Tutte le zone', allCats: 'Tutti i tipi', empty: 'Nessun evento in programma con questi filtri.', listIntro: 'Concerti, feste, sagre e appuntamenti nel Salento, aggiornati ogni giorno.',
    info: 'Dettagli e orari', verify: 'Date e programmi possono cambiare: verifica sempre sulla fonte prima di partire.', upcoming: 'In programma',
    weekly: 'ogni settimana', farmers: 'Mercato agricolo', evening: 'serale', nth: 'Solo alcune settimane del mese',
  },
  places: { eyebrow: 'Il Salento', title: 'Il Salento, luogo per luogo.', all: 'Tutte le località', explore: 'Esplora', listIntro: 'Lecce, Otranto, Gallipoli, Castro e Santa Maria di Leuca: i luoghi del Salento tra Adriatico e Ionio.', xpHere: 'Esperienze in zona', evHere: 'Eventi in zona', marketsHere: 'Mercato settimanale' },
  partners: { label: 'Consigliato da Lovesalento', sub: 'Partner selezionati', slot: 'Il tuo spazio qui' },
  newsletter: {
    eyebrow: 'La newsletter del venerdì', title: 'Il Salento nel weekend, ogni venerdì.', text: 'Eventi, mare e notizie scelte dalla redazione, nella tua lingua.',
    email: 'Email', ph: 'nome@esempio.it', lang: 'Lingua della newsletter', submit: 'Iscriviti', privacy: "Iscrivendoti accetti l'informativa privacy. Puoi cancellarti in ogni momento.",
    invalid: 'Inserisci un indirizzo email valido, ad esempio nome@esempio.it.',
  },
  footer: {
    about: 'Il portale indipendente di del Salento: esperienze, eventi, notizie e luoghi tra il mare e i borghi.',
    colLake: 'Salento', colInfo: 'Lovesalento', about2: 'Chi siamo', advertise: 'Pubblicità', contact: 'Contatti', privacy: 'Privacy e cookie', credits: 'Crediti fotografici',
    sponsored: 'I contenuti sponsorizzati sono sempre segnalati',
  },
  partnerPage: {
    eyebrow: 'Per le attività del Salento', title: 'Fatti scegliere da chi ama il Salento.',
    intro: 'Lovesalento porta ogni giorno sul portale turisti italiani e francesi e residenti che cercano cosa fare nel Salento. Le attività partner compaiono dove contano, sempre segnalate e senza banner.',
    offers: [
      { t: 'Scheda esperienza', d: 'La tua attività sul portale, in italiano, francese e inglese, con le richieste che arrivano direttamente a te, senza commissioni.' },
      { t: 'Consigliato da Lovesalento', d: 'Il bollino con il cuore sulle tue schede e la presenza nella striscia dei partner.' },
      { t: 'Sponsor di sezione', d: 'Un solo sponsor per sezione e per zona: per esempio "I ristoranti del mese" a Otranto.' },
      { t: 'Newsletter del venerdì', d: 'Uno spazio dedicato nella newsletter, in italiano, francese o inglese.' },
    ],
    radart: {
      eyebrow: 'Strumenti per gli operatori', title: 'Radart: i dati del tuo mercato, letti con chiarezza.',
      intro: 'Radart è la piattaforma di analisi per hotel, ristoranti e operatori del turismo. Mette su una mappa le strutture della tua zona e ti aiuta a capire come ti posizioni rispetto ai concorrenti, prima di decidere prezzi, investimenti e comunicazione.',
      points: [
        { t: 'Analisi della zona', d: 'Scegli un comune o un’area sulla mappa e vedi quali strutture ci sono e come sono distribuite.' },
        { t: 'Confronto con i concorrenti', d: 'Metti la tua struttura accanto a quelle simili e leggi le differenze in una sola schermata.' },
        { t: 'Stagionalità', d: 'L’andamento nel corso dell’anno, per capire quando conviene spingere e quando preparare la stagione.' },
        { t: 'Report pronti', d: 'Ogni analisi si esporta in PDF o CSV, da portare in riunione o al consulente.' },
      ],
      note: 'Radart è un progetto dello stesso gruppo di lavoro di Lovesalento. È un servizio separato dal portale.',
      cta: 'Chiedi una demo',
    },
    formTitle: 'Parliamone', company: 'Attività', phone: 'Telefono', interest: 'Mi interessa', send: 'Invia', sent: 'Grazie, ti ricontattiamo a breve.',
  },
  about: {
    title: 'Chi siamo',
    body: [
      'Lovesalento è un portale indipendente dedicato al Salento: Lecce, Otranto, Gallipoli, Castro, Santa Maria di Leuca e i paesi dell’entroterra. Fa parte del network di Lovegarda, il portale del Lago di Garda.',
      'Raccogliamo ogni giorno eventi, sagre e mercati dai siti ufficiali dei comuni e degli enti turistici, segnaliamo attività della zona e scriviamo guide in italiano, francese e inglese per chi il Salento lo vuole vivere davvero.',
      'Non siamo un ente pubblico né un consorzio turistico: i contenuti sponsorizzati sono sempre segnalati come tali.',
    ],
  },
  privacy: {
    title: 'Privacy e cookie',
    body: [
      'Informativa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR). Ultimo aggiornamento: 1 dicembre 2026.',
      'Titolare del trattamento: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), P.IVA e C.F. 04491740983. Per qualsiasi richiesta sulla privacy puoi scrivere a info@lovesalento.eu.',
      'Dati di navigazione: per far funzionare il sito e proteggerlo da abusi, il server che lo ospita registra in modo automatico dati tecnici come indirizzo IP, data e ora della richiesta e tipo di browser. Base giuridica: legittimo interesse del titolare alla sicurezza del servizio (art. 6.1.f GDPR).',
      'Newsletter: trattiamo l’indirizzo email e la lingua scelta per inviarti la newsletter del venerdì. Base giuridica: il tuo consenso (art. 6.1.a GDPR), che puoi revocare in ogni momento con il link presente in ogni invio o scrivendo a info@lovesalento.eu.',
      'Richieste di disponibilità per le esperienze: trattiamo nome, email, data, numero di persone e messaggio per verificare la disponibilità con l’attività che organizza l’esperienza. Questi dati sono comunicati solo a quell’attività, che li tratta come autonomo titolare. Base giuridica: esecuzione di misure precontrattuali su tua richiesta (art. 6.1.b GDPR).',
      'Contatti per diventare partner: trattiamo i dati dell’attività e della persona di riferimento (nome, email, telefono, messaggio) per rispondere alla richiesta commerciale. Base giuridica: misure precontrattuali (art. 6.1.b GDPR).',
      'Fornitori che trattano i dati per nostro conto: Cloudflare, Inc. (hosting del sito), con sede negli Stati Uniti. Il trasferimento avviene con le garanzie previste dagli articoli 44 e seguenti del GDPR (Data Privacy Framework UE-USA o clausole contrattuali standard). Il riquadro meteo interroga direttamente dal tuo browser il servizio Open-Meteo, che riceve il tuo indirizzo IP per rispondere alla richiesta. Alcuni link verso GetYourGuide e Stay22 sono link di affiliazione: se prenoti, riceviamo una commissione, senza costi per te. La mappa degli alloggi di Stay22 e il calcolo dei percorsi di Google Maps si caricano solo se premi il relativo pulsante; da quel momento il servizio esterno riceve il tuo indirizzo IP e applica la propria informativa.',
      'Conservazione: le richieste di disponibilità e di contatto sono conservate per 24 mesi; i dati della newsletter fino alla revoca del consenso; i dati di navigazione per il tempo strettamente necessario alla sicurezza del servizio.',
      'Cookie: il sito non usa cookie di profilazione, cookie statistici o strumenti di tracciamento di terze parti, e i caratteri tipografici sono serviti dal nostro server. Per questo non ti chiediamo alcun consenso all’apertura del sito.',
      'I tuoi diritti: puoi chiedere in ogni momento l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento (articoli 15-22 GDPR) scrivendo a info@lovesalento.eu. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
    ],
  },
  credits: { title: 'Crediti fotografici', intro: 'Le immagini provengono da Wikimedia Commons e sono usate secondo le rispettive licenze.' },
  common: { readMore: 'Leggi', back: 'Indietro', notFound: 'Pagina non trovata', notFoundText: 'La pagina che cerchi non esiste o è stata spostata.', goHome: 'Torna alla home', skip: 'Vai al contenuto' },
};

type Dict = typeof it;

const fr: Dict = {
  claim: 'Le portail indépendant du Salento',
  nav: { esperienze: 'Expériences', notizie: 'Actualités', eventi: 'Événements', mercati: 'Marchés', localita: 'Lieux', bike: 'À vélo', golf: 'Golf', wedding: 'Mariage', nightlife: 'By night', partner: 'Devenir partenaire' },
  book: 'Réserver une expérience',
  search: 'Rechercher',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  home: 'Lovesalento, accueil',
  hero: {
    eyebrow: 'Lecce, Otrante, Gallipoli et Leuca', a: 'Salento,', pre: 'à', words: ['aimer.', 'vivre.', 'nager.', 'découvrir.'],
    sub: 'Événements, expériences et actualités de chaque jour au talon de l’Italie : deux mers, le baroque de Lecce et les tours le long de la côte.',
    cta1: 'Découvrir les expériences', cta2: 'Événements de la semaine', images: 'Images',
  },
  form: { what: 'Quoi', whatPh: 'Expériences, lieux, événements', where: 'Où', wherePh: 'Tout le Salento', when: 'Quand', whenPh: 'Choisir la date', who: 'Qui', whoVal: '2 personnes' },
  oggi: {
    title: 'Aujourd’hui dans le Salento', updated: 'Mis à jour à', meteo: 'Météo', wind: 'Vent', knots: 'km/h',
    ferries: 'Bateaux', ferriesOk: 'Aucun avis', ferriesOne: '1 avis en cours', ferriesWarn: 'avis en cours', level: 'Niveau de la mer', levelAt: 'relevé le',
  },
  xp: {
    eyebrow: 'Que faire', title: 'Choisissez comment vivre le Salento.', all: 'Toutes', from: 'dès', recommended: 'Recommandé',
    allLink: 'Toutes les expériences', prev: 'Expériences précédentes', next: 'Expériences suivantes', filter: 'Filtrer par type',
    duration: 'Durée', where: 'Où', partner: 'Source officielle', bookNow: 'Aller au site officiel', request: 'Demander la disponibilité',
    requestText: 'Indiquez-nous la date et le nombre de personnes : nous vous répondons avec la confirmation du partenaire.',
    name: 'Nom', email: 'E-mail', date: 'Date souhaitée', people: 'Personnes', message: 'Message', send: 'Envoyer la demande',
    sent: 'Demande envoyée. Nous vous répondons sous 24 heures.', example: 'Exemple', soon: 'Bientôt', soonText: 'Les offres sont en cours de mise à jour. Elles seront réservables ici dès qu’elles seront disponibles.', visitSite: 'Voir le site', noResults: 'Aucune expérience pour cette recherche.',
    others: 'Autres expériences', listIntro: 'Que faire dans le Salento, sélectionné par la rédaction, avec le lien direct pour les horaires et les réservations.',
    sponsoredNote: 'Contenu mis en avant par un partenaire',
  },
  news: {
    eyebrow: 'Actualités', title: 'Du Salento.', all: 'Toutes les actualités', others: 'De la presse locale', live: 'Mis à jour automatiquement',
    read: 'min de lecture', guides: 'Guides et récits', listIntro: 'Les guides de la rédaction et les titres de la presse locale, au même endroit.',
    feedNote: 'Titres et liens de la presse locale (en italien). Les articles s’ouvrent sur le site de la source.', back: 'Toutes les actualités', related: 'À lire aussi',
    empty: 'Aucune actualité pour le moment.', latest: 'Dernières actualités', source: 'Source',
  },
  events: {
    eyebrow: 'Événements', title: 'Ce qui se passe dans le Salento.', all: 'Tous les événements', week: 'Cette semaine', markets: 'Marchés hebdomadaires',
    marketsIntro: 'Les marchés du secteur jour par jour. Horaire indicatif 8 h à 13 h, sauf indication contraire.', today: 'Aujourd’hui', source: 'Source',
    allSponde: 'Toutes les zones', allCats: 'Tous les types', empty: 'Aucun événement avec ces filtres.', listIntro: 'Concerts, fêtes et rendez-vous dans le Salento, mis à jour chaque jour.',
    info: 'Détails et horaires', verify: 'Les dates et programmes peuvent changer : vérifiez toujours auprès de la source avant de partir.', upcoming: 'À venir',
    weekly: 'chaque semaine', farmers: 'Marché de producteurs', evening: 'en soirée', nth: 'Seulement certaines semaines du mois',
  },
  places: { eyebrow: 'Le Salento', title: 'Le Salento, lieu par lieu.', all: 'Tous les lieux', explore: 'Explorer', listIntro: 'Lecce, Otrante, Gallipoli, Castro et Santa Maria di Leuca : les lieux du Salento entre Adriatique et mer Ionienne.', xpHere: 'Expériences à proximité', evHere: 'Événements à proximité', marketsHere: 'Marché hebdomadaire' },
  partners: { label: 'Recommandé par Lovesalento', sub: 'Partenaires sélectionnés', slot: 'Votre espace ici' },
  newsletter: {
    eyebrow: 'La newsletter du vendredi', title: 'Le Salento le week-end, chaque vendredi.', text: 'Événements, mer et actualités choisis par la rédaction, dans votre langue.',
    email: 'E-mail', ph: 'nom@exemple.fr', lang: 'Langue de la newsletter', submit: 'S’inscrire', privacy: 'En vous inscrivant, vous acceptez la politique de confidentialité. Désinscription possible à tout moment.',
    invalid: 'Saisissez une adresse e-mail valide, par exemple nom@exemple.fr.',
  },
  footer: {
    about: 'Le portail indépendant du Salento : expériences, événements, actualités et lieux entre mer et villages.',
    colLake: 'Salento', colInfo: 'Lovesalento', about2: 'À propos', advertise: 'Publicité', contact: 'Contact', privacy: 'Confidentialité et cookies', credits: 'Crédits photo',
    sponsored: 'Les contenus sponsorisés sont toujours signalés',
  },
  partnerPage: {
    eyebrow: 'Pour les professionnels du Salento', title: 'Faites-vous choisir par ceux qui aiment le Salento.',
    intro: 'Chaque jour, Lovesalento amène sur le portail des visiteurs italiens et français et des habitants qui cherchent quoi faire dans le Salento. Les partenaires apparaissent là où cela compte, toujours signalés et sans bannières.',
    offers: [
      { t: 'Fiche expérience', d: 'Votre activité sur le portail, en italien, français et anglais, avec les demandes envoyées directement à vous, sans commission.' },
      { t: 'Recommandé par Lovesalento', d: 'Le badge au cœur sur vos fiches et une place dans le bandeau des partenaires.' },
      { t: 'Sponsor de rubrique', d: 'Un seul sponsor par rubrique et par zone : par exemple « Les restaurants du mois » à Otrante.' },
      { t: 'Newsletter du vendredi', d: 'Un espace dédié dans la newsletter, en italien, français ou anglais.' },
    ],
    radart: {
      eyebrow: 'Outils pour les professionnels', title: 'Radart : les données de votre marché, lues clairement.',
      intro: 'Radart est la plateforme d’analyse pour hôtels, restaurants et professionnels du tourisme. Elle place les établissements de votre secteur sur une carte et vous aide à voir où vous vous situez face à la concurrence, avant de décider prix, investissements et communication.',
      points: [
        { t: 'Analyse du secteur', d: 'Choisissez une commune ou une zone sur la carte et voyez quels établissements s’y trouvent et comment ils sont répartis.' },
        { t: 'Comparaison avec la concurrence', d: 'Placez votre établissement à côté d’établissements similaires et lisez les différences sur un seul écran.' },
        { t: 'Saisonnalité', d: 'La tendance sur l’année, pour savoir quand accélérer et quand préparer la saison.' },
        { t: 'Rapports prêts', d: 'Chaque analyse s’exporte en PDF ou CSV.' },
      ],
      note: 'Radart est un projet de la même équipe que Lovesalento. C’est un service distinct du portail.',
      cta: 'Demander une démo',
    },
    formTitle: 'Parlons-en', company: 'Établissement', phone: 'Téléphone', interest: 'Je suis intéressé par', send: 'Envoyer', sent: 'Merci, nous vous recontactons très vite.',
  },
  about: {
    title: 'À propos',
    body: [
      'Lovesalento est un portail indépendant consacré au Salento : Lecce, Otrante, Gallipoli, Castro, Santa Maria di Leuca et les villages de l’intérieur. Il fait partie du réseau Lovegarda, le portail du lac de Garde.',
      'Chaque jour, nous rassemblons fêtes, marchés et événements depuis les sites officiels des communes et des offices de tourisme, présentons les professionnels du secteur et écrivons des guides en italien, français et anglais pour ceux qui veulent vraiment vivre le Salento.',
      'Nous ne sommes ni un organisme public ni un office de tourisme : les contenus sponsorisés sont toujours signalés comme tels.',
    ],
  },
  privacy: {
    title: 'Confidentialité et cookies',
    body: [
      'Information au sens des articles 13 et 14 du Règlement (UE) 2016/679 (RGPD). Dernière mise à jour : 1er décembre 2026.',
      'Responsable du traitement : UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italie, n° de TVA et code fiscal 04491740983. Pour toute demande relative à la confidentialité, écrivez à info@lovesalento.eu.',
      'Données de navigation : pour faire fonctionner le site et le protéger des abus, le serveur d’hébergement enregistre automatiquement des données techniques telles que l’adresse IP, la date et l’heure de la requête et le type de navigateur. Base juridique : intérêt légitime à la sécurité du service (art. 6.1.f RGPD).',
      'Newsletter : nous traitons votre adresse e-mail et la langue choisie pour vous envoyer la newsletter du vendredi. Base juridique : votre consentement (art. 6.1.a RGPD), que vous pouvez retirer à tout moment via le lien présent dans chaque envoi ou en écrivant à info@lovesalento.eu.',
      'Demandes de disponibilité pour les expériences : nous traitons nom, e-mail, date, nombre de personnes et message pour vérifier la disponibilité auprès de l’établissement qui organise l’expérience. Ces données ne sont communiquées qu’à cet établissement, qui les traite en tant que responsable autonome. Base juridique : mesures précontractuelles à votre demande (art. 6.1.b RGPD).',
      'Demandes de partenariat : nous traitons les données de l’établissement et de la personne de contact (nom, e-mail, téléphone, message) pour répondre à la demande commerciale. Base juridique : mesures précontractuelles (art. 6.1.b RGPD).',
      'Sous-traitants : Cloudflare, Inc. (hébergement du site), établie aux États-Unis. Le transfert s’effectue avec les garanties prévues aux articles 44 et suivants du RGPD (Data Privacy Framework UE-États-Unis ou clauses contractuelles types). Le module météo interroge directement depuis votre navigateur le service Open-Meteo, qui reçoit votre adresse IP pour répondre. Certains liens vers GetYourGuide et Stay22 sont des liens d’affiliation : si vous réservez, nous percevons une commission, sans frais pour vous. La carte des hébergements Stay22 et le calcul d’itinéraire Google Maps ne se chargent que si vous appuyez sur le bouton correspondant ; dès lors, le service externe reçoit votre adresse IP et applique sa propre politique.',
      'Conservation : les demandes de disponibilité et de contact sont conservées 24 mois, les données de la newsletter jusqu’au retrait du consentement, les données de navigation le temps strictement nécessaire à la sécurité du service.',
      'Cookies : le site n’utilise aucun cookie de profilage ou de statistiques ni aucun outil de suivi tiers, et les polices sont servies par notre propre serveur. C’est pourquoi nous ne demandons aucun consentement à l’ouverture du site.',
      'Vos droits : vous pouvez à tout moment demander l’accès, la rectification, l’effacement, la limitation du traitement et la portabilité de vos données, et vous opposer au traitement (articles 15 à 22 RGPD), en écrivant à info@lovesalento.eu. Vous avez également le droit d’introduire une réclamation auprès de l’autorité italienne (Garante per la protezione dei dati personali, www.garanteprivacy.it) ou de la CNIL.',
    ],
  },
  credits: { title: 'Crédits photo', intro: 'Les images proviennent de Wikimedia Commons et sont utilisées selon leurs licences respectives.' },
  common: { readMore: 'Lire', back: 'Retour', notFound: 'Page introuvable', notFoundText: 'La page que vous cherchez n’existe pas ou a été déplacée.', goHome: 'Retour à l’accueil', skip: 'Aller au contenu' },
};

const en: Dict = {
  claim: 'The independent guide to Salento',
  nav: { esperienze: 'Experiences', notizie: 'News', eventi: 'Events', mercati: 'Markets', localita: 'Places', bike: 'By bike', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Become a partner' },
  book: 'Book an experience',
  search: 'Search',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  home: 'Lovesalento, home',
  hero: {
    eyebrow: 'Lecce, Otranto, Gallipoli and Leuca', a: 'Salento,', pre: 'to', words: ['love.', 'live.', 'swim.', 'discover.'],
    sub: 'Events, experiences and daily news from the heel of Italy: two seas, the Baroque of Lecce and the towers along the coast.',
    cta1: 'Discover experiences', cta2: "This week's events", images: 'Images',
  },
  form: { what: 'What', whatPh: 'Experiences, places, events', where: 'Where', wherePh: 'All of Salento', when: 'When', whenPh: 'Pick a date', who: 'Who', whoVal: '2 people' },
  oggi: {
    title: 'Today in Salento', updated: 'Updated at', meteo: 'Weather', wind: 'Wind', knots: 'km/h',
    ferries: 'Ferries', ferriesOk: 'No notices', ferriesOne: '1 active notice', ferriesWarn: 'active notices', level: 'Sea level', levelAt: 'measured on',
  },
  xp: {
    eyebrow: 'Things to do', title: 'Choose how to live Salento.', all: 'All', from: 'from', recommended: 'Recommended',
    allLink: 'All experiences', prev: 'Previous experiences', next: 'Next experiences', filter: 'Filter by type',
    duration: 'Duration', where: 'Where', partner: 'Official source', bookNow: 'Go to the official website', request: 'Check availability',
    requestText: 'Send us the date and number of people: we reply with the partner’s confirmation.',
    name: 'Name', email: 'Email', date: 'Preferred date', people: 'People', message: 'Message', send: 'Send request',
    sent: 'Request sent. We reply within 24 hours.', example: 'Example', soon: 'Coming soon', soonText: 'Offers are being updated. You will be able to book them here as soon as they are available.', visitSite: 'Visit the website', noResults: 'No experiences match this search.',
    others: 'More experiences', listIntro: 'Things to do in Salento, picked by our editors, with a direct link for hours and bookings.',
    sponsoredNote: 'Featured partner content',
  },
  news: {
    eyebrow: 'News', title: 'From Salento.', all: 'All news', others: 'From the local press', live: 'Updated automatically',
    read: 'min read', guides: 'Guides and stories', listIntro: 'Our editorial guides and the local press headlines, in one place.',
    feedNote: 'Headlines and links from the local press (in Italian). Articles open on the source website.', back: 'All news', related: 'Read next',
    empty: 'No news at the moment.', latest: 'Latest news', source: 'Source',
  },
  events: {
    eyebrow: 'Events', title: "What's on in Salento.", all: 'All events', week: 'This week', markets: 'Weekly markets',
    marketsIntro: 'Local markets day by day. Usually 8am to 1pm unless stated otherwise.', today: 'Today', source: 'Source',
    allSponde: 'All areas', allCats: 'All types', empty: 'No events match these filters.', listIntro: 'Concerts, festivals and events in Salento, updated daily.',
    info: 'Details and times', verify: 'Dates and programmes can change: always check the source before you go.', upcoming: 'Coming up',
    weekly: 'every week', farmers: "Farmers' market", evening: 'evening', nth: 'Only on certain weeks of the month',
  },
  places: { eyebrow: 'Salento', title: 'Salento, place by place.', all: 'All places', explore: 'Explore', listIntro: 'Lecce, Otranto, Gallipoli, Castro and Santa Maria di Leuca: the places of Salento between the Adriatic and the Ionian.', xpHere: 'Experiences nearby', evHere: 'Events nearby', marketsHere: 'Weekly market' },
  partners: { label: 'Recommended by Lovesalento', sub: 'Selected partners', slot: 'Your space here' },
  newsletter: {
    eyebrow: 'The Friday newsletter', title: 'Salento this weekend, every Friday.', text: 'Events, sea and news picked by our editors, in your language.',
    email: 'Email', ph: 'name@example.com', lang: 'Newsletter language', submit: 'Subscribe', privacy: 'By subscribing you accept the privacy policy. Unsubscribe at any time.',
    invalid: 'Enter a valid email address, for example name@example.com.',
  },
  footer: {
    about: 'The independent guide to Salento: experiences, events, news and places between the sea and the hill villages.',
    colLake: 'Salento', colInfo: 'Lovesalento', about2: 'About', advertise: 'Advertising', contact: 'Contact', privacy: 'Privacy and cookies', credits: 'Photo credits',
    sponsored: 'Sponsored content is always labelled',
  },
  partnerPage: {
    eyebrow: 'For Salento businesses', title: 'Get chosen by people who love Salento.',
    intro: 'Every day Lovesalento brings Italian and French visitors and locals looking for things to do in Salento. Partner businesses appear where it matters, always labelled and with no banners.',
    offers: [
      { t: 'Experience listing', d: 'Your business on the portal, in Italian, French and English, with enquiries sent straight to you and no commission.' },
      { t: 'Recommended by Lovesalento', d: 'The heart badge on your listings and a place in the partner strip.' },
      { t: 'Section sponsor', d: 'One sponsor per section and area, for example "Restaurants of the month" in Otranto.' },
      { t: 'Friday newsletter', d: 'A dedicated slot in the newsletter, in Italian, French or English.' },
    ],
    radart: {
      eyebrow: 'Tools for businesses', title: 'Radart: your market data, read clearly.',
      intro: 'Radart is the analysis platform for hotels, restaurants and tourism businesses. It puts the businesses in your area on a map and helps you see how you compare with competitors before deciding on prices, investments and communication.',
      points: [
        { t: 'Area analysis', d: 'Pick a town or an area on the map and see which businesses are there and how they are spread.' },
        { t: 'Competitor comparison', d: 'Put your business next to similar ones and read the differences on a single screen.' },
        { t: 'Seasonality', d: 'The trend across the year, to see when to push and when to prepare the season.' },
        { t: 'Ready-made reports', d: 'Every analysis exports to PDF or CSV.' },
      ],
      note: 'Radart is a project by the same team behind Lovesalento. It is a separate service from the portal.',
      cta: 'Ask for a demo',
    },
    formTitle: "Let's talk", company: 'Business', phone: 'Phone', interest: "I'm interested in", send: 'Send', sent: "Thank you, we'll be in touch soon.",
  },
  about: {
    title: 'About',
    body: [
      'Lovesalento is an independent guide to Salento: Lecce, Otranto, Gallipoli, Castro, Santa Maria di Leuca and the inland villages. It is part of the Lovegarda network, the Lake Garda portal.',
      'Every day we collect festivals, markets and events from the official municipal and tourist board websites, feature local businesses and write guides in Italian, French and English for people who want to truly live Salento.',
      'We are neither a public body nor a tourist board: sponsored content is always labelled as such.',
    ],
  },
  privacy: {
    title: 'Privacy and cookies',
    body: [
      'Privacy notice under Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR). Last updated: 1 December 2026.',
      'Data controller: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italy, VAT and tax number 04491740983. For any privacy request, write to info@lovesalento.eu.',
      'Browsing data: to run the website and protect it from abuse, the hosting server automatically records technical data such as IP address, date and time of the request and browser type. Legal basis: our legitimate interest in the security of the service (Art. 6(1)(f) GDPR).',
      'Newsletter: we process your email address and chosen language to send you the Friday newsletter. Legal basis: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time through the link in every issue or by writing to info@lovesalento.eu.',
      'Availability requests for experiences: we process your name, email, date, number of people and message to check availability with the business running the experience. This data is shared only with that business, which processes it as an independent controller. Legal basis: pre-contractual steps at your request (Art. 6(1)(b) GDPR).',
      'Partner enquiries: we process the details of the business and contact person (name, email, phone, message) to answer the commercial enquiry. Legal basis: pre-contractual steps (Art. 6(1)(b) GDPR).',
      'Processors: Cloudflare, Inc. (website hosting), based in the United States. Transfers take place under the safeguards of Articles 44 et seq. GDPR (EU-US Data Privacy Framework or standard contractual clauses). The weather panel queries the Open-Meteo service directly from your browser, which receives your IP address to answer the request. Some links to GetYourGuide and Stay22 are affiliate links: if you book, we earn a commission at no extra cost to you. The Stay22 accommodation map and Google Maps route planning only load when you press the relevant button; from then on the external service receives your IP address and applies its own privacy policy.',
      'Retention: availability and contact requests are kept for 24 months, newsletter data until you withdraw consent, and browsing data only as long as needed for the security of the service.',
      'Cookies: this website uses no profiling or analytics cookies and no third-party tracking tools, and fonts are served from our own server. That is why we do not ask for consent when you open the site.',
      'Your rights: you can request access, rectification, erasure, restriction of processing and data portability, and object to processing (Articles 15-22 GDPR), at any time by writing to info@lovesalento.eu. You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali, www.garanteprivacy.it) or the authority in your country of residence.',
    ],
  },
  credits: { title: 'Photo credits', intro: 'Images come from Wikimedia Commons and are used under their respective licences.' },
  common: { readMore: 'Read', back: 'Back', notFound: 'Page not found', notFoundText: 'The page you are looking for does not exist or has moved.', goHome: 'Back to home', skip: 'Skip to content' },
};

export const UI: Record<Lang, Dict> = { it, fr, en };
export const t = (lang: Lang) => UI[lang];

export const ART_CATS: Record<string, Record<Lang, string>> = {
  guide: { it: 'Guide', fr: 'Guides', en: 'Guides' },
  enogastronomia: { it: 'Enogastronomia', fr: 'Gastronomie et vins', en: 'Food and wine' },
  cultura: { it: 'Cultura', fr: 'Culture', en: 'Culture' },
  natura: { it: 'Natura', fr: 'Nature', en: 'Nature' },
  eventi: { it: 'Eventi', fr: 'Événements', en: 'Events' },
  notizie: { it: 'Notizie', fr: 'Actualités', en: 'News' },
};
export const artCat = (c: string, lang: Lang) => ART_CATS[c]?.[lang] ?? c.replace(/-/g, ' ');

/** Titoli e descrizioni pensati per i motori di ricerca (pagine elenco e località) */
export const SEO: Record<string, Record<Lang, { t: string; d: string }>> = {
  mercati: {
    it: { t: 'Mercati nel Salento', d: 'I mercati settimanali e i mercatini di Natale del Salento, da Lecce a Leuca, giorno per giorno.' },
    fr: { t: 'Marchés dans le Salento', d: 'Les marchés hebdomadaires et les marchés de Noël du Salento, de Lecce à Leuca, jour par jour.' },
    en: { t: 'Markets in Salento', d: 'Weekly markets and Christmas markets in Salento, from Lecce to Leuca, day by day.' },
  },
  esperienze: {
    it: { t: 'Cosa fare nel Salento', d: 'Il barocco di Santa Croce a Lecce, la grotta Zinzulusa, la cava di bauxite di Otranto e le grotte di Leuca in barca: le cose da fare nel Salento.' },
    fr: { t: 'Que faire dans le Salento', d: 'Le baroque de Santa Croce à Lecce, la grotte Zinzulusa, la carrière de bauxite d’Otrante et les grottes de Leuca en bateau : que faire dans le Salento.' },
    en: { t: 'Things to do in Salento', d: 'The Baroque of Santa Croce in Lecce, the Zinzulusa cave, the Otranto bauxite quarry and the Leuca sea caves by boat: things to do in Salento.' },
  },
  notizie: {
    it: { t: 'Notizie dal Salento, ogni giorno', d: 'Le notizie di Lecce e del Salento dalle testate locali, aggiornate ogni giorno: eventi, mare, viabilità e appuntamenti.' },
    fr: { t: 'Actualités du Salento, chaque jour', d: 'L’actualité de Lecce et du Salento dans la presse locale, mise à jour chaque jour : événements, mer, circulation et rendez-vous.' },
    en: { t: 'Salento news, every day', d: 'News from Lecce and Salento from local media, updated every day: events, the sea, roads and what is on.' },
  },
  eventi: {
    it: { t: 'Eventi nel Salento: concerti, feste e sagre', d: 'Il calendario degli eventi nel Salento: concerti, feste, sagre e mercatini, aggiornato ogni giorno.' },
    fr: { t: 'Événements dans le Salento : concerts, fêtes et marchés', d: 'Le calendrier des événements dans le Salento : concerts, fêtes, marchés, mis à jour chaque jour.' },
    en: { t: 'Salento events: concerts, festivals and fairs', d: 'The events calendar for Salento: concerts, festivals and fairs, updated every day.' },
  },
  localita: {
    it: { t: 'Salento: cosa vedere', d: 'Lecce, Otranto, Gallipoli, Castro e Santa Maria di Leuca: cosa vedere nel Salento, con gli eventi in programma.' },
    fr: { t: 'Salento : que voir', d: 'Lecce, Otrante, Gallipoli, Castro et Santa Maria di Leuca : que voir dans le Salento, avec les événements à venir.' },
    en: { t: 'Salento: what to see', d: 'Lecce, Otranto, Gallipoli, Castro and Santa Maria di Leuca: what to see in Salento, with upcoming events.' },
  },
  bike: {
    it: { t: 'Il Salento in bici: percorsi, GPX e QR', d: 'Lecce–San Cataldo, Gallipoli, i laghi Alimini e le litoranee Otranto–Castro e Castro–Leuca: percorsi con tracciato, profilo e traccia GPX.' },
    fr: { t: 'Le Salento à vélo : itinéraires, GPX et QR', d: 'Lecce–San Cataldo, Gallipoli, les lacs Alimini et les routes côtières Otrante–Castro et Castro–Leuca : itinéraires avec tracé, profil et trace GPX.' },
    en: { t: 'Salento by bike: routes, GPX and QR', d: 'Lecce–San Cataldo, Gallipoli, the Alimini lakes and the Otranto–Castro and Castro–Leuca coast roads: routes with outline, profile and GPX track.' },
  },
  partner: {
    it: { t: 'Diventa partner di Lovesalento', d: 'Hotel, masserie, ristoranti, lidi e operatori del Salento: una scheda in italiano, francese e inglese con link diretto alla vostra prenotazione, senza commissioni.' },
    fr: { t: 'Devenir partenaire de Lovesalento', d: 'Hôtels, masserias, restaurants, plages et prestataires du Salento : une fiche en italien, français et anglais avec lien direct vers votre réservation, sans commission.' },
    en: { t: 'Become a Lovesalento partner', d: 'Hotels, masserias, restaurants, beach clubs and operators in Salento: a listing in Italian, French and English with a direct link to your own booking, no commissions.' },
  },
};
export const PLACE_SEO: Record<Lang, (name: string) => string> = {
  it: (n) => `${n}: cosa vedere ed eventi`,
  fr: (n) => `${n} : que voir et événements`,
  en: (n) => `${n}: what to see and events`,
};
export const PLACE_DESC: Record<Lang, (name: string, tag: string) => string> = {
  it: (n, tg) => `${n}, Salento. ${tg}: cosa vedere ed eventi in programma, aggiornati ogni giorno.`,
  fr: (n, tg) => `${n}, Salento. ${tg} : que voir et événements à venir, mis à jour chaque jour.`,
  en: (n, tg) => `${n}, Salento. ${tg}: what to see and upcoming events, updated every day.`,
};
