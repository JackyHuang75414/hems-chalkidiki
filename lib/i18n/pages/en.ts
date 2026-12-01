export type StandardPage = {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  stats?: { value: string; label: string }[];
  steps?: { n: string; title: string; body: string }[];
  cardsTitle?: string;
  cards?: { title: string; body: string }[];
  sections: { title: string; body: string[] }[];
  cta: {
    title: string;
    body: string;
    primary: { label: string; href: string };
    secondary?: { label: string; href: string };
  };
};

export const enPages = {
  mission: {
    eyebrow: "The mission",
    title: "A peninsula needs an aircraft, not another plan.",
    intro:
      "Chalkidiki has one public hospital for 2,918 square kilometres. A helicopter does not repair a health system — it removes the ninety minutes that decide a trauma outcome.",
    image: "/photos/coast-klimataria.jpg",
    imageAlt: "A quiet beach on the Sithonia coast",
    stats: [
      { value: "2,918 km²", label: "service area" },
      { value: "1", label: "public hospital" },
      { value: "130 km", label: "to the trauma centre" },
      { value: "15 min", label: "average flight leg" },
    ],
    sections: [
      {
        title: "The geography",
        body: [
          "Kassandra, Sithonia and Athos are separated by mountains and linked by roads that narrow to a single lane. In August the coast road turns thirty minutes into ninety.",
          "The hospitals that can treat severe trauma are all in Thessaloniki, more than 130 kilometres from the southern coast.",
        ],
      },
      {
        title: "Who the service is for",
        body: [
          "Residents first: 105,908 people, many of them more than forty minutes from an emergency department. Visitors second: around one million arrivals between May and October, when the road network is at its worst.",
        ],
      },
    ],
    cardsTitle: "What this is not",
    cards: [
      {
        title: "Not a replacement for local EMS",
        body: "Health centres and road ambulances keep doing their job. HEMS removes the long transfer, not the first response.",
      },
      {
        title: "Not a private clinic",
        body: "No patient receives an invoice. The service is free at the point of need, and funded by donors who can check the accounts.",
      },
      {
        title: "Not a promise",
        body: "This is a proposal with a budget, a governance model and a public ledger — not a service that already flies.",
      },
    ],
    cta: {
      title: "See how a mission would run",
      body: "From the call to the handover, with clinical oversight at every step.",
      primary: { label: "How it works", href: "/how-it-works" },
      secondary: { label: "Fund a flight", href: "/donate" },
    },
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "Call, triage, launch, handover.",
    intro:
      "The service is designed around one constraint: the patient is far from the hospital. Everything else — staffing, dispatch, maintenance — exists to shorten that distance safely.",
    image: "/photos/h145-hospital.jpg",
    imageAlt: "An H145 air ambulance on the apron outside a hospital",
    steps: [
      {
        n: "01",
        title: "Call",
        body: "A local doctor, health centre or first responder calls the HEMS line directly — no waiting for the public ambulance queue.",
      },
      {
        n: "02",
        title: "Triage",
        body: "A duty physician confirms the case is time-critical and that air transport genuinely beats the road.",
      },
      {
        n: "03",
        title: "Launch",
        body: "The aircraft lifts from Nea Moudania with a doctor and a paramedic aboard. Most of the peninsula is inside fifteen flight minutes.",
      },
      {
        n: "04",
        title: "Handover",
        body: "The patient is delivered to a Thessaloniki trauma centre, or to Polygyros when the flight time works against us.",
      },
    ],
    sections: [
      {
        title: "Clinical governance",
        body: [
          "A supervisory medical board reviews dispatch decisions for clinical need and resource use. The service stays privately organised so that a doctor can call it directly, but it reports into a medical structure.",
        ],
      },
      {
        title: "Safety and maintenance",
        body: [
          "Three rotating crews keep one aircraft on immediate readiness; the second covers maintenance and surge. Engineers work to the manufacturer's schedule, with a reserve line in the budget for overhaul and component replacement.",
        ],
      },
    ],
    cta: {
      title: "See the aircraft and the base",
      body: "Two H145s in medevac configuration, based at Nea Moudania.",
      primary: { label: "Aircraft & base", href: "/fleet" },
      secondary: { label: "Read the budget", href: "/transparency" },
    },
  },

  fleet: {
    eyebrow: "Aircraft & base",
    title: "Two H145s, one base, thirteen people.",
    intro:
      "The H145 is the European standard for helicopter emergency medical services: compact enough for mountain clearings, large enough for a full critical-care team.",
    image: "/photos/aircraft-parked.jpg",
    imageAlt: "An Airbus H145 parked on an apron",
    stats: [
      { value: "2 ×", label: "Airbus H145" },
      { value: "241 km/h", label: "cruise speed" },
      { value: "15 min", label: "typical leg" },
      { value: "13", label: "people on the team" },
    ],
    sections: [
      {
        title: "Why the H145",
        body: [
          "It is flown by DRF in Germany, by Rega in Switzerland and by most UK air ambulance charities. That matters for training, spare parts and medical interiors — the aircraft is boring, and boring is safe.",
        ],
      },
      {
        title: "Why Nea Moudania",
        body: [
          "The base sits roughly equidistant from the three peninsulas, on an existing airfield with hangar space and road access to Thessaloniki for maintenance and resupply.",
        ],
      },
    ],
    cards: [
      {
        title: "Medevac interior",
        body: "A stretcher system, monitoring, oxygen and a doctor's seat, configured for one critical patient at a time.",
      },
      {
        title: "Crew",
        body: "Two pilots, three doctors, four paramedics, three engineers and one administrator — a 24/7 rotation.",
      },
      {
        title: "Benchmark",
        body: "The operating model follows DRF and the UK charities rather than inventing a new one.",
      },
    ],
    cta: {
      title: "What does it cost to keep it ready?",
      body: "€1.98M a year for the two-aircraft plan, published line by line.",
      primary: { label: "See the budget", href: "/transparency" },
      secondary: { label: "Fund a flight hour", href: "/donate?amount=835" },
    },
  },

  crypto: {
    eyebrow: "Why crypto",
    title: "We cannot take a card. Here is why, and what we do instead.",
    intro:
      "Accepting card payments requires an incorporated non-profit, a charity registration and a merchant account. Until that exists, crypto is the only rail that lets a donation reach the service — and the only one that is publicly auditable.",
    image: "/photos/olive-grove.jpg",
    imageAlt: "Olive trees at sunrise",
    sections: [
      {
        title: "The legal constraint",
        body: [
          "A payment provider needs a legal person, a bank account and KYC compliance. The association is not incorporated yet, so no euro card processor can be used today. Any page offering cards would be misleading.",
        ],
      },
      {
        title: "What happens to a donation",
        body: [
          "Funds land in a 2-of-3 multisig treasury on Base. Every incoming transfer is visible on the public ledger, and every outgoing payment is linked to an invoice. Received ETH is converted on a defined schedule; USDC is held as-is.",
        ],
      },
    ],
    cardsTitle: "Before you send",
    cards: [
      {
        title: "USDC is the default",
        body: "One USDC is one dollar. If you want your gift to keep its value until it is spent, send USDC.",
      },
      {
        title: "ETH is volatile",
        body: "The euro value can move between sending and converting. The treasury records the value at the moment of arrival.",
      },
      {
        title: "Transfers are irreversible",
        body: "Send only on Base. A transfer on another network cannot be recovered, and there is no chargeback.",
      },
    ],
    cta: {
      title: "Ready to send?",
      body: "Pick an amount, choose an asset, copy the treasury address.",
      primary: { label: "Donate in crypto", href: "/donate" },
      secondary: { label: "Common questions", href: "/faq" },
    },
  },

  getInvolved: {
    eyebrow: "Get involved",
    title: "There is more than one way to help.",
    intro:
      "Money is the obvious contribution. Time, local knowledge and credibility matter just as much for a service that has to be trusted by the people it protects.",
    image: "/photos/dusk-vourvourou.jpg",
    imageAlt: "Evening light over Vourvourou bay",
    cards: [
      {
        title: "Volunteer",
        body: "Translation into Greek, community outreach, documentation, design. A few hours a month is enough.",
      },
      {
        title: "Corporate partner",
        body: "Regional businesses can fund a flight hour, sponsor equipment, or host a collection point during the season.",
      },
      {
        title: "Fundraise for us",
        body: "Run a local event and route the proceeds to the public treasury. We publish the ledger, so donors see exactly where it went.",
      },
    ],
    sections: [
      {
        title: "Foundations and major donors",
        body: [
          "The capital programme — aircraft, hangar, medical interiors — is raised separately from operations, with a different conversation and a longer horizon.",
        ],
      },
    ],
    cta: {
      title: "Talk to the team",
      body: "Tell us what you can offer and we will find the right place for it.",
      primary: { label: "Contact us", href: "/contact" },
      secondary: { label: "See the budget", href: "/transparency" },
    },
  },

  about: {
    eyebrow: "About",
    title: "Who is behind this, and what still has to happen.",
    intro:
      "This is a student engineering project at EFREI Paris, built on two earlier studies: a budget model for the service and a prototype crypto fundraising contract. It is a proposal, not an operating organisation.",
    image: "/photos/coast-karidi.jpg",
    imageAlt: "Karidi beach, Sithonia",
    sections: [
      {
        title: "The team",
        body: [
          "A five-person M2 group covering product, front end, smart contracts, research and design, mentored by the engineering faculty and reviewed at a mid-term board in December.",
        ],
      },
      {
        title: "Governance model",
        body: [
          "A supervisory medical board for clinical decisions, a 2-of-3 multisig for the treasury, and annual accounts reconciled against the chain. None of these exist formally yet — they are the design.",
        ],
      },
      {
        title: "Legal status",
        body: [
          "No legal entity yet. The next step is choosing between a Greek association, a French foundation, or an existing fiscal sponsor that can hold funds in the short term.",
        ],
      },
    ],
    cta: {
      title: "Questions we have not answered yet",
      body: "The FAQ collects the ones we get most often, including the uncomfortable ones.",
      primary: { label: "Read the FAQ", href: "/faq" },
      secondary: { label: "Our updates", href: "/news" },
    },
  },

  faq: {
    eyebrow: "FAQ",
    title: "The questions we actually get asked.",
    intro:
      "If something is missing, write to hello@hems-chalkidiki.org and we will add it.",
    groups: [
      {
        title: "The service",
        items: [
          {
            q: "Is this service operating today?",
            a: "No. It is a proposal with a budget, a governance model and a working donation prototype. No aircraft has been purchased and no patient has been flown.",
          },
          {
            q: "Will patients pay?",
            a: "No. The service is designed to be free at the point of need, funded by donations.",
          },
          {
            q: "Does it replace the public ambulance service?",
            a: "No. It removes the long transfer to Thessaloniki, and it can be called directly by a doctor or health centre.",
          },
        ],
      },
      {
        title: "Donations",
        items: [
          {
            q: "Why can I not pay by card or PayPal?",
            a: "Card payments need an incorporated non-profit and a merchant account. The association does not exist yet, so no card processor can legally be used.",
          },
          {
            q: "Which assets do you accept?",
            a: "ETH and USDC on the Base network, from 0.001 ETH or about €5.",
          },
          {
            q: "Can I give monthly?",
            a: "Yes, as a pledge rather than an automatic debit. Crypto wallets approve each transfer separately; this demonstration does not schedule payments or move funds.",
          },
          {
            q: "Do I have to provide an email address?",
            a: "No. An email address is optional and is requested only if you want a donation receipt. The demonstration form does not store or send it.",
          },
          {
            q: "Can I get a refund?",
            a: "No. Crypto transfers are irreversible once confirmed. Send a small amount first if you are unsure.",
          },
        ],
      },
      {
        title: "Transparency",
        items: [
          {
            q: "How do I check where the money went?",
            a: "The treasury address and every transaction are published on the transparency page, reconciled against the annual accounts.",
          },
          {
            q: "Who controls the treasury?",
            a: "A 2-of-3 multisig: the project lead, the medical board and an independent treasurer. No single person can move funds.",
          },
        ],
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Write to us.",
    intro:
      "For partnerships, media, or a question about the budget. We answer in English, French and Greek.",
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      submit: "Send message",
      note: "Demonstration form — nothing is sent yet. Write to hello@hems-chalkidiki.org in the meantime.",
    },
    emails: [
      { label: "General", address: "hello@hems-chalkidiki.org" },
      { label: "Partnerships", address: "partners@hems-chalkidiki.org" },
      { label: "Privacy", address: "privacy@hems-chalkidiki.org" },
    ],
  },

  news: {
    eyebrow: "News & updates",
    navLabel: "News",
    title: "What we did, what we learned, what comes next.",
    intro:
      "Short, dated notes from the project. No press releases — just what changed in the last few weeks.",
    categories: {
      all: "All",
      field: "Field",
      governance: "Governance",
      technology: "Technology",
      funding: "Funding",
    },
    readMore: "Read the note",
    back: "← All updates",
    related: "Related updates",
    previous: "Previous",
    next: "Next",
    published: "Published",
    author: "HEMS Chalkidiki project team",
    readingTime: "min read",
    empty: "Nothing published in this category yet.",
    share: "Copy article link",
    copied: "Link copied",
    copyError: "Copy failed — please use the address bar.",
    feedsTitle: "Follow the project without a tracker.",
    feedsBody:
      "Use the RSS or JSON feed in your own reader. Both contain the same dated updates as this page.",
    rssFeed: "RSS feed",
    jsonFeed: "JSON feed",
    subscribeTitle: "Occasional email updates",
    subscribeBody: "A preview of the planned subscription form for major project milestones.",
    subscribeLabel: "Email address",
    subscribeButton: "Subscribe",
    subscribeNote: "Demonstration only — no address is stored or sent.",
    subscribeDone: "Demo complete — nothing was stored or sent.",
  },
};

export type PagesDict = typeof enPages;
