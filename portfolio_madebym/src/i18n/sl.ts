/**
 * Slovenščina: izvorni jezik strani. Angleška različica je `en.ts` z ISTO
 * obliko (`const en: Dict = …`), da TypeScript ujame vsak manjkajoč niz.
 *
 * Pravila besedila: kratko, samozavestno, konkretno. Prvoosebno ednina
 * (oblikovalec je ena oseba). Nič izmišljenega: cene, stranke in meritve so
 * samo tisto, kar je Miha navedel. Prazno polje je OČITNO prazno.
 *
 * Nizi z {n}, {i}, {year}, {email} so predloge: jih zapolni komponenta ali
 * skripta (e-pošta pride iz src/lib/site.ts, ne iz besedila).
 */
import { PRICES, eur } from '../lib/prices';

const fmt = (n: number) => eur(n, 'sl');

export const sl = {
  htmlLang: 'sl',
  ogLocale: 'sl_SI',
  // Povezava na isto stran v drugem jeziku (glava). Besedilo je v CILJNEM
  // jeziku in nosi lang="en", da ga bralnik zaslona prebere angleško.
  langSwitch: { short: 'EN', label: 'English version', lang: 'en' },

  // Opisi slik za deljenje (og:image, 1200 × 630, scripts/make-og.mjs).
  // Napisani po ogledu izrisanih slik; {title} je ime študije primera.
  og: {
    home: 'Znak madebyM in trije plakati za naročnike, razprti kot igralne karte: Žiga Cuber Potočnik, Jure Kosi in Lovro Koželj.',
    work: 'Znak madebyM in trije plakati v vrsti: naročili Arsenal FC in Bukayo Saka ter koncept Italija – Francija.',
    websites: 'Znak madebyM in demo stran za bistro na zaslonu računalnika in telefona.',
    case: '{title}: grafike iz študije primera in znak madebyM.',
  },

  // Strukturirani podatki (JSON-LD). Brez ulice in hišne številke: naslova
  // Miha ni podal, zato ga ni (ZEPT-vrzel, glej Footer.astro).
  schema: {
    jobTitle: 'Grafični oblikovalec',
    websiteService: 'Izdelava spletnih strani',
    caseGenre: 'Športno grafično oblikovanje',
  },

  meta: {
    home: {
      title: 'madebyM | Športne grafike in spletne strani, Novo mesto',
      description:
        `Plakati za športne klube in športnike ter spletne strani za lokalna podjetja. Oblikovalec Miha Pavlic, Novo mesto. Posamezna grafika ${fmt(PRICES.graphic)}.`,
    },
    privacy: {
      title: 'Zasebnost | madebyM',
      description:
        'Kako madebyM obdeluje osebne podatke, ki jih pošljete prek obrazca: kateri podatki, zakaj, kdo jih še obdeluje in kako dolgo se hranijo.',
    },
    notFound: {
      title: 'Strani ni | madebyM',
      description: 'Te strani ni. Nazaj na madebyM.',
    },
    work: {
      title: 'Delo | madebyM',
      description:
        'Vsa dela madebyM: matchday plakati, plakati za športnike in lastni koncepti. Pod vsako sliko piše, ali je naročilo stranke ali koncept.',
    },
    // {title} zapolni stran študije; opis je uvod študije.
    caseTitle: '{title} | Študija primera | madebyM',
    // Glavna lokalna pristajalna stran (brief): »izdelava spletnih strani« +
    // »Novo mesto« v naslovu in opisu. Opis ≤ 160 znakov.
    websites: {
      title: 'Izdelava spletnih strani Novo mesto | madebyM',
      description:
        `Spletne strani za obrtnike, gostilne, trenerje in druga lokalna podjetja v Novem mestu. Prilagojene telefonu, hitre in pravno urejene. Osnovna stran ${fmt(PRICES.website)}.`,
    },
  },

  a11y: {
    skip: 'Preskoči na vsebino',
    newTab: '(odpre se v novem zavihku)',
  },

  brand: { homeLabel: 'madebyM, na začetek' },

  nav: {
    label: 'Glavni meni',
    work: 'Delo',
    websites: 'Spletne strani',
    about: 'O meni',
    cta: 'Začni projekt',
    menu: 'Meni',
  },

  hero: {
    title: 'Športne grafike in spletne strani,',
    titleDim: 'ki pritegnejo pozornost.',
    // »Oblikujem jih sam, v Novem mestu« je Miha 4. 12. 2026 odstranil.
    lead: 'Plakati za klube in športnike, spletne strani za lokalna podjetja.',
    ctaPrimary: 'Začni projekt',
    ctaSecondary: 'Poglej delo',
    fanLabel: 'Izbrani plakati',
    // Imena strank v podnapisu: Miha je objavo dovolil 3. 12. 2026.
    fanCaption: 'Naročila: Žiga Cuber Potočnik · Jure Kosi · Lovro Koželj',
  },

  work: {
    title: 'Izbrano delo',
    note: 'Naročila so dela za stranke. Koncepti so moje lastne zamisli, ne naročila.',
    filterLabel: 'Prikaži',
    filterAll: 'Vse',
    filterClient: 'Naročila',
    filterConcept: 'Koncepti',
    // Druga skupina filtrov (samo na /delo): oznake. Ponoven klik oznako izklopi.
    tagLabel: 'Oznaka',
    tags: { matchday: 'Matchday', athlete: 'Športnik', rebrand: 'Rebrand', web: 'Splet' },
    empty: 'Za to izbiro ni del. Izklopi oznako ali izberi Vse.',
    kindClient: 'Naročilo',
    kindConcept: 'Koncept',
    status: 'Prikazanih del: {n}',
    more: 'Vsa dela',
    caseLink: 'Študija primera',
    lightbox: {
      label: 'Povečan plakat',
      close: 'Zapri',
      prev: 'Prejšnji plakat',
      next: 'Naslednji plakat',
      count: '{i} od {n}',
    },
  },

  services: {
    title: 'Kaj naredim',
    graphics: {
      title: 'Športne grafike',
      text: 'Matchday plakati, predstavitve igralcev, napovedi tekem in prestopi. Grafike, narejene za objavo na družbenih omrežjih.',
      // value: null → obvezno prazno polje (cena še ni znana, ne izmišljaj je)
      prices: [
        // Številke so v src/lib/prices.ts (en vir za oba jezika).
        { label: 'Posamezna grafika', value: fmt(PRICES.graphic) },
        { label: 'Matchday paket, 5 grafik', value: `od ${fmt(PRICES.matchdayPack)}` },
        // Paket za športnika je Miha odstranil 4. 12. 2026.
      ],
      vat: 'Nisem zavezanec za DDV, zato so cene končne.',
      cta: 'Naroči grafiko',
    },
    websites: {
      title: 'Spletne strani',
      text: 'Spletne strani za lokalna podjetja: obrtnike, turistične kmetije, fizioterapevte. Pregledne, hitre in prilagojene telefonu.',
      // Miha, 4. 12. 2026: osnovna stran 500 €, cena »se lahko spreminja glede
      // na potrebe stranke«. Zato brez »od«: ni rekel, da je 500 € najnižja.
      // To je EDINI vir cene: domača stran, /spletne-strani, pogosta vprašanja
      // in opomba pod obrazcem jo berejo od tu.
      prices: [{ label: 'Osnovna spletna stran', value: fmt(PRICES.website) }],
      note: 'Cena se prilagodi tvojim potrebam.',
      cta: 'Zanima me spletna stran',
      more: 'Več o spletnih straneh',
    },
    pricePlaceholder: 'cena še ni vpisana',
  },

  process: {
    title: 'Kako poteka',
    steps: [
      { title: 'Brief', text: 'Opišeš, kaj potrebuješ in do kdaj. Odgovorim v 24 urah.' },
      { title: 'Osnutek', text: 'Pošljem osnutek, ti pa poveš, kaj popraviti.' },
      {
        title: 'Končne datoteke',
        text: 'Prejmeš datoteke, pripravljene za objavo. Plakati so v formatu 1080 × 1350 px.',
      },
    ],
  },

  about: {
    title: 'O meni',
    paragraphs: [
      'Sem Miha Pavlic, grafični oblikovalec iz Novega mesta.',
      // »igral«, ne »treniral«: Miha je nogomet treniral kot IGRALEC (4. 12. 2026).
      'Pri grafikah me najbolj veseli, kako ustvariti občutek pred tekmo, med tekmo in po njej, ki pritegne gledalca. Sam sem igral nogomet, zato točno vem, kaj igralec in klub hočeta.',
    ],
  },

  workPage: {
    title: 'Delo',
    lead: 'Plakati za klube in športnike ter moji lastni koncepti. Pod vsako sliko piše, ali je naročilo ali koncept.',
    casesTitle: 'Študije primerov',
    caseCta: 'Poglej študijo',
    allTitle: 'Vsa dela',
  },

  /**
   * /spletne-strani. Vsaka trditev opisuje, kar stran ali Mihin postopek res
   * naredi (pravila v CLAUDE.md: meritve pri štirih širinah, ZGD-1/GDPR/ZEKom-2,
   * WCAG 2.1 AA, Formspree s pastjo za robote). Cena NI tu: bere se iz
   * services.websites.prices, da sta domača stran in ta stran vedno enaki.
   */
  websitesPage: {
    title: 'Izdelava spletnih strani v Novem mestu',
    // Brez »oblikujem sam«: isto trditev je Miha 4. 12. 2026 odstranil z domače strani.
    lead: 'Za obrtnike, gostilne, trenerje in druga lokalna podjetja.',
    ctaPrimary: 'Začni projekt',
    ctaSecondary: 'Poglej demo strani',
    audience: {
      title: 'Za koga',
      items: [
        {
          title: 'Obrtniki in monterji',
          text: 'Toplotne črpalke, klima, krovstvo. Storitve, območje dela in obrazec za povpraševanje na eni strani.',
        },
        {
          title: 'Gostilne in restavracije',
          text: 'Jedilnik, odpiralni čas in telefon, berljivi na telefonu in brez iskanja.',
        },
        { title: 'Osebni trenerji', text: 'Kaj ponujaš, koliko stane in kako se prijaviti na prvi trening.' },
        {
          title: 'Druga lokalna podjetja',
          text: 'Turistične kmetije, fizioterapevti in vsi, ki jih stranke iščejo v svojem kraju.',
        },
      ],
    },
    demos: {
      title: 'Demo strani',
      // Brez povezav, dokler Miha ne pove, katere demo strani smejo biti javne in kje.
      note: 'Predloge, ki sem jih izdelal sam. Podjetja, cene in podatki na njih so izmišljen primer, ne moje stranke.',
      label: 'Demo',
      mobileAlt: 'Ista stran na telefonu.',
      // Alt opisuje DEJANSKI posnetek (pogledan 4. 12. 2026). Demo ocene in
      // značke (»4,9 na Googlu«, »1.000+ sistemov«) so bile pred zajemom skrite:
      // izmišljena ocena je zavajajoča tudi na posnetku.
      items: [
        {
          id: 'bistro',
          title: 'Bistro',
          text: 'Jedilnik po zavihkih, rezervacija mize in današnji odpiralni čas na vrhu strani.',
          alt: 'Posnetek zaslona demo strani za bistro: temna fotografija lokala, naslov »Kuhinja, ki se ne mudi.«, gumba Rezerviraj mizo in Ogled menija ter današnji odpiralni čas.',
        },
        {
          id: 'fitnes',
          title: 'Osebni trener',
          text: 'Izračun načrta treningov, cenik in prijava na brezplačni posvet.',
          alt: 'Posnetek zaslona demo strani za osebnega trenerja: velik naslov »Močnejše telo v 12 tednih. Brez bolečin, brez ugibanja.« z rumeno zelenim poudarkom in gumbom za brezplačni posvet.',
        },
        {
          id: 'hvac',
          title: 'Toplotne črpalke',
          text: 'Izračun prihranka v štirih korakih in naročilo terenskega ogleda.',
          alt: 'Posnetek zaslona demo strani za montažo toplotnih črpalk: naslov o nižjih stroških ogrevanja s subvencijo Eko sklada in prvi korak izračuna prihranka z izbiro ogrevane površine.',
        },
      ] as { id: 'bistro' | 'fitnes' | 'hvac'; title: string; text: string; alt: string }[],
    },
    included: {
      title: 'Kaj dobiš',
      items: [
        {
          title: 'Prilagojena telefonu',
          text: 'Vsako stran preverim pri štirih širinah zaslona, od telefona do velikega monitorja.',
        },
        {
          title: 'Hitra in brez vzdrževanja strežnika',
          text: 'Statična stran: ni strežnika ne baze podatkov, ki bi ju bilo treba posodabljati.',
        },
        {
          title: 'Povpraševanja na e-pošto',
          text: 'Obrazec pošlje povpraševanje naravnost v tvoj poštni predal, z zaščito pred roboti.',
        },
        {
          title: 'Pravno urejena',
          text: 'Podatki podjetja v nogi po ZGD-1, privolitev pri obrazcu po GDPR in pasica o piškotkih, kadar jo stran potrebuje.',
        },
        {
          title: 'Berljiva za vse',
          text: 'Kontrast besedila in uporaba s tipkovnico po smernicah WCAG 2.1 AA, preverjeno z meritvijo.',
        },
        {
          title: 'Berljiva za iskalnike',
          text: 'Naslov in opis vsake strani ter podatki o podjetju v obliki, ki jo berejo iskalniki.',
        },
      ],
    },
    // Vrstice cene pridejo iz services.websites.prices (ena vrednost na enem mestu).
    price: {
      title: 'Cena',
      cta: 'Pošlji opis strani',
    },
    // Postopek je potrdil Miha 4. 12. 2026 in dodal, da je na voljo tudi za klic.
    process: {
      title: 'Kako poteka',
      steps: [
        {
          title: 'Pogovor',
          text: 'Poveš, kaj delaš, za koga in kaj naj stran naredi: v sporočilu ali po telefonu, če ti je tako ljubše. Odgovorim v 24 urah.',
        },
        { title: 'Osnutek', text: 'Pokažem osnutek strani s tvojimi podatki. Ti poveš, kaj popraviti.' },
        { title: 'Objava', text: 'Stran objavim in preverim, da obrazec in povezave delujejo.' },
      ],
    },
    faq: {
      title: 'Pogosta vprašanja',
      // Odgovor o ceni se IZPELJE iz services.websites.prices (CLAUDE.md:
      // pogosta vprašanja ne smejo nositi prepisanega poslovnega podatka).
      price: {
        q: 'Koliko stane spletna stran?',
        set: '{label} stane {price}, cena se prilagodi tvojim potrebam. Pošlji opis strani in odgovorim v 24 urah.',
        missing: 'Cena še ni vpisana. Pošlji opis strani in odgovorim v 24 urah.',
      },
      // Samo vprašanja, na katera je odgovor znan. ČAKAJO NA MIHO (ne izmišljaj):
      // »Koliko časa traja izdelava?«, »Ali lahko vsebino pozneje urejam sam?«,
      // »Kdo poskrbi za domeno in gostovanje?«, »Ali je vzdrževanje vključeno?«
      items: [
        { q: 'Ali so cene z DDV?', a: 'Nisem zavezanec za DDV, zato so cene končne.' },
        {
          q: 'Ali bo stran delovala na telefonu?',
          a: 'Da. Pred objavo vsako stran preverim pri štirih širinah zaslona, od telefona do velikega monitorja.',
        },
        {
          q: 'Kaj moram pripraviti?',
          a: 'Opis dejavnosti in storitev, kontaktne podatke ter podatke podjetja za nogo: naziv, naslov, matično in davčno številko. Če imaš fotografije, še te.',
        },
        {
          q: 'Ali potrebujem pasico o piškotkih?',
          a: 'Samo, če stran uporablja piškotke ali vsebine drugih ponudnikov, na primer Googlov zemljevid ali analitiko. Ta stran piškotkov nima, zato tudi pasice ne.',
        },
        {
          q: 'Kam pridejo povpraševanja iz obrazca?',
          a: 'Naravnost v tvoj e-poštni predal. Obrazec ima zaščito pred roboti.',
        },
        {
          q: 'Se lahko pogovoriva po telefonu?',
          // {phone} pride iz src/lib/site.ts (ena številka na enem mestu).
          a: 'Da. Pokliči me na {phone} ali v sporočilo pripiši svojo številko in te pokličem.',
        },
      ],
    },
  },

  caseStudy: {
    kicker: 'Študija primera',
    back: 'Vse delo',
    factsLabel: 'Podatki o projektu',
    client: 'Naročnik',
    ownConcept: 'Lastni koncept, ne naročilo',
    kind: 'Vrsta',
    shown: 'Prikazano',
    // Oblike za 1 · 2 · 3–4 · 5+ (slovenska dvojina): glej src/lib/plural.ts.
    shownForms: ['{n} grafika', '{n} grafiki', '{n} grafike', '{n} grafik'],
    year: 'Leto',
    task: 'Naloga',
    // Leto in nalogo poda Miha na koncu; do takrat očitno prazno, nikoli verjetno.
    // Dve obliki, ker se ujemata s spolom: leto (s.) je vpisano, naloga (ž.) vpisana.
    yearMissing: 'še ni vpisano',
    taskMissing: 'še ni vpisana',
    galleryTitle: 'Grafike',
    ctaTitle: 'Potrebuješ kaj podobnega?',
    ctaText: 'Opiši, kaj potrebuješ in do kdaj. Odgovorim v 24 urah.',
    cta: 'Začni projekt',
    next: 'Naslednja študija',
  },

  contact: {
    title: 'Začni projekt',
    lead: 'Opiši, kaj potrebuješ in do kdaj. Odgovorim v 24 urah.',
    directTitle: 'Raje neposredno?',
    instagram: 'Piši na Instagram',
    instagramHandle: '@made.bymp',
    emailLabel: 'ali na e-pošto',
    phoneLabel: 'ali pokliči',
    form: {
      name: 'Ime',
      email: 'E-pošta',
      message: 'Kaj potrebuješ in do kdaj?',
      messagePlaceholder: 'Na primer: matchday plakat za tekmo v soboto',
      priceNote: `Posamezna grafika stane ${fmt(PRICES.graphic)}. Nisem zavezanec za DDV, zato so cene končne.`,
      consent:
        'Strinjam se, da madebyM (Miha Pavlic) obdeluje moje osebne podatke za odgovor na to povpraševanje. Privolitev lahko kadar koli prekličem.',
      privacyLink: 'Preberi zasebnost',
      submit: 'Pošlji povpraševanje',
      sending: 'Pošiljam …',
      subject: 'Novo povpraševanje — ',
      subjectFallback: 'madebyM',
      // Oznaka past za robote: človek je ne vidi in je bralnik zaslona ne prebere.
      honeypot: 'Tega polja ne izpolnjuj',
      errors: {
        tooFast: 'Skoraj. Preveri podatke in pritisni pošlji še enkrat.',
        tooLong: 'Sporočilo je predolgo. Skrajšaj ga in pošlji znova.',
        generic: 'Nekaj je šlo narobe. Poskusi znova ali mi piši na {email}.',
      },
      successTitle: 'Hvala.',
      successText: 'Povpraševanje je poslano. Odgovorim v 24 urah.',
    },
    // Isti obrazec na /spletne-strani: cena grafike tam ne velja, predmet
    // e-pošte pa Mihi takoj pove, da gre za spletno stran.
    web: {
      lead: 'Opiši podjetje in kaj naj stran naredi. Če ti je ljubši klic, me pokliči ali pripiši svojo številko. Odgovorim v 24 urah.',
      messagePlaceholder: 'Na primer: montaža toplotnih črpalk, potrebujem stran s storitvami in obrazcem',
      // {label} in {price} pridejo iz services.websites.prices; brez cene velja priceNoteNoPrice.
      priceNote: '{label} stane {price}, cena se prilagodi tvojim potrebam. Nisem zavezanec za DDV, zato so cene končne.',
      priceNoteNoPrice: 'Nisem zavezanec za DDV, zato so cene končne.',
      subject: 'Spletna stran — ',
    },
  },

  footer: {
    tagline: 'Športne grafike in spletne strani. Novo mesto.',
    navLabel: 'Povezave',
    socialLabel: 'Družbena omrežja, e-pošta in telefon',
    instagram: 'Instagram',
    tiktok: 'TikTok',
    email: 'E-pošta',
    privacy: 'Zasebnost',
    rights: '© {year} madebyM',
  },

  notFound: {
    title: 'Te strani ni.',
    text: 'Povezava je napačna ali pa je stran odstranjena.',
    back: 'Nazaj na začetek',
  },

  /**
   * Zasebnost: prevod prejšnjega angleškega pravilnika po členih 13 GDPR, brez
   * vrstice o Googlu (pisavi sta zdaj na lastnem strežniku) in z obrazcem, ki
   * zbira SAMO ime, e-pošto in sporočilo. Ob vsakem dodajanju ali brisanju
   * polja v obrazcu ta seznam znova preberi: trditev, ki ne drži več, je
   * napaka po 13. členu GDPR, ne okrasek.
   *
   * VRZELI, ki jih lahko zapolni samo Miha (ne izmišljaj): poslovni naslov
   * upravljavca (6. člen ZEPT) in podatki iz registra. Dokler jih ni, ni
   * nobene trditve o njih.
   */
  privacy: {
    title: 'Zasebnost',
    updated: 'Zadnja posodobitev: december 2026',
    back: 'Nazaj na začetek',
    sections: [
      {
        h: 'Kdo je odgovoren',
        p: [
          'Upravljavec vaših osebnih podatkov je <strong>madebyM — Miha Pavlic</strong>, Slovenija. Za vsako vprašanje o tej politiki ali o vaših podatkih pišite na <a class="link" href="mailto:{email}">{email}</a>.',
        ],
      },
      {
        h: 'Katere podatke zbiram',
        p: [
          'Ko pošljete povpraševanje prek obrazca, zbiram vaše ime, e-poštni naslov in vsebino sporočila. Če želite, da vas pokličem, v sporočilo sami pripišete še telefonsko številko. Nič drugega. Ta stran <strong>ne nastavlja piškotkov</strong>, na vaši napravi ničesar ne shranjuje in ne uporablja nobene analitike ali sledenja.',
        ],
      },
      {
        h: 'Zakaj jih obdelujem in na kateri podlagi',
        p: [
          'Podatke uporabim samo za odgovor na vaše povpraševanje in, če je treba, za pripravo ponudbe. Pravni podlagi sta vaša <strong>privolitev</strong> (točka (a) prvega odstavka 6. člena Splošne uredbe o varstvu podatkov, GDPR), ki jo date s potrditvenim poljem v obrazcu, in <strong>ukrepi na vašo zahtevo pred sklenitvijo pogodbe</strong> (točka (b) prvega odstavka 6. člena GDPR). Ne pošiljam neželene pošte in podatkov ne uporabljam za oglaševanje.',
        ],
      },
      {
        h: 'Kdo jih še obdeluje',
        p: ['Podatkov ne prodajam, ne dajem v najem in z njimi ne trgujem. Dva ponudnika storitev jih nujno obdelujeta v mojem imenu:'],
        ul: [
          '<strong>Formspree, Inc.</strong> (ZDA): prejme vsebino obrazca in jo po šifrirani povezavi posreduje v moj poštni predal.',
          '<strong>Vercel Inc.</strong> (ZDA): gosti to spletno stran in obdeluje podatke o povezavi (tudi vaš naslov IP), ki so potrebni za dostavo strani.',
        ],
        after: [
          'To pomeni, da se vaši podatki prenašajo v <strong>ZDA</strong>. Kadar koli me lahko vprašate, katera zaščitna jamstva veljajo za te prenose.',
          'Če mi pišete prek Instagrama ali e-pošte ali me pokličete, sporočilo ali klic obdeluje tudi ta storitev oziroma mobilni operater, po svojih pravilih.',
        ],
      },
      {
        h: 'Kako dolgo jih hranim',
        p: [
          'Podatke o povpraševanju hranim, dokler je to potrebno za odgovor nanj. Če sledi sodelovanje, jih hranim ves čas dela in toliko časa, kot slovenska zakonodaja zahteva za hrambo poslovnih evidenc. Sicer jih izbrišem, ko je povpraševanje zaključeno.',
        ],
      },
      {
        h: 'Vaše pravice',
        p: [
          'Imate pravico do dostopa do svojih podatkov, do njihovega popravka ali izbrisa, do omejitve obdelave ali ugovora ter do prenosljivosti podatkov. <strong>Privolitev lahko kadar koli prekličete</strong>; to ne vpliva na zakonitost obdelave pred preklicem. Za uveljavljanje pravic pišite na <a class="link" href="mailto:{email}">{email}</a>.',
        ],
      },
      {
        h: 'Pravica do pritožbe',
        p: [
          'Če menite, da so bili vaši podatki obdelani nezakonito, lahko vložite pritožbo pri slovenskem nadzornem organu, <a class="link" href="https://www.ip-rs.si/" target="_blank" rel="noopener noreferrer">Informacijskem pooblaščencu Republike Slovenije</a>.',
        ],
      },
    ] as { h: string; p: string[]; ul?: string[]; after?: string[] }[],
  },
};
