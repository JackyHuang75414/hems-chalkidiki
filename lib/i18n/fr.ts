import type { Dictionary } from "./en";

export const fr: Dictionary = {
  meta: {
    title: "HEMS Chalkidiki — service médical aérien pour la presqu'île de Chalcidique",
    description:
      "Un service d'ambulance hélicoptère à but non lucratif pour la Chalcidique, en Grèce : deux H145 médicalisés, un équipage 24/7 et un budget transparent financé en crypto.",
  },
  nav: {
    gap: "Le constat",
    plan: "Le plan",
    whyCrypto: "Pourquoi la crypto",
    ledger: "Registre",
    donate: "Faire un don",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
  },
  hero: {
    eyebrow: "HEMS à but non lucratif · Chalcidique, Grèce",
    titleLead: "Le centre de traumatologie le plus proche est à",
    titleEmphasis: "deux heures de route",
    titleTail: ".",
    body: "Deux hélicoptères médicalisés pour une presqu'île de 110 000 habitants et un million de visiteurs l'été — gratuit pour le patient, vingt-quatre heures sur vingt-quatre, financé et justifié publiquement.",
    ctaPrimary: "Financer un vol",
    ctaSecondary: "Voir le registre public",
    stats: [
      { value: "10 %", label: "des habitants sont à moins de 10 minutes d'un hôpital" },
      { value: "30–45 min", label: "de délai d'intervention par la route — avant les bouchons d'été" },
      { value: "130 km", label: "de Sithonia au centre de traumatologie le plus proche" },
      { value: "1,98 M€", label: "de budget de fonctionnement annuel, solution à deux appareils" },
    ],
  },
  trustBand: {
    statement:
      "Pas de banque. Pas d'intermédiaire de paiement. Chaque don arrive sur une adresse de trésorerie que chacun peut lire.",
    items: [
      { k: "Canal", v: "Crypto" },
      { k: "Réseau", v: "Base" },
      { k: "Registre", v: "Public" },
    ],
  },
  gap: {
    eyebrow: "01 — Le constat",
    title: "Trois presqu'îles. Un hôpital. Aucune ambulance aérienne.",
    quote: "« En août, la route côtière transforme trente minutes en quatre-vingt-dix. »",
    quoteSource: "Délai routier, saison estivale",
    paragraphs: [
      "2 918 km², et un seul hôpital public. Les trois doigts de la Chalcidique — Kassandra, Sithonia et Athos — sont séparés par des montagnes et reliés par des routes qui se réduisent à une voie. Polygyros est le seul hôpital public ; un traumatisme grave est stabilisé dans un centre de santé puis transporté à Thessalonique, à plus de 130 kilomètres de la côte sud.",
      "En été, la population de la presqu'île fait plus que doubler. Des délais de 30 à 45 minutes dépassent les quatre-vingt-dix minutes lorsque la route côtière sature. Les hélicoptères existants sont des appareils de lutte contre les incendies, rééquipés à la demande — et en août, ils sont requis sur les forêts.",
      "Le secours aérien fonctionne déjà ainsi partout en Europe, de la DRF allemande aux air ambulances du NHS. Le modèle est éprouvé ; ce qui manque à la Chalcidique, ce sont les appareils, l'équipage et un moyen de les financer que les habitants peuvent vérifier.",
    ],
    facts: [
      {
        value: "1",
        label: "hôpital public",
        body: "Polygyros est le seul hôpital public sur 2 918 km². Tous les autres cas sont stabilisés en centre de santé puis conduits à Thessalonique.",
      },
      {
        value: "1,0 M",
        label: "visiteurs saisonniers",
        body: "Entre mai et octobre, la population de la presqu'île fait plus que doubler. Des routes calmes en mars saturent en août.",
      },
      {
        value: "0",
        label: "ambulance aérienne dédiée",
        body: "Les hélicoptères existants sont des appareils de lutte contre les incendies, rééquipés à la demande — et l'été, ils combattent les feux.",
      },
    ],
    figureCaption:
      "Karidi, Sithonia — une seule route pour entrer, une seule pour sortir, 90 minutes d'un centre de traumatologie.",
    figureTag: "Chalcidique, Grèce",
  },
  plan: {
    eyebrow: "02 — Le plan",
    title: "Un service 24/7, géré comme une petite compagnie aérienne.",
    body: "Deux Airbus H145 en configuration médicalisée, basés à Néa Moudaniá. Trois équipages tournants maintiennent en permanence un appareil en alerte immédiate. Le déclenchement est direct : un médecin ou un secouriste appelle, un médecin de garde trie, l'appareil décolle.",
    steps: [
      {
        n: "01",
        title: "Appel",
        body: "Un médecin local, un centre de santé ou un secouriste appelle directement la ligne HEMS — sans attendre la file des ambulances publiques.",
      },
      {
        n: "02",
        title: "Triage",
        body: "Un médecin de garde confirme l'urgence vitale et le fait que le transport aérien bat réellement la route.",
      },
      {
        n: "03",
        title: "Décollage",
        body: "Le H145 quitte Néa Moudaniá avec un médecin et un paramédical à bord. Presque toute la presqu'île est à moins de 15 minutes de vol.",
      },
      {
        n: "04",
        title: "Transfert",
        body: "Le patient est remis à un centre de traumatologie de Thessalonique — ou à Polygyros lorsque le temps de vol joue contre nous.",
      },
    ],
    specs: [
      { k: "Appareils", v: "2 × Airbus H145", d: "Intérieur médicalisé, 241 km/h, legs de 15 minutes." },
      { k: "Équipage", v: "13 personnes", d: "2 pilotes · 3 médecins · 4 secouristes · 3 mécaniciens · 1 administratif." },
      { k: "Base", v: "Néa Moudaniá", d: "Hangar, entrepôt et logements d'équipage sur un aérodrome existant." },
    ],
    figcaption:
      "H145 en configuration HEMS — l'appareil de la DRF, de la Rega et de la plupart des opérateurs européens.",
  },
  costs: {
    eyebrow: "03 — Ce que cela coûte",
    title: "Chaque euro est budgété, jusqu'à la minute de vol.",
    body: "Le besoin sur cinq ans est de 45,8 M€ — un programme d'investissement unique, puis cinq ans d'exploitation. Les coûts d'exploitation se répètent : ce sont eux que les dons doivent couvrir chaque année. L'investissement est levé séparément, auprès de fondations et de grands donateurs.",
    capital: { kicker: "Investissement, unique", note: "Deux H145 neufs" },
    operations: { kicker: "Exploitation, par an", note: "1 095 missions · 273,75 heures de vol" },
    footnote:
      "Chiffres issus de l'étude budgétaire 2024/25 pour une solution à deux H145. Une solution à un appareil coûte 1,32 M€ par an et 12,9 M€ d'investissement. Le coût d'une heure de vol est de 835 €, soit exactement ce qu'un donateur achète à ce niveau.",
  },
  budget: {
    capex: [
      "Appareils — 2 × Airbus H145, configuration médicalisée",
      "Bâtiments — hangar, entrepôt, logements d'équipage",
      "Réserves — imprévus d'exploitation, grande visite",
      "Sol et communications — terrain, fibre, satellite",
    ],
    opex: [
      "Équipages et personnel — 2 pilotes, 3 médecins, 4 secouristes, 3 mécaniciens, 1 administratif",
      "Assurance — cellule et immobilier",
      "Exploitation des vols — 273,75 heures à 835 €/h",
      "Consommables médicaux et médicaments",
      "Communication et collecte",
    ],
  },
  whyCrypto: {
    eyebrow: "04 — Pourquoi uniquement la crypto",
    title: "Les rails bancaires exigent une société. Nous avons d'abord besoin de confiance.",
    body: "Accepter la carte suppose une association constituée, un enregistrement caritatif et un compte marchand. La crypto permet à un don d'atteindre le service avant tout cela — et surtout, permet à chaque habitant de vérifier où il est allé.",
    items: [
      {
        k: "La contrainte",
        title: "Pas de compte marchand, pas de paiement par carte",
        body: "Un don par carte ou PayPal exige une personne morale, un enregistrement caritatif et un compte marchand, selon les règles grecques et européennes. Cette étape juridique est encore devant nous : aucun prestataire carte ne peut être utilisé aujourd'hui.",
      },
      {
        k: "La conséquence",
        title: "Les dons arrivent directement en trésorerie",
        body: "La crypto permet au donateur d'envoyer de la valeur directement à une adresse de trésorerie publique, sans banque au milieu, sans société pour tenir le compte et sans que quiconque prenne un pourcentage.",
      },
      {
        k: "Le bénéfice",
        title: "Chaque euro est vérifiable publiquement",
        body: "Parce que le canal est public, l'enregistrement l'est aussi. L'adresse de trésorerie, chaque don entrant et chaque paiement sortant sont lisibles par tous — y compris par les habitants qui n'ont guère de raisons de croire une institution.",
      },
    ],
  },
  ledgerSection: {
    eyebrow: "05 — Le registre",
    title: "Ici, la confiance ne s'affirme pas. Elle se vérifie.",
    body: "Chaque don est une transaction que chacun peut inspecter. L'adresse de trésorerie est publique, le registre est public, et les comptes annuels sont rapprochés ligne par ligne de ce que dit la chaîne.",
    cta: "Ouvrir la page de transparence",
    table: { date: "Date", amount: "Montant", from: "De", note: "Objet" },
    treasury: "Trésorerie",
    raised: "Collecté",
    sample: "Données d'exemple pour la maquette — pas un contrat réel.",
  },
  donateSection: {
    eyebrow: "06 — Faire un don",
    title: "Donnez à l'échelle d'une mission — ou d'un mouvement.",
    body: "Les petits dons réguliers couvrent l'exploitation ; les fondations et grands donateurs couvrent les appareils. Les deux sont nécessaires, les deux sont reçus, et les deux arrivent dans la même trésorerie publique.",
    rows: [
      { k: "Actifs", v: "ETH et USDC sur Base" },
      { k: "Minimum", v: "0,001 ETH, soit 5 € environ" },
      { k: "Reçu", v: "certificat ERC-721 on-chain" },
    ],
    cta: "Choisir un montant",
    tiers: [
      {
        amount: 100,
        name: "La médication d'une mission",
        body: "Chaque intervention emporte environ 100 € de médicaments et de consommables à usage unique. Couvrez-en une.",
      },
      {
        amount: 210,
        name: "Le vol lui-même",
        body: "Quinze minutes de coût d'exploitation d'un H145 — le trajet moyen d'un bout à l'autre de la presqu'île.",
      },
      {
        amount: 835,
        name: "Une heure de vol",
        body: "Carburant, maintenance et coût direct d'exploitation. Une heure complète en l'air, payée.",
      },
    ],
    otherName: "Un autre montant",
    otherBody: "Chaque montant est utile. Le don mensuel est ce qui maintient un appareil en alerte.",
  },
  accountability: {
    eyebrow: "07 — Redevabilité",
    title: "Conçu pour que la confiance se vérifie, pas pour qu'elle se promette.",
    body: "Deux risques dominent la collecte publique en Grèce : l'opacité et les promesses excessives. Ce service est construit sur l'inverse — une surveillance médicale, une trésorerie publique et des reçus qu'un donateur peut vérifier sans nous demander.",
    items: [
      {
        title: "Conseil médical indépendant",
        body: "Un conseil de médecins supervise chaque décision de déclenchement, au regard du besoin clinique et de l'usage des moyens.",
      },
      {
        title: "Trésorerie publique",
        body: "Une seule adresse reçoit tous les dons et paie toutes les factures. Aucun compte privé, aucun portefeuille intermédiaire.",
      },
      {
        title: "Comptes publiés",
        body: "Comptes annuels, coût par mission et soldes de réserve, rapprochés du registre on-chain.",
      },
      {
        title: "Confidentialité par défaut",
        body: "Aucune donnée au-delà d'un reçu. Pas de pixel publicitaire, pas de traceur, pas de revente — le RGPD dès la première ligne de code.",
      },
    ],
  },
  closing: {
    eyebrow: "La première année",
    title: "1,98 M€ maintiennent deux hélicoptères prêts, toute l'année.",
    body: "C'est le budget de fonctionnement d'un service à deux appareils : équipages, carburant, maintenance, assurance et fournitures médicales. Il est levé par de petits dons, des donateurs mensuels et les visiteurs de l'été — les personnes que ce service protège.",
    ctaPrimary: "Faire un don",
    ctaSecondary: "Voir le budget",
  },
  footer: {
    blurb:
      "Un projet de service d'ambulance hélicoptère à but non lucratif pour la presqu'île de Chalcidique, dans le nord de la Grèce. Gratuit pour les patients, financé entièrement en crypto, justifié publiquement.",
    note: "Projet étudiant · EFREI Paris · M2 Engineering 2026/27",
    copyright: "© 2026 HEMS Chalkidiki. Initiative à but non lucratif, Chalcidique, Grèce.",
    credits: "Crédits photo",
    demo: "Maquette — aucun fonds n'est sollicité",
    columns: [
      {
        title: "Le service",
        links: [
          { label: "Le constat", href: "/#gap" },
          { label: "Le plan", href: "/#plan" },
          { label: "Pourquoi la crypto", href: "/#why-crypto" },
          { label: "Ce que cela coûte", href: "/#costs" },
        ],
      },
      {
        title: "Transparence",
        links: [
          { label: "Registre public", href: "/transparency" },
          { label: "Adresse de trésorerie", href: "/transparency#treasury" },
          { label: "Budget réel", href: "/transparency#budget" },
          { label: "Documents", href: "/transparency#documents" },
        ],
      },
      {
        title: "Soutenir",
        links: [
          { label: "Faire un don", href: "/donate" },
          { label: "Don mensuel", href: "/donate" },
          { label: "Devenir partenaire", href: "/donate#partner" },
          { label: "Mentions légales", href: "/legal" },
        ],
      },
    ],
  },
  donatePage: {
    metaTitle: "Faire un don",
    metaDescription:
      "Financez le budget de fonctionnement de HEMS Chalkidiki en ETH ou USDC sur Base. Chaque don est inscrit dans un registre public.",
    back: "← Retour à la mission",
    eyebrow: "Faire un don · crypto uniquement",
    title: "Financez une mission, pas un intermédiaire.",
    intro:
      "Nous ne pouvons pas encore accepter la carte ni PayPal : cela exige une association constituée et un compte marchand. La crypto atteint le service dès maintenant et place chaque euro sur un registre public que les habitants peuvent auditer eux-mêmes.",
    whereItGoes: "Où va l'argent",
    perYear: "budget de fonctionnement, par an",
    treasuryLabel: "Trésorerie",
    treasuryRows: { network: "Réseau", assets: "Actifs", status: "Statut" },
    notDeployed: "démo — non déployé",
    testnetActive: "Base Sepolia · réseau de test",
    testnetSetup: "mode configuration · contrat non configuré",
    seeEvery: "Voir chaque transaction",
    partnerTitle: "Devenir partenaire",
    partnerBodyA:
      "Fondations, opérateurs d'hélicoptères et entreprises régionales : le programme d'investissement est levé séparément de l'exploitation. Écrivez à",
    form: {
      giving: "Don",
      once: "Ponctuel",
      monthly: "Mensuel",
      monthlyHint:
        "Le don mensuel est un engagement, pas un prélèvement automatique : votre portefeuille doit approuver chaque transfert.",
      amount: "Montant",
      other: "Autre",
      customLabel: "Montant en euros",
      amountHint:
        "100 € couvrent la médication d'une mission. 210 € couvrent ses quinze minutes de vol. 835 € couvrent une heure de vol complète.",
      asset: "Actif",
      assets: {
        USDC: "stable, 1:1 avec le dollar",
        ETH: "volatil, converti à l'arrivée",
      },
      nameLabel: "Nom ou pseudonyme (facultatif)",
      namePlaceholder: "Pour le reçu",
      receiptOptIn: "Recevoir un reçu de don par e-mail (facultatif)",
      receiptNote: "Dans cette démonstration, aucune adresse e-mail n'est enregistrée ni envoyée.",
      emailLabel: "E-mail pour le reçu",
      consent:
        "Je comprends que les transferts crypto sont irréversibles et qu'aucun paiement par carte ou PayPal n'est accepté à ce stade.",
      continue: "Continuer avec",
      perMonth: "/ mois",
      testMode: "Mode test — aucun portefeuille n'est ouvert et aucun fonds ne circule.",
      reviewKicker: "Étape 2 sur 2 — envoyer",
      reviewTitle: "Envoyez {amount} {asset} sur Base Sepolia",
      reviewBody:
        "Confirmez le don dans le portefeuille du navigateur. Le contrat transfère la totalité des cryptoactifs à la trésorerie ci-dessous. Un don de {eur} € utilise la conversion indicative affichée ; aucune valeur en euros n'est inscrite on-chain.",
      amountLabel: "Montant",
      networkLabel: "Réseau",
      treasuryLabel: "Trésorerie",
      copy: "Copier l'adresse",
      copied: "Adresse copiée",
      sent: "J'ai envoyé",
      warning:
        "Les transferts crypto sont irréversibles. Envoyez uniquement sur le réseau Base — des fonds envoyés sur une autre chaîne ne peuvent pas être récupérés. Dans cette maquette, l'adresse est fictive.",
      change: "← Changer le montant ou l'actif",
      doneKicker: "Mode test",
      doneTitle: "Merci — aucun fonds n'a été déplacé.",
      doneBody:
        "L'interface a simulé un don de {eur} €{freq} en {asset}. Dans la version réelle, cette étape ouvrirait un portefeuille et le transfert apparaîtrait dans le registre public en un bloc.",
      doneReceipt:
        "Dans une version en production, votre reçu serait envoyé après confirmation de la transaction. Cette démo n'a ni enregistré ni envoyé votre adresse.",
      donePerMonth: " par mois",
      doneOnce: " ponctuel",
      reference: "Référence",
      backToForm: "Revenir au formulaire",
      chain: {
        testnetMode:
          "Réseau de test Base Sepolia — utilisez uniquement des actifs de test sans valeur. N'envoyez jamais de fonds du réseau principal.",
        connect: "Connecter le portefeuille du navigateur",
        connecting: "Connexion…",
        disconnect: "Déconnecter",
        wrongNetwork: "Mauvais réseau. Passez à Base Sepolia avant de continuer.",
        switchNetwork: "Passer à Base Sepolia",
        switching: "Changement de réseau…",
        noWallet:
          "Aucun portefeuille compatible n'a été trouvé. Installez ou activez une extension pour utiliser le réseau de test.",
        approve: "Autoriser l'USDC avec le portefeuille",
        send: "Envoyer le don de test avec le portefeuille",
        approving: "Autorisation USDC envoyée. En attente de confirmation…",
        approved:
          "La dépense d'USDC est autorisée. Le don nécessite une confirmation séparée dans le portefeuille.",
        usdcSteps:
          "L'USDC nécessite deux confirmations distinctes : l'autorisation de dépense, puis le don.",
        confirming: "Don envoyé. En attente d'une confirmation…",
        viewPending: "Voir la transaction en attente",
        rejected: "La demande a été annulée dans le portefeuille. Rien n'a été envoyé.",
        error:
          "La transaction n'a pas pu être envoyée. Vérifiez le portefeuille, le solde de test et le réseau, puis réessayez.",
        reverted: "La transaction a échoué on-chain. Aucun don n'a été enregistré.",
        confirmedKicker: "Base Sepolia · confirmé",
        confirmedTitle: "Don de test confirmé on-chain.",
        confirmedBody:
          "{amount} {asset} a été enregistré par le contrat de don. Seuls des actifs de test ont été utilisés ; aucun fonds réel n'a été déplacé.",
        hash: "Hash de transaction",
        viewBasescan: "Voir sur BaseScan",
        viewLedger: "Voir le registre public",
        another: "Faire un autre don de test",
        rateHint:
          "Conversion indicative pour la démo : 1 ETH = 2 750 € et 1 USDC = 1 €. Aucun oracle de prix n'est utilisé.",
      },
    },
  },
  transparencyPage: {
    metaTitle: "Registre public",
    metaDescription:
      "Chaque don, chaque paiement et chaque ligne budgétaire du projet HEMS Chalkidiki, publiés et rapprochés de la chaîne.",
    eyebrow: "Registre public",
    title: "Rien ici n'est une promesse. C'est un enregistrement.",
    intro:
      "La collecte publique en Grèce souffre d'un problème de crédibilité, et elle se regagne ligne par ligne. Chaque don, chaque paiement et chaque ligne budgétaire de ce projet est publié ici — et rapproché de ce que dit la chaîne.",
    ctaTreasury: "Adresse de trésorerie",
    ctaDonate: "Faire un don en crypto",
    figcaption: "Le projet est financé publiquement, ou il ne l'est pas.",
    stats: {
      raised: "Collecté à ce jour",
      donors: "Donateurs",
      target: "Objectif annuel",
      toProgramme: "Vers le programme",
    },
    treasury: {
      eyebrow: "01 — Trésorerie",
      title: "Une adresse. Trois signataires. Aucun portefeuille discrétionnaire.",
      rows: {
        address: "Adresse",
        network: "Réseau",
        assets: "Actifs acceptés",
        control: "Contrôle",
        status: "Statut",
      },
      raised: "Collecté",
      progress: "{pct} % de l'objectif annuel d'exploitation",
      paidOut: "Décaissé",
      paidOutBody:
        "Exploitation des vols, médicaments et communication. Chaque paiement est lié à une facture.",
    },
    ledger: {
      eyebrow: "02 — Registre",
      title: "Chaque don, dans l'ordre.",
      note: "Lignes d'exemple de la maquette. En production, chaque ligne renvoie à la transaction sur Basescan et est écrite par un indexeur, pas à la main.",
      headers: ["Date", "Montant", "De", "Objet", "Transaction"],
      purposes: {
        ops: "Exploitation des vols",
        monthly: "Don mensuel",
        medication: "Médication d'une mission",
        general: "Fonds général",
        hour: "Une heure de vol",
      },
    },
    live: {
      treasuryTitle: "Une trésorerie de test. Chaque don est vérifiable.",
      network: "Réseau de test Base Sepolia",
      status: "Testnet actif · actifs sans valeur",
      control: "Trésorerie de test — à vérifier sur BaseScan",
      statsDonations: "Dons de test on-chain",
      statsDonors: "Donateurs uniques",
      statsNetwork: "Réseau",
      statsMode: "Mode",
      modeValue: "Actifs de test uniquement",
      note:
        "Événements DonationReceived réels du contrat Base Sepolia. Chaque ligne renvoie à BaseScan ; aucune ligne d'exemple n'est mélangée à ces résultats.",
      empty:
        "Ce contrat n'a encore émis aucun événement de don. Effectuez un don de test, puis revenez sur cette page.",
      unavailable:
        "Le registre réel ne peut pas être chargé. Vérifiez le RPC Base Sepolia et HEMS_DEPLOYMENT_BLOCK. Aucune donnée d'exemple n'a remplacé les résultats réels.",
      sampleTitle: "Données d'exemple — hors chaîne",
      sampleNote:
        "Ces lignes de démonstration sont présentées séparément pour vérifier la mise en page. Elles sont exclues de tous les totaux du testnet.",
      donationContract: "Contrat de don",
      viewContract: "Voir le contrat sur BaseScan",
      totals: "Actifs de test transférés",
    },
    budget: {
      eyebrow: "03 — Budget contre réalité",
      title: "Ce que nous avions prévu, ce que nous avons dépensé.",
      body: "Coûts annuels d'exploitation budgétés à 1 975 229 €, contre les sommes réellement engagées pendant la période de démonstration. L'écart est la partie honnête : ce projet n'a pas encore volé.",
      labels: {
        crew: "Équipages et personnel",
        insurance: "Assurance",
        flight: "Exploitation des vols",
        medical: "Consommables médicaux",
        outreach: "Communication",
      },
      footnote:
        "Barre foncée : budget annuel. Barre bleue : engagé à ce jour. Rapprochement mensuel avec le relevé de trésorerie.",
    },
    documents: {
      eyebrow: "04 — Documents",
      title: "Les papiers, à découvert.",
      footnote:
        "Les documents marqués « projet » sont publiés pour relecture avant constitution. Rien sur cette page n'est un conseil juridique, et l'association n'existe pas encore comme personne morale.",
      items: [
        { name: "Statuts de l'association", status: "Projet — forme juridique à définir" },
        { name: "Charte du conseil médical", status: "Projet" },
        { name: "Politique de collecte", status: "Publié" },
        { name: "Comptes annuels 2026", status: "Premier exercice à la constitution" },
        { name: "Audit indépendant", status: "Prévu — première année" },
        { name: "Notice de confidentialité (RGPD)", status: "Publiée" },
      ],
    },
  },
  legalPage: {
    metaTitle: "Mentions légales et conformité",
    metaDescription:
      "Confidentialité, conditions de don, politique de collecte, informations sur les crypto-actifs, mentions légales et crédits photo de HEMS Chalkidiki.",
    eyebrow: "Mentions légales et conformité",
    title: "La conformité fait partie du produit, pas d'une page ajoutée à la fin.",
    intro:
      "Le texte ci-dessous est un projet de travail, destiné à être relu par un juriste avant tout don réel. Il couvre les documents qu'un donateur européen attend : confidentialité, conditions de don, politique de collecte, informations sur les crypto-actifs et mentions légales.",
    sectionsLabel: "Sections",
    creditsTitle: "Crédits photo",
    creditsIntro:
      "Les photographies sont utilisées sous licences Creative Commons via Wikimedia Commons. Le projet remercie les photographes.",
    draftNote:
      "Statut : forme juridique, autorisation grecque de collecte, seuils AML et analyse MiCA encore ouverts. Voir les notes de recherche avant publication.",
    sections: [
      {
        id: "privacy",
        title: "Confidentialité (RGPD)",
        body: [
          "Nous collectons le minimum nécessaire à l'émission d'un reçu, uniquement lorsque le donateur en demande un : un nom ou pseudonyme facultatif, une adresse e-mail, le montant, la date et le hash de la transaction. Une adresse de portefeuille est publique par nature et n'est jamais reliée à une identité sans consentement.",
          "Les données des donateurs sont conservées pendant la durée exigée par la loi fiscale et caritative, puis supprimées. Vous pouvez demander une copie ou la suppression à tout moment en écrivant à privacy@hems-chalkidiki.org.",
          "Ce site ne dépose aucun cookie publicitaire ou analytique et ne charge aucun traceur tiers. Les interactions de portefeuille ont lieu dans le portefeuille du donateur, pas sur ce serveur.",
        ],
      },
      {
        id: "terms",
        title: "Conditions de don",
        body: [
          "Les dons sont des libéralités volontaires à une initiative à but non lucratif. Ils ne sont ni des investissements, ni des prêts, ni des achats, et ne confèrent aucun droit de propriété, de gouvernance ou de rendement financier.",
          "Seuls les crypto-actifs sont acceptés à ce stade. Les paiements par carte, SEPA et PayPal sont impossibles car le projet n'est pas encore une personne morale disposant d'un compte marchand ; toute page les proposant serait trompeuse.",
          "Les transferts crypto sont irréversibles. Une fois confirmé on-chain, un don ne peut être remboursé, annulé ni rappelé — y compris s'il a été envoyé sur le mauvais réseau. Les donateurs sont invités à vérifier le réseau (Base) et l'adresse de trésorerie avant d'envoyer.",
          "Lorsqu'un don donne lieu à un certificat numérique, ce certificat est un remerciement, non un titre financier. Sa valeur de revente n'est pas garantie.",
        ],
      },
      {
        id: "fundraising",
        title: "Politique de collecte",
        body: [
          "Les fonds sont affectés au programme HEMS Chalkidiki : appareils, base, équipages, exploitation et réserve prévue par le plan d'exploitation.",
          "Une seule adresse de trésorerie reçoit tous les dons et paie toutes les factures. Aucune commission n'est versée à des intermédiaires, et aucun don ne transite par un portefeuille privé.",
          "L'organisation publie un compte annuel de produits et charges, rapproché ligne par ligne du registre on-chain, ainsi que le nombre de missions effectuées et le coût par mission.",
        ],
      },
      {
        id: "crypto",
        title: "Informations sur les crypto-actifs",
        body: [
          "Les dons peuvent être effectués en ETH ou USDC sur le réseau Base. Les montants en euros affichés sont indicatifs et convertis au taux observé lors de l'enregistrement du transfert.",
          "Les crypto-actifs sont volatils. La valeur en euros d'un don peut baisser entre l'envoi et la conversion par la trésorerie ; le programme ne spécule pas et convertit les fonds reçus selon un calendrier défini.",
          "Ce projet ne fournit ni garde, ni échange, ni service de transfert à des tiers, et ne propose pas de crypto-actifs au public à des fins d'investissement. Les donateurs agissent de leur propre initiative et devraient solliciter un avis fiscal indépendant dans leur juridiction.",
        ],
      },
      {
        id: "imprint",
        title: "Mentions légales",
        body: [
          "HEMS Chalkidiki — initiative à but non lucratif, Chalcidique, Macédoine centrale, Grèce.",
          "Ce site est un projet étudiant développé à EFREI Paris dans le cadre du M2 Engineering Project 2026/27. Ce n'est pas encore le site d'une personne morale constituée, l'adresse de trésorerie est fictive, et aucun don n'est actuellement sollicité ni accepté.",
          "Contact : hello@hems-chalkidiki.org",
        ],
      },
    ],
  },
};
