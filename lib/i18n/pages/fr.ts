import type { PagesDict } from "./en";

export const frPages: PagesDict = {
  mission: {
    eyebrow: "La mission",
    title: "Une presqu'île a besoin d'un appareil, pas d'un énième plan.",
    intro:
      "La Chalcidique compte un seul hôpital public pour 2 918 km². Un hélicoptère ne répare pas un système de santé : il supprime les quatre-vingt-dix minutes qui décident du pronostic d'un traumatisé grave.",
    image: "/photos/coast-klimataria.jpg",
    imageAlt: "Une plage tranquille de la côte de Sithonia",
    stats: [
      { value: "2 918 km²", label: "zone couverte" },
      { value: "1", label: "hôpital public" },
      { value: "130 km", label: "jusqu'au centre de traumatologie" },
      { value: "15 min", label: "vol moyen" },
    ],
    sections: [
      {
        title: "La géographie",
        body: [
          "Kassandra, Sithonia et Athos sont séparés par des montagnes et reliés par des routes qui se réduisent à une voie. En août, la route côtière transforme trente minutes en quatre-vingt-dix.",
          "Les hôpitaux capables de traiter un traumatisme grave sont tous à Thessalonique, à plus de 130 kilomètres de la côte sud.",
        ],
      },
      {
        title: "À qui s'adresse le service",
        body: [
          "D'abord aux habitants : 105 908 personnes, souvent à plus de quarante minutes d'un service d'urgence. Ensuite aux visiteurs : environ un million d'arrivées entre mai et octobre, quand le réseau routier est au pire.",
        ],
      },
    ],
    cardsTitle: "Ce que ce projet n'est pas",
    cards: [
      {
        title: "Pas un remplacement des secours locaux",
        body: "Les centres de santé et les ambulances continuent leur travail. L'hélicoptère supprime le transfert long, pas la première réponse.",
      },
      {
        title: "Pas une clinique privée",
        body: "Aucun patient ne reçoit de facture. Le service est gratuit au moment du besoin, financé par des donateurs qui peuvent vérifier les comptes.",
      },
      {
        title: "Pas une promesse",
        body: "C'est une proposition avec un budget, un modèle de gouvernance et un registre public — pas un service qui vole déjà.",
      },
    ],
    cta: {
      title: "Voir comment une mission se déroulerait",
      body: "De l'appel au transfert, avec une supervision clinique à chaque étape.",
      primary: { label: "Le déroulement", href: "/how-it-works" },
      secondary: { label: "Financer un vol", href: "/donate" },
    },
  },

  howItWorks: {
    eyebrow: "Déroulement",
    title: "Appel, triage, décollage, transfert.",
    intro:
      "Le service est conçu autour d'une seule contrainte : le patient est loin de l'hôpital. Tout le reste — équipages, déclenchement, maintenance — existe pour réduire cette distance en sécurité.",
    image: "/photos/h145-hospital.jpg",
    imageAlt: "Un H145 médicalisé sur le tarmac d'un hôpital",
    steps: [
      {
        n: "01",
        title: "Appel",
        body: "Un médecin local, un centre de santé ou un secouriste appelle directement la ligne HEMS, sans attendre la file des ambulances publiques.",
      },
      {
        n: "02",
        title: "Triage",
        body: "Un médecin de garde confirme l'urgence vitale et le fait que le transport aérien bat réellement la route.",
      },
      {
        n: "03",
        title: "Décollage",
        body: "L'appareil quitte Néa Moudaniá avec un médecin et un paramédical. Presque toute la presqu'île est à moins de quinze minutes de vol.",
      },
      {
        n: "04",
        title: "Transfert",
        body: "Le patient est remis à un centre de traumatologie de Thessalonique, ou à Polygyros lorsque le temps de vol joue contre nous.",
      },
    ],
    sections: [
      {
        title: "Gouvernance clinique",
        body: [
          "Un conseil médical supervise les décisions de déclenchement, au regard du besoin clinique et de l'usage des moyens. Le service reste organisé de façon privée pour qu'un médecin puisse l'appeler directement, mais il rend compte à une structure médicale.",
        ],
      },
      {
        title: "Sécurité et maintenance",
        body: [
          "Trois équipages tournants maintiennent un appareil en alerte immédiate ; le second couvre la maintenance et les pics. Les mécaniciens suivent le programme du constructeur, avec une ligne de réserve au budget pour la grande visite et le remplacement de composants.",
        ],
      },
    ],
    cta: {
      title: "Voir l'appareil et la base",
      body: "Deux H145 en configuration médicalisée, basés à Néa Moudaniá.",
      primary: { label: "Appareils et base", href: "/fleet" },
      secondary: { label: "Lire le budget", href: "/transparency" },
    },
  },

  fleet: {
    eyebrow: "Appareils et base",
    title: "Deux H145, une base, treize personnes.",
    intro:
      "Le H145 est le standard européen du secours aérien : assez compact pour les clairières de montagne, assez grand pour une équipe de réanimation complète.",
    image: "/photos/aircraft-parked.jpg",
    imageAlt: "Un Airbus H145 stationné sur un tarmac",
    stats: [
      { value: "2 ×", label: "Airbus H145" },
      { value: "241 km/h", label: "vitesse de croisière" },
      { value: "15 min", label: "trajet type" },
      { value: "13", label: "personnes dans l'équipe" },
    ],
    sections: [
      {
        title: "Pourquoi le H145",
        body: [
          "Il est utilisé par la DRF en Allemagne, par la Rega en Suisse et par la plupart des air ambulances britanniques. Cela compte pour la formation, les pièces et les aménagements médicaux : l'appareil est ennuyeux, et l'ennui est sûr.",
        ],
      },
      {
        title: "Pourquoi Néa Moudaniá",
        body: [
          "La base se situe à peu près à égale distance des trois presqu'îles, sur un aérodrome existant disposant de hangars et d'un accès routier à Thessalonique pour la maintenance.",
        ],
      },
    ],
    cards: [
      {
        title: "Aménagement médical",
        body: "Brancard, monitorage, oxygène et siège médecin, configurés pour un patient critique à la fois.",
      },
      {
        title: "Équipage",
        body: "Deux pilotes, trois médecins, quatre secouristes, trois mécaniciens et un administratif — rotation 24/7.",
      },
      {
        title: "Référence",
        body: "Le modèle opérationnel suit la DRF et les charities britanniques plutôt que d'en inventer un.",
      },
    ],
    cta: {
      title: "Combien coûte le maintien en alerte ?",
      body: "1,98 M€ par an pour la solution à deux appareils, publiés ligne par ligne.",
      primary: { label: "Voir le budget", href: "/transparency" },
      secondary: { label: "Financer une heure de vol", href: "/donate?amount=835" },
    },
  },

  crypto: {
    eyebrow: "Pourquoi la crypto",
    title: "Nous ne pouvons pas accepter de carte. Voici pourquoi, et ce que nous faisons.",
    intro:
      "Accepter des paiements par carte exige une association constituée, un enregistrement caritatif et un compte marchand. Tant que cela n'existe pas, la crypto est le seul canal qui permet à un don d'atteindre le service — et le seul qui soit publiquement auditable.",
    image: "/photos/olive-grove.jpg",
    imageAlt: "Oliveraie au lever du jour",
    sections: [
      {
        title: "La contrainte juridique",
        body: [
          "Un prestataire de paiement exige une personne morale, un compte bancaire et une conformité KYC. L'association n'est pas encore constituée, donc aucun processeur de cartes ne peut être utilisé aujourd'hui. Toute page proposant la carte serait trompeuse.",
        ],
      },
      {
        title: "Ce qu'il advient d'un don",
        body: [
          "Les fonds arrivent dans une trésorerie multisig 2 sur 3 sur Base. Chaque transfert entrant est visible sur le registre public, et chaque paiement sortant est rattaché à une facture. L'ETH reçu est converti selon un calendrier défini ; l'USDC est conservé tel quel.",
        ],
      },
    ],
    cardsTitle: "Avant d'envoyer",
    cards: [
      {
        title: "L'USDC par défaut",
        body: "Un USDC vaut un dollar. Si vous voulez que votre don garde sa valeur jusqu'à la dépense, envoyez de l'USDC.",
      },
      {
        title: "L'ETH est volatil",
        body: "La valeur en euros peut bouger entre l'envoi et la conversion. La trésorerie enregistre la valeur au moment de l'arrivée.",
      },
      {
        title: "Les transferts sont irréversibles",
        body: "Envoyez uniquement sur Base. Un transfert sur un autre réseau ne peut pas être récupéré, et il n'y a pas de rétrofacturation.",
      },
    ],
    cta: {
      title: "Prêt à envoyer ?",
      body: "Choisissez un montant, un actif, puis copiez l'adresse de trésorerie.",
      primary: { label: "Donner en crypto", href: "/donate" },
      secondary: { label: "Questions fréquentes", href: "/faq" },
    },
  },

  getInvolved: {
    eyebrow: "S'engager",
    title: "Il y a plus d'une façon d'aider.",
    intro:
      "L'argent est la contribution évidente. Le temps, la connaissance du terrain et la crédibilité comptent autant pour un service qui doit être accepté par ceux qu'il protège.",
    image: "/photos/dusk-vourvourou.jpg",
    imageAlt: "Lumière du soir sur la baie de Vourvourou",
    cards: [
      {
        title: "Devenir bénévole",
        body: "Traduction en grec, actions locales, documentation, design. Quelques heures par mois suffisent.",
      },
      {
        title: "Entreprise partenaire",
        body: "Les entreprises régionales peuvent financer une heure de vol, sponsoriser du matériel ou accueillir un point de collecte pendant la saison.",
      },
      {
        title: "Collecter pour nous",
        body: "Organisez un événement local et versez les recettes à la trésorerie publique. Le registre est public : les donateurs voient où va l'argent.",
      },
    ],
    sections: [
      {
        title: "Fondations et grands donateurs",
        body: [
          "Le programme d'investissement — appareils, hangar, aménagements médicaux — est levé séparément de l'exploitation, avec un autre interlocuteur et un horizon plus long.",
        ],
      },
    ],
    cta: {
      title: "Parler à l'équipe",
      body: "Dites-nous ce que vous pouvez apporter, nous trouverons la bonne place.",
      primary: { label: "Nous écrire", href: "/contact" },
      secondary: { label: "Voir le budget", href: "/transparency" },
    },
  },

  about: {
    eyebrow: "À propos",
    title: "Qui est derrière ce projet, et ce qu'il reste à faire.",
    intro:
      "C'est un projet étudiant d'EFREI Paris, construit sur deux travaux antérieurs : un modèle budgétaire du service et un prototype de contrat de collecte en crypto. C'est une proposition, pas une organisation en activité.",
    image: "/photos/coast-karidi.jpg",
    imageAlt: "Plage de Karidi, Sithonia",
    sections: [
      {
        title: "L'équipe",
        body: [
          "Un groupe de cinq étudiants de M2 couvrant produit, front end, smart contracts, recherche et design, encadré par la faculté et évalué lors d'une revue de mi-parcours en décembre.",
        ],
      },
      {
        title: "Modèle de gouvernance",
        body: [
          "Un conseil médical pour les décisions cliniques, un multisig 2 sur 3 pour la trésorerie, et des comptes annuels rapprochés de la chaîne. Rien de tout cela n'existe formellement : c'est la conception.",
        ],
      },
      {
        title: "Statut juridique",
        body: [
          "Aucune personne morale à ce jour. La prochaine étape est de choisir entre une association grecque, une fondation française, ou un porteur fiscal existant capable de détenir les fonds à court terme.",
        ],
      },
    ],
    cta: {
      title: "Les questions sans réponse",
      body: "La FAQ rassemble les plus fréquentes, y compris les gênantes.",
      primary: { label: "Lire la FAQ", href: "/faq" },
      secondary: { label: "Nos actualités", href: "/news" },
    },
  },

  faq: {
    eyebrow: "FAQ",
    title: "Les questions qu'on nous pose vraiment.",
    intro:
      "S'il en manque une, écrivez à hello@hems-chalkidiki.org et nous l'ajouterons.",
    groups: [
      {
        title: "Le service",
        items: [
          {
            q: "Le service fonctionne-t-il aujourd'hui ?",
            a: "Non. C'est une proposition avec un budget, un modèle de gouvernance et un prototype de don. Aucun appareil n'a été acheté et aucun patient n'a été transporté.",
          },
          {
            q: "Les patients paieront-ils ?",
            a: "Non. Le service est conçu pour être gratuit au moment du besoin, financé par des dons.",
          },
          {
            q: "Remplace-t-il le service public d'ambulances ?",
            a: "Non. Il supprime le transfert long vers Thessalonique, et peut être appelé directement par un médecin ou un centre de santé.",
          },
        ],
      },
      {
        title: "Les dons",
        items: [
          {
            q: "Pourquoi pas de carte ni de PayPal ?",
            a: "Un paiement par carte exige une association constituée et un compte marchand. L'association n'existe pas encore, donc aucun processeur de cartes ne peut être utilisé légalement.",
          },
          {
            q: "Quels actifs acceptez-vous ?",
            a: "ETH et USDC sur le réseau Base, à partir de 0,001 ETH ou environ 5 €.",
          },
          {
            q: "Puis-je donner chaque mois ?",
            a: "Oui, sous forme d'engagement et non de prélèvement automatique. Un portefeuille crypto approuve chaque transfert séparément ; cette démonstration ne programme aucun paiement et ne déplace aucun fonds.",
          },
          {
            q: "Dois-je fournir une adresse e-mail ?",
            a: "Non. L'adresse e-mail est facultative et demandée uniquement pour recevoir un reçu. Le formulaire de démonstration ne l'enregistre ni ne l'envoie.",
          },
          {
            q: "Puis-je être remboursé ?",
            a: "Non. Les transferts crypto sont irréversibles une fois confirmés. Envoyez un petit montant d'abord si vous hésitez.",
          },
        ],
      },
      {
        title: "Transparence",
        items: [
          {
            q: "Comment vérifier l'usage des fonds ?",
            a: "L'adresse de trésorerie et chaque transaction sont publiées sur la page de transparence, rapprochées des comptes annuels.",
          },
          {
            q: "Qui contrôle la trésorerie ?",
            a: "Un multisig 2 sur 3 : le responsable du projet, le conseil médical et un trésorier indépendant. Personne ne peut déplacer des fonds seul.",
          },
        ],
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Écrivez-nous.",
    intro:
      "Pour les partenariats, la presse, ou une question sur le budget. Nous répondons en anglais, en français et en grec.",
    form: {
      name: "Nom",
      email: "E-mail",
      subject: "Sujet",
      message: "Message",
      submit: "Envoyer",
      note: "Formulaire de démonstration — rien n'est envoyé pour l'instant. Écrivez à hello@hems-chalkidiki.org en attendant.",
    },
    emails: [
      { label: "Général", address: "hello@hems-chalkidiki.org" },
      { label: "Partenariats", address: "partners@hems-chalkidiki.org" },
      { label: "Confidentialité", address: "privacy@hems-chalkidiki.org" },
    ],
  },

  news: {
    eyebrow: "Actualités",
    navLabel: "Actualités",
    title: "Ce que nous avons fait, appris, et ce qui vient.",
    intro:
      "Des notes courtes et datées. Pas de communiqués — juste ce qui a changé ces dernières semaines.",
    categories: {
      all: "Tout",
      field: "Terrain",
      governance: "Gouvernance",
      technology: "Technologie",
      funding: "Financement",
    },
    readMore: "Lire la note",
    back: "← Toutes les actualités",
    related: "À lire aussi",
    previous: "Précédent",
    next: "Suivant",
    published: "Publié le",
    author: "Équipe du projet HEMS Chalkidiki",
    readingTime: "min de lecture",
    empty: "Rien de publié dans cette catégorie pour l'instant.",
    share: "Copier le lien de l'article",
    copied: "Lien copié",
    copyError: "Échec de la copie — utilisez la barre d'adresse.",
    feedsTitle: "Suivez le projet sans traceur.",
    feedsBody:
      "Utilisez le flux RSS ou JSON dans votre lecteur. Les deux reprennent les mêmes actualités datées que cette page.",
    rssFeed: "Flux RSS",
    jsonFeed: "Flux JSON",
    subscribeTitle: "Actualités occasionnelles par e-mail",
    subscribeBody: "Un aperçu du futur formulaire d'abonnement aux grandes étapes du projet.",
    subscribeLabel: "Adresse e-mail",
    subscribeButton: "S'abonner",
    subscribeNote: "Démonstration uniquement — aucune adresse n'est enregistrée ni envoyée.",
    subscribeDone: "Démo terminée — rien n'a été enregistré ni envoyé.",
  },
};
