import type { Locale } from "@/lib/i18n/config";

export type NewsCategory = "field" | "governance" | "technology" | "funding";

export type NewsPost = {
  slug: string;
  date: string;
  category: NewsCategory;
  readingMinutes: number;
  image: string;
  sectionTitle: Record<Locale, string>;
  imageCaption: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  body: Record<Locale, string[]>;
};

export const news: NewsPost[] = [
  {
    slug: "why-we-start-in-chalkidiki",
    date: "2026-11-20",
    category: "field",
    readingMinutes: 3,
    image: "/photos/coast-karidi.jpg",
    sectionTitle: {
      en: "Distance becomes a clinical risk",
      fr: "La distance devient un risque clinique",
      el: "Η απόσταση γίνεται κλινικός κίνδυνος",
    },
    imageCaption: {
      en: "Karidi beach on Sithonia, one of the three peninsulas in the proposed service area.",
      fr: "La plage de Karidi à Sithonia, l'une des trois presqu'îles de la zone desservie proposée.",
      el: "Η παραλία Καρίδι στη Σιθωνία, ένα από τα τρία πόδια της προτεινόμενης περιοχής κάλυψης.",
    },
    title: {
      en: "Why we start in Chalkidiki",
      fr: "Pourquoi nous commençons en Chalcidique",
      el: "Γιατί ξεκινάμε από τη Χαλκιδική",
    },
    excerpt: {
      en: "Three peninsulas, one public hospital, and a summer population that doubles. The geography is the argument.",
      fr: "Trois presqu'îles, un hôpital public et une population qui double l'été. La géographie est l'argument.",
      el: "Τρία πόδια, ένα δημόσιο νοσοκομείο και πληθυσμός που διπλασιάζεται το καλοκαίρι. Η γεωγραφία είναι το επιχείρημα.",
    },
    body: {
      en: [
        "Kassandra, Sithonia and Athos are separated by mountains and connected by roads that narrow to a single lane. A patient stabilised in a health centre can spend more than ninety minutes in a car before reaching a trauma team in Thessaloniki.",
        "The peninsula has 105,908 residents and around one million seasonal arrivals. In August the coast road is at its worst exactly when the population is at its highest.",
        "That combination — distance, terrain and seasonality — is why an aircraft changes the outcome more here than in a city. It is not a better ambulance; it removes the distance.",
      ],
      fr: [
        "Kassandra, Sithonia et Athos sont séparés par des montagnes et reliés par des routes qui se réduisent à une voie. Un patient stabilisé dans un centre de santé peut passer plus de quatre-vingt-dix minutes en voiture avant d'atteindre une équipe de traumatologie à Thessalonique.",
        "La presqu'île compte 105 908 habitants et environ un million d'arrivées saisonnières. En août, la route côtière est au pire au moment même où la population est au plus haut.",
        "Cette combinaison — distance, relief, saisonnalité — explique pourquoi un appareil change davantage le pronostic ici qu'en ville. Ce n'est pas une meilleure ambulance : cela supprime la distance.",
      ],
      el: [
        "Κασσάνδρα, Σιθωνία και Άθως χωρίζονται από βουνά και ενώνονται με δρόμους που στενεύουν σε μία λωρίδα. Ένας ασθενής που σταθεροποιείται σε κέντρο υγείας μπορεί να περάσει πάνω από ενενήντα λεπτά σε αυτοκίνητο πριν φτάσει σε ομάδα τραύματος στη Θεσσαλονίκη.",
        "Η χερσόνησος έχει 105.908 κατοίκους και περίπου ένα εκατομμύριο εποχικές αφίξεις. Τον Αύγουστο ο παραλιακός δρόμος είναι στο χειρότερο σημείο του ακριβώς όταν ο πληθυσμός είναι στο υψηλότερο.",
        "Αυτός ο συνδυασμός — απόσταση, ανάγλυφο, εποχικότητα — εξηγεί γιατί ένα αεροσκάφος αλλάζει την έκβαση περισσότερο εδώ παρά σε μια πόλη. Δεν είναι καλύτερο ασθενοφόρο: αφαιρεί την απόσταση.",
      ],
    },
  },
  {
    slug: "budget-study-explained",
    date: "2026-11-18",
    category: "funding",
    readingMinutes: 4,
    image: "/photos/h145-hospital.jpg",
    sectionTitle: {
      en: "A model, not a forecast",
      fr: "Un modèle, pas une prévision",
      el: "Μοντέλο, όχι πρόβλεψη",
    },
    imageCaption: {
      en: "An Airbus H145 outside a hospital; a reference aircraft, not a HEMS Chalkidiki asset.",
      fr: "Un Airbus H145 devant un hôpital ; appareil de référence, et non un appareil de HEMS Chalkidiki.",
      el: "Airbus H145 έξω από νοσοκομείο· αεροσκάφος αναφοράς, όχι περιουσιακό στοιχείο της HEMS Χαλκιδική.",
    },
    title: {
      en: "The 2024/25 budget study, explained",
      fr: "L'étude budgétaire 2024/25, expliquée",
      el: "Η μελέτη προϋπολογισμού 2024/25, εξηγημένη",
    },
    excerpt: {
      en: "€22.4M of capital, €1.98M a year of operations. Where those numbers come from, and what they leave out.",
      fr: "22,4 M€ d'investissement, 1,98 M€ par an d'exploitation. D'où viennent ces chiffres et ce qu'ils omettent.",
      el: "22,4 εκατ. € κεφάλαιο, 1,98 εκατ. € τον χρόνο λειτουργία. Από πού προκύπτουν και τι δεν περιλαμβάνουν.",
    },
    body: {
      en: [
        "The capital line is dominated by two new H145s at roughly €8.5M each, including the medical interior. The rest is the hangar, a warehouse, crew quarters, land, satellite communications and a reserve for overhaul.",
        "The operating line of €1.98M covers crew and staff (€1.2M), insurance (€101k), flight operations at €835 per hour for 273.75 hours, medical consumables and outreach.",
        "What the study leaves out: inflation, the cost of incorporation, and any revenue from public contracts. Those gaps are why the figures are published as a model, not a forecast.",
      ],
      fr: [
        "La ligne d'investissement est dominée par deux H145 neufs à environ 8,5 M€ chacun, aménagement médical compris. Le reste couvre le hangar, un entrepôt, les logements d'équipage, le terrain, les communications satellite et une réserve pour la grande visite.",
        "La ligne d'exploitation de 1,98 M€ couvre les équipages et le personnel (1,2 M€), l'assurance (101 k€), l'exploitation des vols à 835 €/h pour 273,75 heures, les consommables médicaux et la communication.",
        "Ce que l'étude omet : l'inflation, le coût de la constitution juridique, et tout revenu de contrats publics. C'est pourquoi ces chiffres sont publiés comme un modèle, pas comme une prévision.",
      ],
      el: [
        "Η γραμμή κεφαλαίου κυριαρχείται από δύο νέα H145, περίπου 8,5 εκατ. € το καθένα, με το ιατρικό εσωτερικό. Τα υπόλοιπα αφορούν υπόστεγο, αποθήκη, χώρους πληρώματος, γη, δορυφορικές επικοινωνίες και αποθεματικό για γενική επισκευή.",
        "Η γραμμή λειτουργίας των 1,98 εκατ. € καλύπτει πλήρωμα και προσωπικό (1,2 εκατ. €), ασφάλιση (101 χιλ. €), πτητικές λειτουργίες στα 835 €/ώρα για 273,75 ώρες, ιατρικά αναλώσιμα και επικοινωνία.",
        "Τι δεν περιλαμβάνει η μελέτη: πληθωρισμό, κόστος σύστασης νομικού προσώπου και τυχόν έσοδα από δημόσιες συμβάσεις. Γι' αυτό τα νούμερα δημοσιεύονται ως μοντέλο, όχι ως πρόβλεψη.",
      ],
    },
  },
  {
    slug: "why-no-card-payments",
    date: "2026-11-15",
    category: "governance",
    readingMinutes: 3,
    image: "/photos/aircraft-parked.jpg",
    sectionTitle: {
      en: "A constraint, not a workaround",
      fr: "Une contrainte, pas un contournement",
      el: "Περιορισμός, όχι παράκαμψη",
    },
    imageCaption: {
      en: "A parked H145 illustrating the aircraft type in the budget proposal.",
      fr: "Un H145 au sol illustre le type d'appareil retenu dans la proposition budgétaire.",
      el: "Σταθμευμένο H145 που απεικονίζει τον τύπο αεροσκάφους της πρότασης προϋπολογισμού.",
    },
    title: {
      en: "Why we cannot take card payments (yet)",
      fr: "Pourquoi nous ne pouvons pas accepter la carte (encore)",
      el: "Γιατί δεν δεχόμαστε κάρτες (ακόμη)",
    },
    excerpt: {
      en: "A payment provider needs a legal person, a bank account and KYC. Until the association exists, cards are not an option — and pretending otherwise would be dishonest.",
      fr: "Un prestataire de paiement exige une personne morale, un compte bancaire et une conformité KYC. Tant que l'association n'existe pas, la carte n'est pas une option.",
      el: "Ένας πάροχος πληρωμών χρειάζεται νομικό πρόσωπο, τραπεζικό λογαριασμό και KYC. Όσο η οργάνωση δεν υπάρχει, οι κάρτες δεν είναι επιλογή.",
    },
    body: {
      en: [
        "Every card processor on the European market asks the same questions before onboarding: who is the legal entity, who are the beneficial owners, and which bank receives the funds. A student project has none of those answers.",
        "The alternative is not to invent a workaround. It is to use a rail that does not require an intermediary: a transfer to a public treasury address, visible to anyone from the first block.",
        "This is a constraint, not a strategy. The moment the association is incorporated and a merchant account is opened, card and SEPA payments become possible and should be added.",
      ],
      fr: [
        "Tout prestataire de cartes en Europe pose les mêmes questions avant l'ouverture : quelle est la personne morale, qui sont les bénéficiaires effectifs, et quelle banque reçoit les fonds. Un projet étudiant n'a aucune de ces réponses.",
        "L'alternative n'est pas d'inventer un contournement. C'est d'utiliser un canal sans intermédiaire : un transfert vers une adresse de trésorerie publique, visible par tous dès le premier bloc.",
        "C'est une contrainte, pas une stratégie. Dès que l'association sera constituée et qu'un compte marchand sera ouvert, la carte et le SEPA deviendront possibles et devront être ajoutés.",
      ],
      el: [
        "Κάθε πάροχος καρτών στην Ευρώπη θέτει τις ίδιες ερωτήσεις πριν τη συνεργασία: ποιο είναι το νομικό πρόσωπο, ποιοι οι πραγματικοί δικαιούχοι και ποια τράπεζα λαμβάνει τα κεφάλαια. Ένα φοιτητικό έργο δεν έχει καμία από αυτές τις απαντήσεις.",
        "Η εναλλακτική δεν είναι να επινοήσουμε παράκαμψη. Είναι να χρησιμοποιήσουμε μέσο χωρίς μεσάζοντα: μεταφορά σε δημόσια διεύθυνση ταμείου, ορατή σε όλους από το πρώτο block.",
        "Αυτός είναι περιορισμός, όχι στρατηγική. Μόλις συσταθεί η οργάνωση και ανοίξει λογαριασμός εμπόρου, οι κάρτες και το SEPA γίνονται δυνατά και πρέπει να προστεθούν.",
      ],
    },
  },
  {
    slug: "designing-a-public-treasury",
    date: "2026-11-12",
    category: "technology",
    readingMinutes: 3,
    image: "/photos/olive-grove.jpg",
    sectionTitle: {
      en: "Two signatures before money moves",
      fr: "Deux signatures avant tout mouvement de fonds",
      el: "Δύο υπογραφές πριν κινηθούν κεφάλαια",
    },
    imageCaption: {
      en: "An olive grove in Greece; an illustrative image for the treasury design note.",
      fr: "Une oliveraie en Grèce ; image d'illustration pour la note sur la trésorerie.",
      el: "Ελαιώνας στην Ελλάδα· ενδεικτική εικόνα για τη σημείωση σχεδιασμού του ταμείου.",
    },
    title: {
      en: "Designing a treasury people can check",
      fr: "Concevoir une trésorerie vérifiable",
      el: "Σχεδιάζοντας ένα ταμείο που ελέγχεται",
    },
    excerpt: {
      en: "One address, three signers, two required. The mechanics matter less than the fact that no single person can move the money.",
      fr: "Une adresse, trois signataires, deux requis. La mécanique compte moins que le fait que personne ne puisse déplacer les fonds seul.",
      el: "Μία διεύθυνση, τρεις υπογράφοντες, δύο απαιτούνται. Η μηχανική μετρά λιγότερο από το ότι κανείς δεν κινεί τα χρήματα μόνος.",
    },
    body: {
      en: [
        "A multisig is a wallet that requires several signatures before a transfer leaves. We use 2-of-3: the project lead, the medical board, and an independent treasurer. Any two can pay an invoice; no single person can drain the account.",
        "Donations arrive on the same address that pays suppliers, so there is no gap between what was raised and what was spent. That is the part most fundraising pages hide.",
        "The address is published, the ledger is published, and the annual accounts will be reconciled line by line against the chain. If they disagree, the chain wins.",
      ],
      fr: [
        "Un multisig est un portefeuille qui exige plusieurs signatures avant qu'un transfert parte. Nous utilisons 2 sur 3 : le responsable du projet, le conseil médical et un trésorier indépendant. Deux personnes peuvent payer une facture ; aucune ne peut vider le compte.",
        "Les dons arrivent sur la même adresse que celle qui paie les fournisseurs : il n'y a pas d'écart entre ce qui est collecté et ce qui est dépensé. C'est précisément ce que la plupart des pages de collecte cachent.",
        "L'adresse est publiée, le registre est publié, et les comptes annuels seront rapprochés ligne par ligne de la chaîne. En cas de désaccord, c'est la chaîne qui fait foi.",
      ],
      el: [
        "Το multisig είναι πορτοφόλι που απαιτεί πολλές υπογραφές πριν φύγει μια μεταφορά. Χρησιμοποιούμε 2 στα 3: υπεύθυνος έργου, ιατρικό συμβούλιο και ανεξάρτητος ταμίας. Δύο μπορούν να πληρώσουν τιμολόγιο· κανείς δεν αδειάζει τον λογαριασμό.",
        "Οι δωρεές φτάνουν στην ίδια διεύθυνση που πληρώνει προμηθευτές, άρα δεν υπάρχει κενό ανάμεσα σε ό,τι συγκεντρώθηκε και ό,τι δαπανήθηκε. Αυτό κρύβουν συνήθως οι σελίδες συγκέντρωσης.",
        "Η διεύθυνση δημοσιεύεται, το καθολικό δημοσιεύεται και οι ετήσιοι λογαριασμοί θα συμφωνούνται γραμμή προς γραμμή με την αλυσίδα. Σε διαφωνία, κερδίζει η αλυσίδα.",
      ],
    },
  },
  {
    slug: "eight-donor-interviews",
    date: "2026-11-08",
    category: "field",
    readingMinutes: 3,
    image: "/photos/dusk-vourvourou.jpg",
    sectionTitle: {
      en: "Publish the method before the findings",
      fr: "Publier la méthode avant les résultats",
      el: "Δημοσίευση της μεθόδου πριν από τα ευρήματα",
    },
    imageCaption: {
      en: "Evening at Vourvourou, where seasonal visitors change the demands on local services.",
      fr: "Le soir à Vourvourou, où les visiteurs saisonniers font évoluer la demande sur les services locaux.",
      el: "Το βράδυ στο Βουρβουρού, όπου οι εποχικοί επισκέπτες αλλάζουν τις ανάγκες των τοπικών υπηρεσιών.",
    },
    title: {
      en: "Eight donor interviews: what we are asking",
      fr: "Huit entretiens de donateurs : ce que nous demandons",
      el: "Οκτώ συνεντεύξεις δωρητών: τι ρωτάμε",
    },
    excerpt: {
      en: "No donor has been interviewed yet. Here is the guide we will use, and the four hypotheses it is meant to test.",
      fr: "Aucun donateur n'a encore été interrogé. Voici le guide que nous utiliserons et les quatre hypothèses à tester.",
      el: "Κανένας δωρητής δεν έχει ερωτηθεί ακόμη. Αυτός είναι ο οδηγός που θα χρησιμοποιήσουμε και οι τέσσερις υποθέσεις.",
    },
    body: {
      en: [
        "We are running eight interviews before the mid-term review: three individual donors, three foundation or corporate patrons, and two local referrers such as a doctor or hotelier.",
        "The guide stays short. What would you need to see before giving? What amount feels proportionate? Would you give monthly? What would stop you? The last question is the one that matters.",
        "Four hypotheses to test: average gift size, appetite for recurring giving, aversion to crypto, and whether a receipt is required before a donation happens. We will publish what we find, including where we were wrong.",
      ],
      fr: [
        "Nous menons huit entretiens avant la revue de mi-parcours : trois donateurs individuels, trois mécènes (fondation ou entreprise) et deux prescripteurs locaux, médecin ou hôtelier.",
        "Le guide reste court. Que faudrait-il voir avant de donner ? Quel montant paraît proportionné ? Donneriez-vous chaque mois ? Qu'est-ce qui vous arrêterait ? La dernière question est la plus importante.",
        "Quatre hypothèses à tester : le montant moyen, l'appétit pour le don récurrent, l'aversion au crypto, et la nécessité d'un reçu avant de donner. Nous publierons les résultats, y compris là où nous nous trompions.",
      ],
      el: [
        "Πραγματοποιούμε οκτώ συνεντεύξεις πριν την ενδιάμεση αξιολόγηση: τρεις μεμονωμένους δωρητές, τρεις χορηγούς (ίδρυμα ή επιχείρηση) και δύο τοπικούς παραπέμποντες, γιατρό ή ξενοδόχο.",
        "Ο οδηγός μένει σύντομος. Τι θα χρειαζόσασταν να δείτε πριν δώσετε; Ποιο ποσό φαίνεται ανάλογο; Θα δίνατε κάθε μήνα; Τι θα σας σταματούσε; Η τελευταία ερώτηση είναι η σημαντικότερη.",
        "Τέσσερις υποθέσεις προς έλεγχο: μέσο ποσό, διάθεση για τακτική δωρεά, απέχθεια στο κρύπτο και αν απαιτείται απόδειξη πριν τη δωρεά. Θα δημοσιεύσουμε τα ευρήματα, και όπου κάναμε λάθος.",
      ],
    },
  },
  {
    slug: "first-transparency-report",
    date: "2026-11-04",
    category: "governance",
    readingMinutes: 2,
    image: "/photos/coast-klimataria.jpg",
    sectionTitle: {
      en: "Reconcile claims against evidence",
      fr: "Rapprocher les déclarations des preuves",
      el: "Διασταύρωση των δηλώσεων με τα αποδεικτικά",
    },
    imageCaption: {
      en: "Klimataria beach on Sithonia; the report will distinguish verifiable figures from estimates.",
      fr: "La plage de Klimataria à Sithonia ; le rapport distinguera les chiffres vérifiables des estimations.",
      el: "Η παραλία Κληματαριά στη Σιθωνία· η έκθεση θα διαχωρίζει τα επαληθεύσιμα στοιχεία από τις εκτιμήσεις.",
    },
    title: {
      en: "What our first transparency report will contain",
      fr: "Ce que contiendra notre premier rapport de transparence",
      el: "Τι θα περιέχει η πρώτη έκθεση διαφάνειας",
    },
    excerpt: {
      en: "A short preview of the format: money in, money out, missions flown, and the gaps we could not close.",
      fr: "Un aperçu du format : entrées, sorties, missions effectuées, et les écarts que nous n'avons pas pu combler.",
      el: "Μια σύντομη προεπισκόπηση της μορφής: έσοδα, έξοδα, αποστολές και τα κενά που δεν κλείσαμε.",
    },
    body: {
      en: [
        "The first report will be one page: total received, total spent, closing balance, and the number of missions. Every figure links to a transaction or an invoice.",
        "It will also list what we could not verify — grants received in kind, volunteer hours, anything that does not pass through the treasury. Publishing the gaps is cheaper than being caught by them.",
        "The format is fixed now so that the first real report cannot quietly become a marketing document. That is the point of publishing the template before the numbers exist.",
      ],
      fr: [
        "Le premier rapport tiendra sur une page : total reçu, total dépensé, solde de clôture et nombre de missions. Chaque chiffre renvoie à une transaction ou à une facture.",
        "Il listera aussi ce que nous n'avons pas pu vérifier — dons en nature, heures de bénévolat, tout ce qui ne passe pas par la trésorerie. Publier les angles morts coûte moins cher que de s'y faire prendre.",
        "Le format est fixé maintenant pour que le premier rapport réel ne puisse pas devenir discrètement un document marketing. C'est tout l'intérêt de publier le modèle avant les chiffres.",
      ],
      el: [
        "Η πρώτη έκθεση θα είναι μία σελίδα: σύνολο εισπράξεων, σύνολο δαπανών, τελικό υπόλοιπο και αριθμός αποστολών. Κάθε νούμερο παραπέμπει σε συναλλαγή ή τιμολόγιο.",
        "Θα καταγράφει επίσης τι δεν μπορέσαμε να επαληθεύσουμε — δωρεές σε είδος, ώρες εθελοντισμού, ό,τι δεν περνά από το ταμείο. Η δημοσίευση των κενών κοστίζει λιγότερο από το να μας πιάσουν.",
        "Η μορφή κλειδώνει τώρα ώστε η πρώτη πραγματική έκθεση να μην γίνει σιωπηρά διαφημιστικό κείμενο. Αυτός είναι ο λόγος που δημοσιεύουμε το πρότυπο πριν τα νούμερα.",
      ],
    },
  },
];

export const sortedNews = [...news].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): NewsPost | undefined {
  return news.find((post) => post.slug === slug);
}

export function relatedPosts(post: NewsPost, limit = 2): NewsPost[] {
  return sortedNews
    .filter((candidate) => candidate.slug !== post.slug)
    .sort((a, b) => {
      const sameA = a.category === post.category ? 0 : 1;
      const sameB = b.category === post.category ? 0 : 1;
      return sameA - sameB;
    })
    .slice(0, limit);
}

export function adjacentPosts(slug: string): { previous?: NewsPost; next?: NewsPost } {
  const index = sortedNews.findIndex((post) => post.slug === slug);
  return {
    next: index > 0 ? sortedNews[index - 1] : undefined,
    previous: index >= 0 && index < sortedNews.length - 1 ? sortedNews[index + 1] : undefined,
  };
}
