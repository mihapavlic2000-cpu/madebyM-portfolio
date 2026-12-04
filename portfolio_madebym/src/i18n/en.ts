/**
 * English: same shape as sl.ts (`Dict`), so TypeScript flags every missing
 * string. Translated from the Slovenian source, not written separately: a
 * claim that is not on the Slovenian page must not appear here either.
 *
 * Voice: short, confident, concrete; first person singular (one designer).
 * Nothing invented: prices, clients and measurements are only what Miha gave.
 * Prices come from src/lib/prices.ts and are formatted the English way (€500).
 *
 * Football: Miha played it (»I played football«), he did not coach it.
 */
import { PRICES, eur } from '../lib/prices';
import type { Dict } from './index';

const fmt = (n: number) => eur(n, 'en');

export const en: Dict = {
  htmlLang: 'en',
  ogLocale: 'en_GB',
  langSwitch: { short: 'SL', label: 'Slovenska različica', lang: 'sl' },

  og: {
    home: 'The madebyM wordmark and three client posters fanned out like playing cards: Žiga Cuber Potočnik, Jure Kosi and Lovro Koželj.',
    work: 'The madebyM wordmark and three posters in a row: the Arsenal FC and Bukayo Saka commissions and the Italy – France concept.',
    websites: 'The madebyM wordmark and a bistro demo site on a laptop screen and a phone.',
    case: '{title}: graphics from the case study and the madebyM wordmark.',
  },

  schema: {
    jobTitle: 'Graphic designer',
    websiteService: 'Web design',
    caseGenre: 'Sports graphic design',
  },

  meta: {
    home: {
      title: 'madebyM | Sports graphics and websites, Novo mesto, Slovenia',
      description: `Posters for sports clubs and athletes, and websites for local businesses. Designer Miha Pavlic, Novo mesto, Slovenia. Single graphic ${fmt(PRICES.graphic)}.`,
    },
    privacy: {
      title: 'Privacy | madebyM',
      description:
        'How madebyM processes the personal data you send through the form: which data, why, who else processes it and how long it is kept.',
    },
    notFound: {
      title: 'Page not found | madebyM',
      description: 'This page does not exist. Back to madebyM.',
    },
    work: {
      title: 'Work | madebyM',
      description:
        'All madebyM work: matchday posters, athlete posters and my own concepts. Every image is labelled as a client commission or a concept.',
    },
    caseTitle: '{title} | Case study | madebyM',
    websites: {
      title: 'Web design Novo mesto | madebyM',
      description: `Websites for tradespeople, restaurants, trainers and other local businesses in Novo mesto. Built for phones, fast and legally sound. Basic site ${fmt(PRICES.website)}.`,
    },
  },

  a11y: {
    skip: 'Skip to content',
    newTab: '(opens in a new tab)',
  },

  brand: { homeLabel: 'madebyM, home' },

  nav: {
    label: 'Main menu',
    work: 'Work',
    websites: 'Websites',
    about: 'About',
    cta: 'Start a project',
    menu: 'Menu',
  },

  hero: {
    title: 'Sports graphics and websites',
    titleDim: 'that get noticed.',
    lead: 'Posters for clubs and athletes, websites for local businesses.',
    ctaPrimary: 'Start a project',
    ctaSecondary: 'See the work',
    fanLabel: 'Selected posters',
    fanCaption: 'Commissions: Žiga Cuber Potočnik · Jure Kosi · Lovro Koželj',
  },

  work: {
    title: 'Selected work',
    note: 'Commissions are work for clients. Concepts are my own ideas, not commissions.',
    filterLabel: 'Show',
    filterAll: 'All',
    filterClient: 'Commissions',
    filterConcept: 'Concepts',
    tagLabel: 'Tag',
    tags: { matchday: 'Matchday', athlete: 'Athlete', rebrand: 'Rebrand', web: 'Web' },
    empty: 'Nothing matches this selection. Turn the tag off or choose All.',
    kindClient: 'Commission',
    kindConcept: 'Concept',
    status: 'Works shown: {n}',
    more: 'All work',
    caseLink: 'Case study',
    lightbox: {
      label: 'Enlarged poster',
      close: 'Close',
      prev: 'Previous poster',
      next: 'Next poster',
      count: '{i} of {n}',
    },
  },

  services: {
    title: 'What I do',
    graphics: {
      title: 'Sports graphics',
      text: 'Matchday posters, player features, match previews and transfer announcements. Graphics made for posting on social media.',
      prices: [
        { label: 'Single graphic', value: fmt(PRICES.graphic) },
        { label: 'Matchday pack, 5 graphics', value: `from ${fmt(PRICES.matchdayPack)}` },
      ],
      vat: 'I am not registered for VAT, so prices are final.',
      cta: 'Order a graphic',
    },
    websites: {
      title: 'Websites',
      text: 'Websites for local businesses: tradespeople, tourist farms, physiotherapists. Clear, fast and built for phones.',
      prices: [{ label: 'Basic website', value: fmt(PRICES.website) }],
      note: 'The price adapts to what you need.',
      cta: 'I want a website',
      more: 'More about websites',
    },
    pricePlaceholder: 'price not set yet',
  },

  process: {
    title: 'How it works',
    steps: [
      { title: 'Brief', text: 'Tell me what you need and by when. I reply within 24 hours.' },
      { title: 'Draft', text: 'I send a draft and you tell me what to change.' },
      {
        title: 'Final files',
        text: 'You get files ready to post. Posters come at 1080 × 1350 px.',
      },
    ],
  },

  about: {
    title: 'About',
    paragraphs: [
      'I am Miha Pavlic, a graphic designer from Novo mesto, Slovenia.',
      'What I enjoy most is capturing the feeling before, during and after a match in a way that pulls the viewer in. I played football myself, so I know exactly what a player and a club want.',
    ],
  },

  workPage: {
    title: 'Work',
    lead: 'Posters for clubs and athletes, and my own concepts. Every image says whether it is a commission or a concept.',
    casesTitle: 'Case studies',
    caseCta: 'View case study',
    allTitle: 'All work',
  },

  websitesPage: {
    title: 'Web design in Novo mesto',
    lead: 'For tradespeople, restaurants, trainers and other local businesses.',
    ctaPrimary: 'Start a project',
    ctaSecondary: 'See the demo sites',
    audience: {
      title: 'Who it is for',
      items: [
        {
          title: 'Tradespeople and installers',
          text: 'Heat pumps, air conditioning, roofing. Services, service area and an enquiry form on one page.',
        },
        {
          title: 'Restaurants and inns',
          text: 'Menu, opening hours and phone number, readable on a phone without searching.',
        },
        { title: 'Personal trainers', text: 'What you offer, what it costs and how to book a first session.' },
        {
          title: 'Other local businesses',
          text: 'Tourist farms, physiotherapists and anyone customers look for in their own town.',
        },
      ],
    },
    demos: {
      title: 'Demo sites',
      // The screenshots show Slovenian sites: say so, the visitor reads English.
      note: 'Templates I built myself, in Slovenian. The businesses, prices and details on them are a made-up example, not my clients.',
      label: 'Demo',
      mobileAlt: 'The same page on a phone.',
      items: [
        {
          id: 'bistro',
          title: 'Bistro',
          text: "Menu in tabs, table booking and today's opening hours at the top of the page.",
          alt: 'Screenshot of the bistro demo site: a dark photo of the restaurant, the Slovenian headline “Kuhinja, ki se ne mudi.” (a kitchen that takes its time), buttons to book a table and see the menu, and today’s opening hours.',
        },
        {
          id: 'fitnes',
          title: 'Personal trainer',
          text: 'Training plan calculator, price list and sign-up for a free consultation.',
          alt: 'Screenshot of the personal trainer demo site: a large Slovenian headline promising a stronger body in 12 weeks, without pain or guesswork, with a yellow-green highlight and a button for a free consultation.',
        },
        {
          id: 'hvac',
          title: 'Heat pumps',
          text: 'A four-step savings calculator and booking an on-site visit.',
          alt: 'Screenshot of the heat pump installation demo site: a Slovenian headline about lower heating costs with an Eko sklad subsidy, and the first step of the savings calculator, choosing the heated floor area.',
        },
      ],
    },
    included: {
      title: 'What you get',
      items: [
        {
          title: 'Built for phones',
          text: 'I check every page at four screen widths, from a phone to a large monitor.',
        },
        {
          title: 'Fast, with no server to maintain',
          text: 'A static site: no server or database that needs updating.',
        },
        {
          title: 'Enquiries to your inbox',
          text: 'The form sends enquiries straight to your inbox, with protection against bots.',
        },
        {
          title: 'Legally sound',
          text: 'Company details in the footer as Slovenian law (ZGD-1) requires, GDPR consent on the form and a cookie banner when the site needs one.',
        },
        {
          title: 'Readable for everyone',
          text: 'Text contrast and keyboard use to WCAG 2.1 AA, checked by measurement.',
        },
        {
          title: 'Readable for search engines',
          text: 'A title and description for every page, and your business details in a format search engines read.',
        },
      ],
    },
    price: {
      title: 'Price',
      cta: 'Describe your site',
    },
    process: {
      title: 'How it works',
      steps: [
        {
          title: 'Conversation',
          text: 'Tell me what you do, who it is for and what the site should do: in a message, or by phone if you prefer. I reply within 24 hours.',
        },
        { title: 'Draft', text: 'I show you a draft of the site with your details. You tell me what to change.' },
        { title: 'Launch', text: 'I publish the site and check that the form and links work.' },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      price: {
        q: 'How much does a website cost?',
        set: '{label}: {price}. The price adapts to what you need. Describe your site and I reply within 24 hours.',
        missing: 'The price is not set yet. Describe your site and I reply within 24 hours.',
      },
      items: [
        { q: 'Do prices include VAT?', a: 'I am not registered for VAT, so prices are final.' },
        {
          q: 'Will the site work on phones?',
          a: 'Yes. Before launch I check every page at four screen widths, from a phone to a large monitor.',
        },
        {
          q: 'What do I need to prepare?',
          a: 'A description of your business and services, your contact details and the company details for the footer: name, address, registration number and tax number. Photos too, if you have them.',
        },
        {
          q: 'Do I need a cookie banner?',
          a: 'Only if the site uses cookies or content from other providers, such as Google Maps or analytics. This site has no cookies, so it has no banner either.',
        },
        {
          q: 'Where do form enquiries go?',
          a: 'Straight to your email inbox. The form has protection against bots.',
        },
        {
          q: 'Can we talk on the phone?',
          a: 'Yes. Call me on {phone}, or add your number to the message and I will call you.',
        },
      ],
    },
  },

  caseStudy: {
    kicker: 'Case study',
    back: 'All work',
    factsLabel: 'Project details',
    client: 'Client',
    ownConcept: 'Own concept, not a commission',
    kind: 'Type',
    shown: 'Shown',
    // English needs only singular and plural (src/lib/plural.ts).
    shownForms: ['{n} graphic', '{n} graphics'],
    year: 'Year',
    task: 'Brief',
    yearMissing: 'not filled in yet',
    taskMissing: 'not filled in yet',
    galleryTitle: 'Graphics',
    ctaTitle: 'Need something similar?',
    ctaText: 'Describe what you need and by when. I reply within 24 hours.',
    cta: 'Start a project',
    next: 'Next case study',
  },

  contact: {
    title: 'Start a project',
    lead: 'Describe what you need and by when. I reply within 24 hours.',
    directTitle: 'Rather go direct?',
    instagram: 'Message me on Instagram',
    instagramHandle: '@made.bymp',
    emailLabel: 'or email',
    phoneLabel: 'or call',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'What do you need and by when?',
      messagePlaceholder: 'For example: a matchday poster for Saturday’s game',
      priceNote: `A single graphic costs ${fmt(PRICES.graphic)}. I am not registered for VAT, so prices are final.`,
      consent:
        'I agree that madebyM (Miha Pavlic) processes my personal data to reply to this enquiry. I can withdraw my consent at any time.',
      privacyLink: 'Read the privacy policy',
      submit: 'Send enquiry',
      sending: 'Sending …',
      subject: 'New enquiry (EN) — ',
      subjectFallback: 'madebyM',
      honeypot: 'Leave this field empty',
      errors: {
        tooFast: 'Almost there. Check your details and press send again.',
        tooLong: 'The message is too long. Shorten it and send it again.',
        generic: 'Something went wrong. Try again or email me at {email}.',
      },
      successTitle: 'Thank you.',
      successText: 'Your enquiry has been sent. I reply within 24 hours.',
    },
    web: {
      lead: 'Describe your business and what the site should do. If you prefer a call, phone me or add your number. I reply within 24 hours.',
      messagePlaceholder: 'For example: heat pump installation, I need a site with my services and an enquiry form',
      priceNote: '{label}: {price}. The price adapts to what you need. I am not registered for VAT, so prices are final.',
      priceNoteNoPrice: 'I am not registered for VAT, so prices are final.',
      subject: 'Website (EN) — ',
    },
  },

  footer: {
    tagline: 'Sports graphics and websites. Novo mesto, Slovenia.',
    navLabel: 'Links',
    socialLabel: 'Social media, email and phone',
    instagram: 'Instagram',
    tiktok: 'TikTok',
    email: 'Email',
    privacy: 'Privacy',
    rights: '© {year} madebyM',
  },

  notFound: {
    title: 'This page does not exist.',
    text: 'The link is wrong or the page has been removed.',
    // Used on the single 404 page (Vercel serves one for both languages).
    back: 'Go to the English site',
  },

  /**
   * Privacy: the same policy as the Slovenian one (Article 13 GDPR), sentence
   * for sentence. When a form field is added or removed, BOTH versions change.
   * Gaps only Miha can fill (do not invent): the controller's business address
   * (Article 6 ZEPT) and register details.
   */
  privacy: {
    title: 'Privacy',
    updated: 'Last updated: December 2026',
    back: 'Back to home',
    sections: [
      {
        h: 'Who is responsible',
        p: [
          'The controller of your personal data is <strong>madebyM — Miha Pavlic</strong>, Slovenia. For any question about this policy or your data, write to <a class="link" href="mailto:{email}">{email}</a>.',
        ],
      },
      {
        h: 'What data I collect',
        p: [
          'When you send an enquiry through the form, I collect your name, your email address and the content of your message. If you would like me to call you, you add your phone number to the message yourself. Nothing else. This site <strong>sets no cookies</strong>, stores nothing on your device and uses no analytics or tracking.',
        ],
      },
      {
        h: 'Why I process it and on what basis',
        p: [
          'I use the data only to reply to your enquiry and, if needed, to prepare a quote. The legal bases are your <strong>consent</strong> (Article 6(1)(a) of the General Data Protection Regulation, GDPR), which you give with the checkbox in the form, and <strong>steps taken at your request before entering into a contract</strong> (Article 6(1)(b) GDPR). I do not send spam and I do not use the data for advertising.',
        ],
      },
      {
        h: 'Who else processes it',
        p: ['I do not sell, rent or trade your data. Two service providers necessarily process it on my behalf:'],
        ul: [
          '<strong>Formspree, Inc.</strong> (USA): receives the form content and forwards it to my inbox over an encrypted connection.',
          '<strong>Vercel Inc.</strong> (USA): hosts this website and processes the connection data (including your IP address) needed to deliver the pages.',
        ],
        after: [
          'This means your data is transferred to the <strong>USA</strong>. You can ask me at any time which safeguards apply to these transfers.',
          'If you write to me on Instagram or by email, or call me, that service or mobile operator also processes the message or call, under its own terms.',
        ],
      },
      {
        h: 'How long I keep it',
        p: [
          'I keep enquiry data for as long as I need it to reply. If we work together, I keep it for the duration of the work and for as long as Slovenian law requires business records to be kept. Otherwise I delete it once the enquiry is closed.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'You have the right to access your data, to have it corrected or erased, to restrict or object to its processing, and to data portability. <strong>You can withdraw your consent at any time</strong>; this does not affect the lawfulness of processing before the withdrawal. To exercise your rights, write to <a class="link" href="mailto:{email}">{email}</a>.',
        ],
      },
      {
        h: 'Right to complain',
        p: [
          'If you believe your data has been processed unlawfully, you can lodge a complaint with the Slovenian supervisory authority, the <a class="link" href="https://www.ip-rs.si/en/" target="_blank" rel="noopener noreferrer">Information Commissioner of the Republic of Slovenia</a>.',
        ],
      },
    ],
  },
};
