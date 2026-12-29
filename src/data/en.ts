import type { SiteContent } from './types';

export const en: SiteContent = {
  meta: {
    home: {
      title: 'RENOVO — AI Web Studio for relaunch & AI',
      description:
        'We modernise outdated business websites, build sites with a built-in AI assistant, and develop web apps with real backends. Launched in weeks.',
    },
    relaunch: {
      title: 'Website relaunch & modernisation | RENOVO',
      description:
        'Your website looks and loads like it was built years ago. We rebuild it on current standards — fast, mobile-first and multilingual, usually in 3–5 weeks.',
    },
    ai: {
      title: 'Websites with a built-in AI assistant | RENOVO',
      description:
        'We build websites that ship with a chat assistant trained on your own content, answering customer questions about services, prices and hours.',
    },
    apps: {
      title: 'Web apps with real backends | RENOVO',
      description:
        'Booking systems, customer portals, dashboards and MVPs. Full-stack web applications with database, API and authentication — production software, not prototypes.',
    },
    work: {
      title: 'Work — websites and web apps we have built | RENOVO',
      description:
        'Live projects: therapy practices, a bed shop, a school with its own member area, a glamping brand and a songwriter, plus what we are building right now.',
    },
    'case-physio': {
      title: 'Case study: website for a physiotherapy practice | RENOVO',
      description:
        'Website design and development for a physiotherapy practice in Fürth, Germany — every treatment and therapist explained in plain language, mobile-first.',
    },
    'case-bauernfeind': {
      title: "Case study: Betten Bauernfeind — bed shop relaunch | RENOVO",
      description:
        "Relaunch of a family-run bed shop in Fürth, Germany: a new website whose offers, opening hours and news the shop edits itself. No cookies, no tracking.",
    },
    'case-homemed': {
      title: "Case study: HomeMed — website with member area | RENOVO",
      description:
        "From Wix to a website with its own member area: teaching videos, live seminars, exam preparation and a forum for a naturopath school in Germany.",
    },
    'case-brickwater': {
      title: "Case study: Brickwater — a songwriter’s website | RENOVO",
      description:
        "Relaunch of the website of Brickwater, an indie, folk and punk solo project from Nuremberg: releases with lyrics, videos and show dates in German and English, without cookies.",
    },
    'case-kreisel': {
      title: 'Case study: Therapiezentrum am Kreisel — practice relaunch | RENOVO',
      description:
        'Relaunch of a physiotherapy and occupational therapy practice in Herzogenaurach with a focus on neurology: from Wix to a fast German–English website without cookies.',
    },
    'case-ikuna': {
      title: 'Case study: Ikuna Glamping — brand and booking site | RENOVO',
      description:
        'Brand and image-led website for a glamping refuge in Antioquia, Colombia — fast on rural mobile connections, atmospheric enough to sell the experience.',
    },
    about: {
      title: 'The studio — how RENOVO works',
      description:
        'A small AI-first web studio between Germany and Colombia. How we work, what we believe about building websites, and the person behind the studio.',
    },
    contact: {
      title: 'Start a project — free website review | RENOVO',
      description:
        'Send us your current website and get an honest review of what is holding it back. We reply personally in German, English or Spanish.',
    },
    check: {
      title: 'Free website check — speed, SEO & accessibility | RENOVO',
      description:
        'Test your website free: speed, accessibility, technical quality and search readiness, measured by Google PageSpeed Insights and explained plainly.',
    },
    pricing: {
      title: 'Pricing — what a website or web app costs | RENOVO',
      description:
        'What a website costs with us: €1,200 fixed for up to six pages, from €1,900 with content management, web apps from €4,900. Care €39 a month.',
    },
    imprint: {
      title: 'Imprint — legal notice | RENOVO AI Web Studio',
      description:
        'Legal notice for RENOVO AI Web Studio under § 5 DDG: service provider, contact details, VAT information and responsibility for editorial content.' },
    privacy: {
      title: 'Privacy policy — no cookies, no tracking | RENOVO',
      description: 'How RENOVO handles data: no cookies, no analytics, self-hosted fonts, and exactly what the website check and the chat assistant transmit. Your GDPR rights.',
    },
  },

  nav: {
    items: [
      { page: 'relaunch', label: 'Relaunch' },
      { page: 'ai', label: 'AI assistant' },
      { page: 'apps', label: 'Web apps' },
      { page: 'work', label: 'Work' },
      { page: 'home', hash: 'references', label: 'References' },
      { page: 'pricing', label: 'Pricing' },
      { page: 'about', label: 'Studio' },
      { page: 'check', label: 'Free check' },
    ],
    cta: 'Start a project',
    menuLabel: 'Main navigation',
    langsLabel: 'Language',
    homeAria: 'RENOVO — home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  footer: {
    blurb:
      'An AI-first web studio. We rebuild outdated business websites, add AI assistants, and develop web apps with real backends.',
    servicesLabel: 'Services',
    studioLabel: 'Studio',
    contactLabel: 'Contact',
    locations: 'Fürth · Nürnberg metro area, Germany ↔ Medellín, Colombia',
    legalImprint: 'Imprint',
    legalPrivacy: 'Privacy',
    colophon: 'Built by hand with an AI-first workflow. No trackers, no cookies.',
  },

  whatsapp: {
    label: 'WhatsApp',
    aria: 'Write to us on WhatsApp',
    prefill: 'Hello RENOVO — I have a question about my website.',
  },

  home: {
    eyebrow: 'Website relaunch · AI assistants · Web apps',
    headline: ['Modern websites.', 'Real web apps.'],
    sub: 'We modernise outdated business websites, build sites with an AI assistant that answers your customers around the clock, and develop web apps with real backends — in weeks, not quarters.',
    ctaPrimary: 'Get a free website review',
    ctaSecondary: 'See the work',
    checkNote: 'Free, no sign-up. Google’s own measurements in about 30 seconds.',
    checkPrivacyNote:
      'Nothing is sent until you press the button. Then the address and your IP address go to Google PageSpeed Insights.',
    facts: [
      { value: '3–5 weeks', label: 'from kickoff to launch' },
      { value: '100/100', label: 'typical Lighthouse score' },
      { value: 'DE · EN · ES', label: 'multilingual by default' },
    ],
    transformer: {
      before: 'Before',
      after: 'After',
      showBefore: 'show the old website',
      showAfter: 'show the new website',
      hint: 'Drag to compare — the old website on the left, the one we built on the right.',
      pickLabel: 'Choose a relaunch to compare',
      projects: [
        { key: 'kreisel', label: 'Therapiezentrum am Kreisel', status: 'Live', alt: 'The old and the new home page of Therapiezentrum am Kreisel, a therapy practice in Herzogenaurach', link: { label: 'therapie-am-kreisel.de', url: 'https://www.therapie-am-kreisel.de' } },
        { key: 'physio', label: 'Physio & Ergo Fürth', status: 'Live', alt: 'The old and the new home page of Physio & Ergo am Fürther Hauptbahnhof, a therapy practice in Fürth', link: { label: 'physio-und-ergo-fuerth.de', url: 'https://www.physio-und-ergo-fuerth.de' } },
        { key: 'bauernfeind', label: 'Betten Bauernfeind', status: 'Live', alt: 'The old and the new home page of Betten Bauernfeind, a bed shop in Fürth', link: { label: 'bettenbauernfeind.de', url: 'https://bettenbauernfeind.de' } },
        { key: 'homemed', label: 'HomeMed', status: 'Live', alt: 'The old and the new home page of HomeMed, a school for naturopathic practitioners', link: { label: 'homemed.info', url: 'https://homemed.info' } },
        { key: 'davidleutert', label: 'David Leutert', status: 'With the client for review', alt: 'The old and the new home page of David Leutert, an illustrator and lettering artist in Berlin' },
      ],
    },
    services: {
      eyebrow: 'What we do',
      title: 'How we create, optimise and modernise your web presence.',
      intro:
        'Every project starts with the same question: what does your business actually need to win more customers online?',
      more: 'Learn more',
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Real projects. See exactly what we built.',
      intro: 'Websites that are online and in use every day, from therapy practices to a songwriter.',
      more: 'All work',
    },
    process: {
      eyebrow: 'How it works',
      title: 'Four steps. No agency overhead.',
      steps: [
        {
          title: 'Free review',
          body: 'Send us your current website. You get an honest assessment of what is worth changing — and what is not.',
        },
        {
          title: 'Fixed proposal',
          body: 'Scope, price and launch date in plain language. No hourly billing, no surprises at the end.',
        },
        {
          title: 'Build',
          body: 'You see the real thing after the first week, and every week after that. Feedback goes straight in.',
        },
        {
          title: 'Launch & handover',
          body: 'Deployed, documented and yours. We stay available for changes if you want us to.',
        },
      ],
    },
    references: {
      title: 'What our clients say.',
      intro: 'In their own words, from the people whose websites we built.',
      pause: 'Pause',
      play: 'Play',
      items: [
        {
          key: 'kreisel',
          client: 'Therapiezentrum am Kreisel',
          approvedOn: '2026-12-18',
          logo: { width: 180, height: 192 },
          url: 'https://www.therapie-am-kreisel.de',
          quote:
            'Our new website finally shows what we stand for: neurology, physiotherapy and occupational therapy, clear and modern. We were involved at every step, and it went faster than we thought possible.',
        },
        {
          key: 'physio',
          client: 'Physio & Ergo am Fürther Hauptbahnhof',
          approvedOn: '2026-12-18',
          logo: { width: 751, height: 192 },
          url: 'https://www.physio-und-ergo-fuerth.de',
          quote:
            'Working together was easy and always personal. We saw the current version every week and could weigh in right away. The result looks high-end, and it is just as clear on a phone as on a computer.',
        },
        {
          key: 'bauernfeind',
          client: 'Betten Bauernfeind',
          approvedOn: '2026-12-18',
          logo: { width: 489, height: 192 },
          url: 'https://bettenbauernfeind.de',
          quote:
            'After more than 70 years in business, we wanted a website that matches the quality of our craft. That is exactly what we got, with a real eye for detail. And now we can change offers and opening hours ourselves.',
        },
        {
          key: 'homemed',
          client: 'HomeMed Heilpraktikerschule',
          approvedOn: '2026-12-18',
          logo: { width: 334, height: 192 },
          url: 'https://homemed.info',
          quote:
            'Website, member area, course management: a big project, and still the communication was always clear and on equal terms. Our ideas were taken seriously and put into practice quickly.',
        },
        {
          key: 'ikuna',
          client: 'Ikuna Glamping',
          approvedOn: '2026-12-18',
          logo: { width: 316, height: 192 },
          url: 'https://ikunaglamping.com',
          quote:
            'They built our brand and our website together, and it shows: everything carries the calm of the mountains. We always felt part of the process, and the result went beyond what we imagined.',
        },
      ],
    },
  },

  cms: {
    cardTitle: "Websites you edit yourself",
    cardDesc: "Change texts, offers, opening hours or your team whenever you like — in a content management system built around your site, not a bloated all-purpose one.",
    title: "A website you can edit yourself.",
    body: "If your content changes often, we build your site with its own content management system. You sign in, change what you need and publish — no developer, no waiting. We set it up around your actual pages, so you see the fields you use and nothing else.",
    points: [
      "Texts, images, offers and opening hours — edited by you",
      "Set up around your pages: only the fields you actually use",
      "Needs a backend, so it starts at €1,900, with the final price fixed in writing before we begin",
    ],
    exampleTitle: "Example: Betten Bauernfeind",
    exampleText: "A family-run bed shop in Fürth, built with Wagtail: the owners can update offers and opening hours themselves.",
    exampleLink: "See the project",
  },

  services: {
    relaunch: {
      navLabel: 'Relaunch',
      cardTitle: 'Website relaunch & modernisation',
      cardDesc:
        'Your site looks like 2014 and loads like it too. We rebuild it — same business, current standards, and if you like an editing system you run yourself.',
      eyebrow: 'Service 01',
      title: 'A website that finally matches your business.',
      lead: 'Most business websites were built years ago, by someone who has since moved on. They load slowly, break on phones, and quietly send customers to competitors. We rebuild them from the ground up — for practices, trades, law firms and shops in Fürth, Nürnberg and the wider region, and remotely for clients anywhere.',
      problem: {
        title: 'What an outdated website costs you',
        body: 'Visitors decide in seconds. A slow, cluttered or mobile-broken site tells them your business is behind the times, whether that is true or not. Search engines rank it lower, so fewer people find you at all. And every enquiry that does not happen is invisible — you never see the customer who left.',
      },
      solution: {
        title: 'What we do about it',
        body: 'We keep what works about your business and rebuild everything around it: a clear structure, honest copy, fast modern code, and a design that looks current for years rather than months. Your content comes across, your search rankings are protected, and the new site is built so a non-technical person can keep it running. If you want to change text, offers or opening hours yourself, we build the site with its own content management system — shaped around your content, with nothing in it you will never use.',
      },
      includesLabel: 'What is included',
      includes: [
        'Design and development from one hand',
        'Mobile-first, tested on real devices',
        'Excellent Core Web Vitals and technical SEO',
        'Multilingual where you need it (DE / EN / ES)',
        'Existing content migrated, nothing lost',
        'Accessible markup and GDPR-clean hosting setup',
        'Deployment, documentation and handover',
      ],
      forWhomLabel: 'A good fit if',
      forWhom: [
        'Your site was last redesigned more than four years ago',
        'It looks wrong or is hard to use on a phone',
        'You are embarrassed to send the link to a new customer',
        'Nobody in the company knows how to change the text',
      ],
      faqLabel: 'Common questions',
      faq: [
        {
          q: 'How long does a relaunch take?',
          a: 'Most business websites go from kickoff to launch in three to five weeks. Larger sites with many pages or several languages take longer — you get a fixed date in the proposal either way.',
        },
        {
          q: 'Will we lose our Google rankings?',
          a: 'No. Existing URLs are mapped and redirected, content and metadata come across, and the new site is technically stronger than the old one. Rankings usually improve rather than drop.',
        },
        {
          q: 'Can we edit the site ourselves afterwards?',
          a: 'Yes. We agree upfront which parts you want to change yourself. For a few lines of text that can be a simple setup; if you update content regularly, we build the site with its own content management system: your pages, offers, opening hours or team as clear forms, nothing else to learn. The bed shop Betten Bauernfeind, for example, has one for its offers and opening hours. We walk you through it at handover. A site with its own editing system needs a backend; it starts at €1,900.',
        },
        {
          q: 'What does it cost?',
          a: 'A relaunch of a website with up to six pages is €1,200 fixed; with its own content management system it starts at €1,900. The prices are published, so you can check before you write to us. Bigger or more complex relaunches are scoped individually, and you still get one fixed price before anything starts.',
        },
      ],
    },

    ai: {
      navLabel: 'AI assistant',
      cardTitle: 'Websites with a built-in AI assistant',
      cardDesc:
        'Your new site can ship with a chat assistant that answers customer questions from your own content, day and night.',
      eyebrow: 'Service 02',
      title: 'A website that answers questions while you sleep.',
      lead: 'The same questions arrive again and again: what do you offer, what does it cost, when are you open, do you take my insurance. We build websites with a chat assistant that answers them from your own content — so your customers get a reply immediately and you get your evenings back.',
      problem: {
        title: 'The questions never stop',
        body: 'Every enquiry that could have been answered by your website ends up as a phone call, an email or a lost customer who did not feel like asking. Outside opening hours it is worse: people looking at your site at nine in the evening simply leave, and you never know they were there.',
      },
      solution: {
        title: 'An assistant that actually knows your business',
        body: 'When we build your website, we can include a chat assistant trained on your own content — your services, prices, opening hours and frequently asked questions. It answers in the visitor\'s language, points them to the right page, and tells them how to get in touch when a question needs a human. You stay in control of what it knows and what it says.',
      },
      includesLabel: 'What is included',
      includes: [
        'A chat assistant built into the website we deliver',
        'Trained on your own services, prices and FAQs',
        'Answers in German, English and Spanish',
        'Hands over to email or phone for anything it should not answer',
        'You decide the tone and the boundaries',
        'Straightforward to update as your business changes',
      ],
      forWhomLabel: 'A good fit if',
      forWhom: [
        'You answer the same handful of questions every week',
        'Customers browse your site outside business hours',
        'Your services need explaining before someone books',
        'You serve customers in more than one language',
      ],
      faqLabel: 'Common questions',
      faq: [
        {
          q: 'Can you add an assistant to our existing website?',
          a: 'Our focus is building new websites that include an assistant from the start — that way it fits the design, the content and the way the site is structured. If you already have a site, the honest recommendation is usually a relaunch with the assistant included.',
        },
        {
          q: 'Will it make things up?',
          a: 'It answers from the content you give it and is set up to say it does not know rather than invent an answer, pointing the visitor to a real contact instead. We test this together before launch.',
        },
        {
          q: 'Is it GDPR-compliant?',
          a: 'The setup is chosen with German data protection requirements in mind, disclosed in your privacy policy, and kept to the minimum data needed to answer a question. We go through the details with you before launch.',
        },
        {
          q: 'What does it cost to run?',
          a: 'There is a small monthly cost for the assistant itself, which depends on how many conversations it handles. You get a realistic estimate in the proposal.',
        },
      ],
    },

    apps: {
      navLabel: 'Web apps',
      cardTitle: 'Web apps with real backends',
      cardDesc:
        'Booking systems, customer portals, dashboards, MVPs — production software with a database behind it, not prototypes.',
      eyebrow: 'Service 03',
      title: 'When a website is not enough.',
      lead: 'Some businesses need software, not pages: something that stores data, has logins, sends emails, and does real work. We build full-stack web applications — with a database, an API and authentication — and ship them to production.',
      problem: {
        title: 'Spreadsheets stop scaling',
        body: 'Bookings live in one person\'s calendar. Customer data sits in a spreadsheet nobody trusts. Processes exist only in someone\'s head. It works until it does not — and off-the-shelf tools either do not fit how you actually work or cost more every year as you grow.',
      },
      solution: {
        title: 'Software shaped around your business',
        body: 'We build the application your business actually needs: booking and scheduling, customer portals, internal dashboards, or the first version of a product you want to take to market. An AI-first workflow means what used to take a team a quarter takes weeks — with the engineering fundamentals still in place underneath: proper data modelling, authentication, tests, and a deployment you can rely on.',
      },
      includesLabel: 'What is included',
      includes: [
        'Full-stack development: frontend, API, database',
        'User accounts and authentication where needed',
        'Honest scoping with fixed milestones',
        'Production deployment, monitoring and backups',
        'Documentation and a real handover',
        'Built to grow past your first hundred customers',
      ],
      forWhomLabel: 'A good fit if',
      forWhom: [
        'You are running the business on spreadsheets and calendars',
        'Off-the-shelf software almost fits, but not quite',
        'You are a founder who needs a first version in front of users',
        'Your team repeats the same manual process every day',
      ],
      faqLabel: 'Common questions',
      faq: [
        {
          q: 'How long does an MVP take?',
          a: 'A focused first version typically takes four to eight weeks. We deliberately cut scope to the smallest thing that is genuinely useful, then build from there once real users have touched it.',
        },
        {
          q: 'Who owns the code?',
          a: 'You do, completely. Everything is handed over with documentation, and nothing is locked to us.',
        },
        {
          q: 'What technology do you use?',
          a: 'Proven, boring-in-a-good-way tools: TypeScript, modern web frameworks, PostgreSQL, containerised deployment. The stack is chosen to fit the project and to be maintainable by any competent developer later.',
        },
        {
          q: 'Can you take over an existing project?',
          a: 'Often yes. We start with a short review of the codebase and tell you honestly whether continuing or rebuilding is the better investment.',
        },
      ],
    },
  },

  work: {
    eyebrow: 'Work',
    title: 'Websites in use every day.',
    intro:
      'Live websites we designed and built for businesses, freelancers and artists — plus what the studio is working on right now.',
    visitLabel: 'Visit live site',
    readLabel: 'Read case study',
    casesEyebrow: 'Live client work',
    casesTitle: 'Multiple clients rely on these sites today',
    casesIntro:
      'These sites are online and in daily use. Read how they were built, or visit them directly.',
    liveBadge: 'Live',
    buildsEyebrow: 'Current builds',
    buildsTitle: 'What the studio is building right now',
    capabilities: {
      title: "What these projects can do.",
      intro: "Beyond the look: features we have built and tested in the projects above — and can build for you.",
      proofLabel: "In",
      items: [
        { title: "Online booking", desc: "Availability calendar, booking flow and a calendar that stays in sync with Airbnb.", proof: "Ikuna Glamping" },
        { title: "Member areas & online courses", desc: "Logins, course access per booking, video lessons, live seminars with calendar invites and a forum.", proof: "HomeMed" },
        { title: "Moving off a website builder", desc: "Every old address is redirected, so existing links and search results keep working.", proof: "Therapiezentrum am Kreisel · Physio & Ergo Fürth · HomeMed · Fritz Lösel" },
        { title: "No cookies, no tracking", desc: "No requests to third parties: maps and 360° tours load only when the visitor clicks.", proof: "Therapiezentrum am Kreisel · Fritz Lösel" },
        { title: "Accessibility, tested", desc: "Automated WCAG checks on every page in light and dark mode, plus an accessibility statement.", proof: "Therapiezentrum am Kreisel" },
        { title: "Blog & job listings", desc: "Articles in two languages with an RSS feed, and a careers page.", proof: "Physio & Ergo Fürth" },
        { title: "Multilingual", desc: "German, English, Spanish — with translated page addresses for search engines.", proof: "Physio & Ergo Fürth · Ikuna Glamping · Yo Soy Tattoo" },
        { title: "Secure logins & backups", desc: "Two-factor sign-in, lockout after failed attempts, nightly encrypted backups with restore tests.", proof: "Betten Bauernfeind · HomeMed" },
        { title: "AI beyond chat", desc: "AI agents on a project board that connects to Claude, and AI image analysis that helps prepare tattoo quotes.", proof: "Kanbot · Trazo" },
      ],
    },
    buildsIntro:
      'Client projects in flight and the products we develop in-house. Ask us about any of them.',
    newTab: 'opens in a new tab',
    builds: [
      {
        key: 'davidleutert',
        client: 'David Leutert',
        sector: 'Illustration & lettering · Berlin',
        desc: 'A bilingual portfolio and archive for a Berlin illustrator and lettering artist: close to 190 pages of commissioned and personal work, with a hero that replays his actual drawing process — pencil sketch, ink, flat colour, finished print.',
        status: 'With the client for review',
        imageAlt: 'Home page of the David Leutert portfolio, showing a bold hand-lettered print',
      },
      {
        key: 'fritzloesel',
        client: 'Fritz Lösel',
        sector: 'Therapy practice · Fürth',
        desc: 'A full relaunch for a practice for systemic and sexual therapy: calm, clear, German and English. No cookies, no trackers and no external requests at all — so the site needs no cookie banner.',
        status: 'Ready to launch',
        preview: { url: 'https://micromegass.github.io/fritzloesel/', label: 'See the preview' },
        imageAlt: 'Home page of the Fritz Lösel therapy practice website',
      },
      {
        key: 'yosoytattoo',
        client: 'Yo Soy Tattoo Medellín',
        sector: 'Tattoo studio & academy · Medellín',
        desc: 'A Spanish-first website with an English mirror for a tattoo studio and academy — including a built-in AI assistant that answers questions about courses, services and location, and hands over to WhatsApp instead of guessing.',
        status: 'Ready to launch',
        imageAlt: 'Home page of the Yo Soy Tattoo website with the chat assistant button in the corner',
      },
      {
        key: 'harmonia',
        client: 'Harmonia Baila',
        sector: 'Dance academy · Medellín',
        desc: 'A bilingual Spanish–English website for a dance academy led by a university-trained professional dancer: salsa, bachata and more rhythms, classes for kids and adults, schedules, a gallery, and trial-class booking over WhatsApp.',
        status: 'With the client for review',
        preview: { url: 'https://micromegass.github.io/harmonia/es/', label: 'See the preview' },
        imageAlt: 'Home page of the Harmonia Baila dance academy website, with a dancing couple beside the headline',
      },
      {
        key: 'trazo',
        client: 'Trazo',
        sector: 'Studio product · in-house',
        desc: 'Pricing software for professional tattoo artists. It turns hours, materials and complexity into a defensible price range, shows exactly how it got there, and exports a branded quote. Three languages, three currencies.',
        status: 'In development',
        imageAlt: 'A Trazo price quote showing how a tattoo was assessed and priced',
      },
      {
        key: 'kanbot',
        client: 'Kanbot',
        sector: 'Studio product · in-house',
        desc: 'Kanban boards where AI agents are teammates. An agent column picks up tickets — research, drafts, plans — posts its result as a comment and asks when it is stuck. Nothing leaves the board until a person approves it.',
        status: 'In use · in development',
        imageAlt: 'A Kanbot board: To Do, In Progress and Done columns next to an AI agent column working through its tickets',
      },
    ],
  },

  cases: {
    physio: {
      client: 'Physio & Ergo am Fürther Hauptbahnhof',
      sector: 'Healthcare · Germany',
      url: 'https://www.physio-und-ergo-fuerth.de',
      urlLabel: 'physio-und-ergo-fuerth.de',
      imageAlt: 'Treatment room at the physiotherapy practice in Fürth',
      cardTitle: 'The website of a therapy practice in Fürth',
      cardDesc:
        'Website and digital presence for a physiotherapy and occupational therapy practice in Fürth — every treatment and every therapist, in plain language.',
      metrics: [
        { value: 'Website', label: 'design & build' },
        { value: 'Mobile-first', label: 'built for phones' },
      ],
      title: 'The website of a therapy practice in Fürth',
      summary:
        'A physiotherapy and occupational therapy practice at Fürth central station needed more than a business card on the web. We designed and built the website: the full treatment range explained in plain language, the team introduced personally, and everything easy to find on a phone.',
      specs: [
        { label: 'Sector', value: 'Healthcare · Germany' },
        { label: 'Scope', value: 'Website design & development' },
        { label: 'Languages', value: 'German' },
        { label: 'Status', value: 'Live' },
      ],
      sections: [
        {
          heading: 'What problem was the practice trying to solve?',
          body: 'Patients looking for a therapy practice want three things fast: what do you treat, who treats it, and how do I reach you. Most practice websites bury all three. The site had to answer them immediately, in language a patient actually uses rather than clinical shorthand.',
        },
        {
          heading: 'What did RENOVO build for the practice?',
          body: 'A fast, warm, mobile-first website covering the full range of physiotherapy and occupational therapy services, with the team introduced personally and contact details always within reach. Most patients arrive on a phone, so the layout, tap targets and loading behaviour were designed for that first.',
        },
        {
          heading: 'Why does it work?',
          body: 'Every decision came from the practice side rather than the design side: which treatments to feature, how to phrase questions about insurance and prescriptions, what a new patient needs to know before getting in touch. The site is structured so the practice can add treatments and team members later without calling a developer.',
        },
      ],
      outcomeLabel: 'What the website does',
      outcomes: [
        'Explains every treatment in language patients understand',
        'Introduces the full team and each specialty clearly',
        'Works properly on the phones most patients arrive on',
      ],
    },
    ikuna: {
      client: 'Ikuna Glamping',
      sector: 'Hospitality · Colombia',
      url: 'https://ikunaglamping.com',
      urlLabel: 'ikunaglamping.com',
      imageAlt: 'The Ikuna Glamping wordmark on the home page we built, over a dark textured background',
      cardTitle: 'A mountain refuge with a digital front door',
      cardDesc:
        'Brand and image-led booking site for a glamping refuge in Antioquia — fast enough for rural mobile, atmospheric enough to sell the feeling.',
      metrics: [
        { value: 'Brand + Web', label: 'our scope' },
        { value: 'Spanish', label: 'built for its market' },
      ],
      title: 'A mountain refuge with a digital front door',
      summary:
        'Ikuna is a glamping refuge in the mountains of San Vicente Ferrer, Antioquia, an hour from Medellín. The brand and the website were built together: a calm, image-led experience in Spanish that turns wanderlust into bookings.',
      specs: [
        { label: 'Sector', value: 'Hospitality · Colombia' },
        { label: 'Scope', value: 'Brand · Website · Booking flow' },
        { label: 'Languages', value: 'Spanish' },
        { label: 'Status', value: 'Live and operating' },
      ],
      sections: [
        {
          heading: 'What problem was the refuge trying to solve?',
          body: 'Glamping sells a feeling. A slow, cluttered website kills that feeling before a guest has seen the mountains. The site had to be atmospheric, fast on the rural mobile connections guests actually use, and unmistakably local rather than a generic booking template.',
        },
        {
          heading: 'What did RENOVO build for Ikuna?',
          body: 'An image-led, Spanish-first website built for performance: the story of the place first, practical details second, and booking never more than a tap away. Every photograph, word and section serves the same calm mood as the refuge itself.',
        },
        {
          heading: 'Why does it work?',
          body: 'Nobody books a retreat because of a feature list. They book because the page made them feel the place — so the design spends its budget on atmosphere and speed, and removes everything that competes with the decision to come.',
        },
      ],
      outcomeLabel: 'What it does for the business',
      outcomes: [
        'Guests reach the booking step already sold on the experience',
        'Runs fast on the mobile connections guests actually have',
        'The brand, from name to typography, was built alongside the site',
      ],
    },
    kreisel: {
      client: 'Therapiezentrum am Kreisel',
      sector: 'Healthcare · Germany',
      url: 'https://www.therapie-am-kreisel.de',
      urlLabel: 'therapie-am-kreisel.de',
      imageAlt: 'Home page of the new Therapiezentrum am Kreisel website, with a gait-training photo in a round frame',
      cardTitle: 'The relaunch of a therapy practice in Herzogenaurach',
      cardDesc:
        'From an old Wix site to a fast, bilingual website that shows what the practice actually specialises in: physiotherapy and occupational therapy with a focus on neurology.',
      metrics: [
        { value: 'Relaunch', label: 'replacing Wix' },
        { value: 'DE · EN', label: 'two languages' },
      ],
      title: 'The relaunch of a therapy practice in Herzogenaurach',
      summary:
        'Therapiezentrum am Kreisel offers physiotherapy and occupational therapy with an additional focus on neurology. Its old Wix site buried that specialisation in long texts. We rebuilt the website from scratch, in German and English; it has been live since November 2026.',
      specs: [
        { label: 'Sector', value: 'Healthcare · Germany' },
        { label: 'Scope', value: 'Relaunch · design & development · hosting' },
        { label: 'Languages', value: 'German, English' },
        { label: 'Status', value: 'Live' },
      ],
      sections: [
        {
          heading: 'What problem was the practice trying to solve?',
          body: 'The practice treats stroke, Parkinson’s and other neurological conditions, with equipment such as a treadmill with body-weight support. The old website did not show it: pages titled “My Site”, no opening hours, long theory texts. Patients — often older, often on a phone with a relative helping — need three answers fast: can you treat my condition, how do I get there, how do I get an appointment.',
        },
        {
          heading: 'What did RENOVO build for the practice?',
          body: 'A calm, fast website in German and English. Every service is explained in plain language; hours, address and billing sit on the first screen; the 360° tour of the practice and the map load only after a click; and there are no cookies or tracking at all. It runs on the practice’s own server, and changes go live automatically once their checks pass.',
        },
        {
          heading: 'Why does it work?',
          body: 'It is built for the people who use it: one tap to call, clear structure and strong contrast, a light and a dark mode, and an English version for the international families in the area. And it only says what the practice can stand behind — German law on medical advertising rules out healing promises, so the site makes none.',
        },
      ],
      outcomeLabel: 'What the website does',
      outcomes: [
        'Shows the neurological specialisation at first glance',
        'Puts hours, address and a one-tap call on the first screen',
        'Serves German and English visitors without cookies or tracking',
      ],
    },
    bauernfeind: {
      client: "Betten Bauernfeind",
      sector: "Retail · Germany",
      url: 'https://bettenbauernfeind.de',
      urlLabel: 'bettenbauernfeind.de',
      imageAlt: "Home page of the new Betten Bauernfeind website: the handwritten logo and drifting feathers on a deep blue background",
      cardTitle: "The relaunch of a family bed shop in Fürth",
      cardDesc:
        "A new website for a bed shop with more than 70 years behind it. The family can change offers, opening hours and news itself, in a content management system built for the shop.",
      metrics: [
        { value: "Relaunch", label: "design & build" },
        { value: "CMS", label: "edited by the shop" },
      ],
      title: "The relaunch of a family bed shop in Fürth",
      summary:
        "Betten Bauernfeind has been a family business in Fürth since 1954: beds, mattresses and slatted frames, with its own feather cleaning and sewing studio. We rebuilt the website from scratch, with a content management system the family can use without a developer. It has been live since December 2026.",
      specs: [
        { label: "Sector", value: "Retail · Germany" },
        { label: "Scope", value: "Relaunch · design & development · content management" },
        { label: "Languages", value: "German" },
        { label: "Status", value: "Live" },
      ],
      sections: [
        {
          heading: "What did the shop need?",
          body: "Customers mostly want three things: the phone number, the address and whether the shop is open right now. On the old website, special closing days sat in running text, and the offers existed only as a PDF to download, so none of the products or prices could be read on the page. And because offers change regularly, the family needed to be able to publish them itself.",
        },
        {
          heading: "What did RENOVO build?",
          body: "A website in the shop’s own blue, with the feather from its logo drifting across the first screen. The family signs in to a content management system made for this shop, where offers, opening hours, closing days, news and products are plain forms. An offer has an end date and disappears by itself when it is over, and Bavarian public holidays count as closed without anyone entering them.",
        },
        {
          heading: "Why does it work?",
          body: "It puts the phone call first, because that is how the shop likes to talk to its customers. Offers appear on the page as text that people and search engines can read. There are no cookies, no tracking and no requests to third parties: even the map is a drawing made for this site. And anyone who prefers a still page can pause the feathers with one button.",
        },
      ],
      outcomeLabel: "What the website does",
      outcomes: [
        "Shows on every page whether the shop is open right now",
        "Lets the family change offers, opening hours and news without a developer",
        "Runs without cookies, tracking or requests to third parties",
      ],
    },
    homemed: {
      client: "HomeMed Heilpraktikerschule",
      sector: "Education · Germany",
      url: 'https://homemed.info',
      urlLabel: 'homemed.info',
      imageAlt: "Home page of the new HomeMed website: a lecturer teaching a class, with the headline about preparing for the naturopath exam",
      cardTitle: "Website and member area for a naturopath school",
      cardDesc:
        "From Wix to a website with its own member area: teaching videos, course material, live seminars and a forum behind a login, run by the school itself.",
      metrics: [
        { value: "Web app", label: "website with member area" },
        { value: "14", label: "course days online" },
      ],
      title: "Website and member area for a naturopath school",
      summary:
        "HomeMed Heilpraktikerschule prepares students for the German naturopathic practitioner exam, online and in person. We replaced its Wix site with a new website and a member area built around the way the school teaches. Both have been live since December 2026.",
      specs: [
        { label: "Sector", value: "Education · Germany" },
        { label: "Scope", value: "Relaunch · web app · member area" },
        { label: "Languages", value: "German" },
        { label: "Status", value: "Live" },
      ],
      sections: [
        {
          heading: "What did the school need?",
          body: "Students book different things: the online course, an intensive course, exam preparation or a single course day. Each booking opens different videos, documents and live seminars. The school needed one place for all of it, and a way to run it day to day without a developer.",
        },
        {
          heading: "What did RENOVO build?",
          body: "A public website with courses, dates and prices, and a member area behind the login: 14 course days with teaching videos and PDFs, recordings of the live seminars, exam preparation, a forum and a personal calendar. The team gives each member access to what they booked and looks after courses, dates and prices in its own administration area. Reminders before live seminars go out automatically.",
        },
        {
          heading: "Why does it work?",
          body: "Access follows the booking: every page and every download checks what the member is entitled to, and staff sign in with two-factor authentication. The addresses of the old Wix site are redirected, so existing links keep working. Encrypted backups run every night, and a weekly test checks that they can be restored.",
        },
      ],
      outcomeLabel: "What the website does",
      outcomes: [
        "Gives each member the content they booked",
        "Lets the team manage members, courses, dates and prices itself",
        "Keeps old links working after the move from Wix",
      ],
    },
    brickwater: {
      client: 'Brickwater',
      sector: "Music · Germany",
      url: 'https://www.brickwater.de',
      urlLabel: 'brickwater.de',
      imageAlt: "Home page of the Brickwater website: the name in watercolour tones, the next show date, a song player and a black-and-white photo of the singer at the microphone",
      cardTitle: "The website of a songwriter from Nuremberg",
      cardDesc:
        "A relaunch for the indie-folk solo project Brickwater: music, lyrics, videos and show dates in German and English, in the colours of the record sleeve.",
      metrics: [
        { value: "Relaunch", label: "replacing a 2018 one-pager" },
        { value: "DE · EN", label: "two languages" },
      ],
      title: "The website of a songwriter from Nuremberg",
      summary:
        "Brickwater is the indie, folk and punk solo project of a songwriter from Nuremberg. The old website was a single page from 2018. We rebuilt it as a bilingual site around the music itself: releases with lyrics, videos, a gallery and show dates. It has been live since September 2026.",
      specs: [
        { label: "Sector", value: "Music · Germany" },
        { label: "Scope", value: "Relaunch · design & development" },
        { label: "Languages", value: "German, English" },
        { label: "Status", value: "Live" },
      ],
      sections: [
        {
          heading: "What did the artist need?",
          body: "A musician’s website has a few clear jobs: let people hear the songs, read the lyrics, see when the next show is and get in touch for a booking. The old single page from 2018 did little of that, and keeping show dates current should not need a developer.",
        },
        {
          heading: "What did RENOVO build?",
          body: "A site that looks like the record. Every colour is sampled from the sleeve of the album, and each release page takes its colours from its own cover. Every song opens its lyrics in a panel, one song plays right at the top of the home page, and a gallery shows the photos. Show dates come straight from the artist’s Bandsintown profile: he enters a show there and it appears on the website within about fifteen minutes.",
        },
        {
          heading: "Why does it work?",
          body: "It respects both the artist and the visitor. The artist updates his shows where he already manages them, and nothing else needs maintaining. Visitors get a fast site with no cookies, no tracking and no consent banner: videos and the music player load only after a click. It is hosted in Germany.",
        },
      ],
      outcomeLabel: "What the website does",
      outcomes: [
        "Presents every release with its tracklist and lyrics",
        "Shows upcoming concerts without anyone editing the site",
        "Runs in German and English without cookies or tracking",
      ],
    },
  },

  caseMeta: {
    eyebrow: 'Case study',
    specLabel: 'Project at a glance',
    backLabel: 'All work',
    nextLabel: 'Next case study',
  },

  about: {
    eyebrow: 'The studio',
    title: 'Small studio. Senior work. AI-first workflow.',
    lead: 'RENOVO is a deliberately small web studio working between Germany and Colombia. Small means you always talk to the person who builds your project. AI-first means work that used to take a team a quarter now takes weeks — without giving up the engineering fundamentals underneath.',
    principlesLabel: 'How we work',
    principles: [
      {
        title: 'We tell you what we would not build',
        body: 'Sometimes the honest answer is that you need less software than you expected, or a different thing entirely. You get that answer before you get an invoice.',
      },
      {
        title: 'You see the real thing early',
        body: 'No slide decks standing in for progress. There is a working website or application on a real URL from the first week, and it gets better every week.',
      },
      {
        title: 'Plain language, always',
        body: 'You should never need a translator to understand what you are paying for. Every proposal, update and handover is written so a non-technical owner can follow it.',
      },
      {
        title: 'Fast is a feature',
        body: 'Every site we ship targets top Lighthouse scores. Speed is not vanity: it decides how you rank, how long visitors stay, and how many of them become customers.',
      },
    ],
    personEyebrow: 'Behind the studio',
    personTitle: 'Axel Braunschweiger',
    personLead:
      'Teacher, university lecturer, developer, founder — the path here was not a straight line, and that turns out to be the point. Running two businesses teaches you what software has to earn; teaching teaches you how to explain it without jargon.',
    portraitAlt: 'Portrait of Axel Braunschweiger, founder of RENOVO',
    timelineLabel: 'The path here',
    timeline: [
      {
        period: 'The foundation',
        title: 'Teacher of English, Economics & Philosophy',
        body: 'Studied English, Economics and Philosophy, then taught. Standing in front of a room teaches you something no bootcamp can: how to make something complex actually land. That skill still shows up every day, in proposals and in explaining AI to sceptical business owners.',
      },
      {
        period: 'Medellín',
        title: 'Lecturer at Universidad EAFIT, Colombia',
        body: 'Two years teaching at Universidad EAFIT in Medellín. Somewhere between lectures came the first lines of code — and then the instructor-led bootcamp at Make it Real: twelve intensive weeks of Ruby, Rails, JavaScript and shipping real projects.',
      },
      {
        period: 'Germany',
        title: 'Full-stack developer at heatbeat engineering',
        body: 'Full-stack development at heatbeat engineering GmbH: Python, Django, PostgreSQL, React, Docker. Ownership of features across the whole cycle — architecture, APIs, data visualisation, deployment. Production software, production responsibility.',
      },
      {
        period: 'Founding',
        title: 'Two companies, two websites',
        body: 'Founded a physiotherapy and occupational therapy practice in Fürth, and co-founded Ikuna Glamping in the Colombian mountains — building the digital presence for both. Running businesses changes how you build software: you start thinking in revenue, operations and customer trust rather than features.',
      },
      {
        period: 'Now',
        title: 'RENOVO',
        body: 'The studio brings both halves together: senior engineering fundamentals with an AI-first workflow, aimed at businesses that need their web presence to finally do its job. This website is built exactly that way.',
      },
    ],
    facts: [
      { label: 'Based in', value: 'Fürth, Germany ↔ Medellín, Colombia' },
      { label: 'Working languages', value: 'German · English · Spanish' },
      { label: 'Focus', value: 'Relaunches · AI assistants · Web apps' },
      { label: 'Workflow', value: 'AI-first, engineering-grounded' },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Send us your website. Get an honest verdict.',
    body: 'Write one email with your current website address and what is bothering you about it. You get a short, free review of what is holding it back and what a relaunch would realistically involve — no pitch deck, no obligation.',
    emailLabel: 'Write to',
    availability: 'Currently taking on projects',
    languagesNote: 'In German, English or Spanish — whichever is easiest for you.',
    reviewTitle: 'What the free review covers',
    reviewBody:
      'Speed and mobile behaviour, how you appear in search, how clearly the site explains what you do, and the two or three changes that would make the biggest difference. If a relaunch is not worth it for you, we will say so.',
    includeTitle: 'What to put in your first email',
    include: [
      'Your current website address, if you have one',
      'What your business does, in a sentence or two',
      'What is bothering you about the site today',
      'Roughly when you would like to launch',
      'Whether you need more than one language',
    ],
    nextTitle: 'What happens next',
    next: [
      {
        title: 'You get a reply, usually within one working day',
        body: 'From the person who would build the project, not a sales inbox. If we are not the right fit, we say so early and point you somewhere better.',
      },
      {
        title: 'A short call if it makes sense',
        body: 'Thirty minutes to understand the business behind the website. No presentation, no pressure, and no charge.',
      },
      {
        title: 'A written proposal with a fixed price',
        body: 'Scope, price and launch date in plain language, so you can decide with everything in front of you.',
      },
    ],
  },

  cta: {
    eyebrow: 'Next step',
    title: 'Let’s find out what your website could be doing for you.',
    body: 'A relaunch, an AI assistant, a web app — or just an honest second opinion. The first conversation is free and refreshingly jargon-free.',
    button: 'Start a project',
  },

  pricing: {
    eyebrow: 'Pricing',
    title: 'What a website costs with us.',
    lead: 'We publish our prices: a fixed one for websites, starting prices for everything with a backend. You know before the first call whether we fit your budget — no hourly billing, no surprise invoice at the end.',
    promise: 'The price we name is the price you pay. If we find during the project that your site needs more than we agreed, we say so and you decide — we never add it silently.',
    buildsLabel: 'Websites and web apps',
    tiers: [
      {
        name: 'Website',
        price: '€1,200',
        priceNote: 'fixed price, plus VAT',
        links: [
          { label: 'Therapiezentrum am Kreisel', url: 'https://www.therapie-am-kreisel.de' },
          { label: 'Physio & Ergo Fürth', url: 'https://www.physio-und-ergo-fuerth.de' },
        ],
        desc: 'A complete website of up to six pages, without a backend: services, team, prices, contact. Built the same way as our sites for the Therapiezentrum am Kreisel and Physio & Ergo Fürth.',
        timeLabel: 'Typical timeline',
        time: '2–4 weeks',
        includesLabel: 'Included',
        includes: [
          'Design made for your business, not a template',
          'Up to six pages, each designed for its own job',
          'We work out the structure with you before building',
          'Hand-coded, works on every phone and screen size',
          'Contact, opening hours, map and directions',
          'Imprint and privacy policy pages set up',
          'Speed, accessibility and search basics done properly',
          'Domain connected, site put live, two rounds of changes',
        ],
        featured: true,
      },
      {
        name: 'Website with content management',
        from: 'from',
        price: '€1,900',
        priceNote: 'starting price, plus VAT',
        links: [{ label: 'Betten Bauernfeind', url: 'https://bettenbauernfeind.de' }],
        desc: 'Everything in the website, plus a content management system built around your pages: you sign in and change texts, images, offers and opening hours yourself. Our example is the bed shop Betten Bauernfeind.',
        timeLabel: 'Typical timeline',
        time: '3–6 weeks',
        includesLabel: 'Included',
        includes: [
          'Everything in the website',
          'Your own sign-in to edit texts, images, offers and opening hours',
          'Only the fields you actually use, nothing else to learn',
          'Backend and database set up and secured',
          'A walkthrough at handover',
          'The final price depends on how much you want to edit, and is fixed in writing before we start',
        ],
      },
      {
        name: 'Web app',
        from: 'from',
        price: '€4,900',
        priceNote: 'starting price, plus VAT',
        desc: 'Software with a real backend: customer portals, booking systems, member areas, internal tools. No two are alike, so we talk first and then give you one fixed price.',
        timeLabel: 'How it works',
        time: 'Free first conversation, then a fixed quote',
        includesLabel: 'How we quote it',
        includes: [
          'We talk through what the software actually has to do',
          'You get a written scope with one fixed price before anything starts',
          'Larger projects are split into stages you can stop after',
          'No hourly billing here either',
        ],
      },
    ],
    tiersNote: 'Online shops and websites with our built-in AI assistant have no list price: they depend too much on the details, so we quote them after a conversation.',
    talkLabel: 'Let’s talk',
    talkCta: 'Tell us about your project',
    careEyebrow: 'After launch',
    careTitle: 'Keeping it online.',
    careIntro: "After launch you only pay for what keeps the site online. Your website is yours either way — you are never locked into us, and you can move it to your own hosting at any time.",
    care: [
      {
        name: "Hosting",
        estimate: "about",
        price: "€10–15",
        priceNote: "per month, plus VAT — a rough estimate, cancel any time",
        desc: "We put your site on a server, connect your domain and keep both running. What you pay follows what the server and domain for your site actually cost; the exact figure is in your proposal before you commit.",
        includesLabel: "Included",
        includes: [
          "Server and domain, set up and renewed for you",
          "Security certificate (https)",
          "One bill, no minimum term",
          "With a content management system or backend the site needs its own server and backups: about €15–25",
          "Prefer your own hosting account? We set the site up there and you pay the host directly, usually €5–10 a month",
        ],
      },
      {
        name: 'Care',
        price: '€39',
        priceNote: 'per month, plus VAT — cancel any time',
        desc: 'For the sites we build: everything that has to happen quietly in the background so the site stays fast, current and online.',
        includesLabel: 'Included',
        includes: [
          'Hosting included: server, domain and certificate',
          'Security and dependency updates',
          'Uptime monitoring and regular backups',
          '30 minutes of small changes each month',
          'We answer within two working days',
        ],
      },
      {
        name: 'More than that',
        price: null,
        priceNote: '',
        desc: 'Faster response times, a bigger monthly budget for changes, regular new landing pages, or a service agreement your business needs in writing.',
        includesLabel: 'Usually this means',
        includes: [
          'Agreed response times instead of best effort',
          'Several hours of changes a month',
          'Content published for you',
          'A named contact for your team',
        ],
      },
    ],
    compare: {
      title: "Rent your website, or own it.",
      intro: "With a website builder you rent: a monthly fee for as long as the site exists, and you build it yourself. With us you pay once for the build, then only for what keeps it online. Typical figures, before VAT:",
      head: ["", "Website builder", "Built by us"],
      rows: [
        { label: "Who builds it", builder: "You do, in your own time", ours: "We do, usually in two to four weeks" },
        { label: "One-off cost", builder: "None", ours: "€1,200 fixed, from €1,900 with content management" },
        { label: "Each month", builder: "About €10–15 on an entry plan, €20–35 to sell online or lift limits", ours: "About €10–15 for server and domain, or €39 with care" },
        { label: "Contract", builder: "Usually a year, paid in advance", ours: "Monthly, cancel any time" },
        { label: "If you leave", builder: "The site stays behind and you start again", ours: "You take it with you: code, design and domain are yours" },
      ],
      note: "A builder is the cheaper route if you want to build the site yourself and your time costs nothing — and if that is you, we will say so. We are for businesses that want it done properly once and then own the result. Builder figures are typical published rates in Germany, December 2026, before VAT. Our hosting figure is an estimate.",
    },
    notesLabel: 'Good to know',
    notes: [
      'All prices are net and exclude VAT.',
      'A “page” means a page with its own address and its own content — a section further down the same page is not a page.',
      'You own everything we build: the code, the design and the domain.',
      "Hosting figures are estimates. The server and domain your site needs decide the real amount, and you see it in your proposal before you commit.",
      'Text and images come from you. If you would rather we wrote the text, say so early and we will quote it separately.',
    ],
    faqLabel: 'Questions about price',
    faq: [
      {
        q: 'Why is this cheaper than the agency down the road?',
        a: 'Because there is no agency around it. No account manager, no project manager, no office to pay for — the person you talk to is the person who builds your website. We also use AI seriously in our own workflow, which makes us faster. That shows up as a shorter timeline and a lower price, not as a worse website.',
      },
      {
        q: 'Is that really the final price?',
        a: 'Yes, for the scope we agree in writing before starting. The price only changes if you ask for something that was not in that scope — and then we tell you what it costs before we do it, never afterwards.',
      },
      {
        q: 'Why “from” for content management and web apps?',
        a: 'Because two projects with the same name can be very different: a form for your opening hours is not a whole product catalogue. The starting price is what the smallest sensible version costs. After a first conversation you get one fixed price in writing, and that is the price you pay.',
      },
      {
        q: 'What if I do not know which one I need?',
        a: 'Send us your current website or just describe your business. We will tell you honestly which of these fits — including when the answer is that you do not need us at all.',
      },
      {
        q: 'Do you take payment in stages?',
        a: 'Half when we start, half when the site goes live. For larger projects we agree stages up front.',
      },
      {
        q: 'What does it cost to run afterwards?',
        a: "About €10–15 a month for server and domain if we host it, or €39 a month with care, hosting included. If you would rather hold the hosting account yourself, you pay the host directly — usually €5–10 a month — and nothing to us. A website with a content management system or a backend needs its own server and backups, so expect about €15–25 for hosting.",
      },
    ],
    updated: 'Prices last updated: December 2026',
  },

  check: {
    eyebrow: 'Free website check',
    title: 'How healthy is your website, really?',
    lead: 'Enter your address and get Google’s own measurements in about half a minute: loading speed, accessibility, technical quality and search readiness — with the biggest problems named in plain language.',
    inputLabel: 'Your website address',
    placeholder: 'your-company.com',
    submit: 'Run the check',
    running: 'Analysing…',
    runningNote: 'Loading your site on a simulated mobile device. This usually takes 20–40 seconds.',
    doneNote: 'The check is complete. Your results are below.',
    privacyNote:
      'Only when you start the check are the address you enter and your IP address sent to the Google PageSpeed Insights API. We do not store either.',
    privacyLink: 'How we handle your data',
    scoresLabel: 'Scores',
    categories: {
      performance: 'Speed',
      accessibility: 'Accessibility',
      bestPractices: 'Best practices',
      seo: 'Search readiness',
    },
    vitalsLabel: 'What visitors experience',
    vitals: {
      lcp: 'Largest content visible',
      cls: 'Layout stability',
      tbt: 'Blocked interaction time',
      si: 'Visually complete',
    },
    opportunitiesLabel: 'Biggest opportunities',
    opportunitiesNone: 'No major technical issues found — a good starting point.',
    opportunitiesNoStandout: 'No single fix stands out — the scores above show where the time goes.',
    savingsLabel: 'potential saving',
    scale: { good: 'Good', ok: 'Needs work', poor: 'Poor', na: 'Could not be measured' },
    errorCta: 'Email us the address instead',
    errorSubject: 'Website check — please run this for me',
    errors: {
      empty: 'Enter your website address first — something like your-company.com.',
      invalid: 'That does not look like a valid website address. Try something like your-company.com.',
      failed: 'The check could not be completed. Please try again in a moment.',
      quota: 'Google’s free analysis quota is exhausted right now — this is a limit on their side, not a problem with your website. Send us the address and we will run the check ourselves.',
      unreachable:
        'Google could not load that address. Check the spelling, and make sure the site is publicly reachable.',
    },
    resultFor: 'Results for',
    explainTitle: 'What the four scores actually mean',
    explain: [
      {
        term: 'Speed',
        body: 'How quickly the page becomes usable on a mid-range phone over a normal mobile connection. Below 50 means visitors are waiting long enough that a measurable share of them leave before the page appears. Google has used page experience as a ranking signal since 2021, so slow pages lose twice: fewer visitors stay, and fewer arrive in the first place.',
      },
      {
        term: 'Accessibility',
        body: 'Whether people using a screen reader, keyboard or high zoom can actually use the site. Common failures are images without alternative text, form fields without labels, and text with too little contrast. In Germany this is increasingly a legal question too, not only a courtesy: the Barrierefreiheitsstärkungsgesetz extends accessibility duties to many private businesses from June 2025.',
      },
      {
        term: 'Best practices',
        body: 'Technical hygiene: a valid HTTPS certificate, no console errors, correctly sized images, no deprecated APIs. A low score here rarely costs rankings on its own, but it is a reliable sign that a site has not been maintained for a while.',
      },
      {
        term: 'Search readiness',
        body: 'Whether a search engine can crawl the page, understand what it is about, and show it properly: title, meta description, indexability, working links and readable font sizes. It checks that the basics are present — not whether your content deserves to rank, which is the part a human has to judge.',
      },
    ],
    afterTitle: 'Numbers are only half the story.',
    afterBody:
      'A score does not tell you whether your website explains your business well, whether the right people find it, or whether it turns visitors into customers. Send us the address and we will look at it properly — for free, in plain language.',
    afterButton: 'Get the human review',
    disclaimer:
      'Measured by Google PageSpeed Insights on a simulated mid-range mobile device. Results vary between runs.',
  },

  chat: {
    launch: 'Ask the studio',
    launchAria: 'Ask the studio — open the assistant',
    title: 'Studio assistant',
    subtitle: 'The same kind of assistant we build into client sites.',
    intro:
      'Hello — I answer questions about what the studio builds, how a project runs and what we have shipped. Ask away, or write to Axel directly for anything about your own project.',
    suggestionsLabel: 'Try one of these',
    suggestions: [
      'What would a relaunch of my site involve?',
      'How does the built-in AI assistant work?',
      'How long does a project usually take?',
    ],
    inputLabel: 'Your question',
    placeholder: 'Ask a question…',
    send: 'Send',
    close: 'Close the assistant',
    thinking: 'Thinking…',
    replyReady: 'The assistant has replied.',
    privacyNote: 'Your messages go to Anthropic in the US to generate the reply.',
    privacyLink: 'What that means',
    disclaimer: 'The assistant can get things wrong. Nothing here is binding.',
    errors: {
      failed: 'Something went wrong on our side. Please try again, or write to us by email.',
      busy: 'The assistant is busy right now. Please try again in a moment.',
      rateLimited: 'That is a lot of questions for one hour. Please write to us by email instead.',
      tooLong:
        'This conversation has grown long. Please reload the page to start a new one, or write to us by email.',
      offline: 'The assistant is not reachable. Please write to us by email.',
    },
  },

  legal: {
    imprint: {
      title: 'Imprint',
      intro: 'Legal information according to § 5 DDG (German Digital Services Act).',
      sections: [
        {
          heading: 'Service provider',
          body: [
            'RENOVO — AI Web Studio', // TODO-CONTENT: registered business name if different
            'Owner: Axel Braunschweiger', // TODO-CONTENT: full street address, postal code and city — legally required
            '[Street and number]',
            '[Postcode] Fürth, Germany',
          ],
        },
        {
          heading: 'Contact',
          body: [
            'Email: axelbraunschweiger@gmail.com', // TODO-CONTENT: business email + telephone number
            'Telephone: [required — a phone number or an equally direct channel must be given]',
          ],
        },
        {
          heading: 'VAT',
          body: [
            'VAT identification number according to § 27a UStG: [VAT ID]', // TODO-CONTENT
            'If the small-business rule under § 19 UStG applies, no VAT is shown on invoices and this line should say so instead.',
          ],
        },
        {
          heading: 'Responsible for editorial content',
          body: ['Axel Braunschweiger, address as above (§ 18 para. 2 MStV).'],
        },
        {
          heading: 'Online dispute resolution and consumer arbitration',
          body: [
            'The European Commission provides a platform for online dispute resolution: https://ec.europa.eu/consumers/odr',
            'We are neither obliged nor willing to take part in dispute resolution proceedings before a consumer arbitration board (§ 36 VSBG).',
          ],
        },
        {
          heading: 'Liability for content',
          body: [
            'As a service provider we are responsible for our own content on these pages under § 7 para. 1 DDG and general law. Under §§ 8 to 10 DDG we are not obliged to monitor transmitted or stored third-party information, or to investigate circumstances indicating unlawful activity.',
            'Obligations to remove or block the use of information under general law remain unaffected. Liability in this respect is only possible from the point in time at which a specific infringement becomes known. If we become aware of such infringements, we will remove the content immediately.',
          ],
        },
        {
          heading: 'Liability for links',
          body: [
            'Our website contains links to external websites over whose content we have no influence. We therefore cannot accept any liability for this third-party content. The respective provider or operator of the linked pages is always responsible for their content.',
            'The linked pages were checked for possible legal violations at the time of linking; unlawful content was not identifiable. Permanent monitoring of linked pages is not reasonable without concrete evidence of an infringement. If we become aware of legal violations, we will remove such links immediately.',
          ],
        },
        {
          heading: 'Copyright',
          body: [
            'The content and works created by us on these pages are subject to German copyright law. Reproduction, editing, distribution and any kind of use beyond the limits of copyright require our written consent.',
            'Project images are published with the permission of the businesses concerned and remain their property.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      intro:
        'This website is built to collect as little data as possible. It sets no cookies, runs no analytics or tracking, and loads no fonts or scripts from third-party servers. There are two exceptions, both described in detail below: the website check tool and the chat assistant. Neither sends anything anywhere until you actively start it.',
      updated: 'Last updated: December 2026',
      sections: [
        {
          heading: '1. Controller',
          body: [
            'Axel Braunschweiger, RENOVO — AI Web Studio, [address as in the imprint], Germany.', // TODO-CONTENT
            'Email: axelbraunschweiger@gmail.com',
            'No data protection officer has been appointed; there is no legal obligation to do so in this case.',
          ],
        },
        {
          heading: '2. Hosting and server log files',
          body: [
            'This website is hosted by [hosting provider, address].', // TODO-CONTENT: name the host; a processing agreement (Art. 28 GDPR) is required
            'When you visit the site, the hosting provider automatically records technical access data in server log files: your IP address, the date and time of the request, the page requested, the referring page, and information about your browser and operating system.',
            'Purpose and legal basis: this processing is necessary to deliver the website reliably and to detect and defend against attacks. The legal basis is our legitimate interest in the secure and stable operation of the site, Art. 6 para. 1 lit. f GDPR.',
            'Retention: log data is deleted according to the hosting provider’s retention schedule, as a rule after no more than 30 days. It is not merged with other data sources and is not used to identify you personally.',
          ],
        },
        {
          heading: '3. Website check tool (Google PageSpeed Insights)',
          body: [
            'On our homepage and on our website check page you can enter the address of a website and have it analysed. The analysis is not performed by us: when you press the button, your browser sends the address you entered directly to the Google PageSpeed Insights API, operated by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland.',
            'In doing so, your IP address and the technical details of your browser request are transmitted to Google and may be transferred to servers in the United States. Google may process this data according to its own privacy policy: https://policies.google.com/privacy',
            'Purpose and legal basis: the analysis is only carried out at your explicit request, so the legal basis is your consent under Art. 6 para. 1 lit. a GDPR, given by actively starting the check. You can withdraw your consent at any time with effect for the future simply by not using the tool. Without starting a check, no data is sent to Google.',
            'Third-country transfer: Google LLC is certified under the EU-US Data Privacy Framework, which the European Commission has recognised as providing an adequate level of protection (adequacy decision of 10 July 2023). Google additionally relies on the European Commission’s standard contractual clauses.',
            'We ourselves neither store nor evaluate the addresses you enter or the results of the analysis. Nothing is saved on our side.',
          ],
        },
        {
          heading: '4. Studio assistant (chat)',
          body: [
            'Our website offers a chat assistant that answers questions about the studio. It only starts when you actively open it; nothing is sent until you send a message.',
            'When you send a message, the message and the previous course of the conversation are transmitted to our own server function and from there to Anthropic PBC, 548 Market St, PMB 90375, San Francisco, CA 94104, USA, which generates the reply using the Claude language model. Your IP address is processed by our server function to prevent misuse; it is not passed on to Anthropic.',
            'Purpose and legal basis: the assistant only runs at your explicit request, so the legal basis is your consent under Art. 6 para. 1 lit. a GDPR, given by actively sending a message. You can withdraw your consent at any time with effect for the future simply by not using the assistant. In addition, we have a legitimate interest in the abuse prevention described above, Art. 6 para. 1 lit. f GDPR.',
            'Third-country transfer: Anthropic PBC is certified under the EU-US Data Privacy Framework, which the European Commission has recognised as providing an adequate level of protection (adequacy decision of 10 July 2023). A processing agreement under Art. 28 GDPR is in place with Anthropic.',
            'Retention: we do not store the conversation. It exists in your browser for as long as the chat window is open and is gone when you close or reload the page. Anthropic stores inputs and outputs for a limited period for abuse detection and does not use them to train its models. Our server function stores a counter per IP address for a maximum of 65 minutes, solely to enforce a rate limit.',
            'Please do not enter any special categories of personal data (for example health data) or other confidential information into the chat. For anything sensitive, please write to us by email.',
            'The assistant generates its answers automatically and can be wrong. Its replies are not legally binding and no decision with legal effect for you is made on the basis of the conversation.',
          ],
        },
        {
          heading: '5. Contact by email',
          body: [
            'If you write to us, the data you provide — your email address, your name where given, and the content of your message — is processed solely in order to deal with your enquiry.',
            'Legal basis: Art. 6 para. 1 lit. b GDPR where your message concerns the initiation or performance of a contract, otherwise our legitimate interest in answering enquiries addressed to us, Art. 6 para. 1 lit. f GDPR.',
            'Retention: enquiries are deleted once they have been dealt with conclusively and no statutory retention obligations, in particular under commercial and tax law, prevent deletion.',
            'Please note that email is not an encrypted means of transport by default. For confidential information, please ask us for an alternative channel.',
          ],
        },
        {
          heading: '6. Contact by WhatsApp',
          body: [
            'This site links to WhatsApp so you can reach us directly. The link only opens WhatsApp — merely loading our pages establishes no connection to WhatsApp or Meta, and we embed no WhatsApp widget or tracking pixel.',
            'If you choose to write to us there, the conversation is processed by WhatsApp Ireland Limited and, depending on the service configuration, by Meta Platforms, Inc. in the United States. We have no influence over that processing; WhatsApp receives your telephone number and the content of your messages, and metadata about the exchange. Meta’s own privacy information applies in addition to this policy.',
            'Legal basis: your consent, given by deliberately opening the chat and writing to us, Art. 6 para. 1 lit. a GDPR; where your message concerns the initiation or performance of a contract, also Art. 6 para. 1 lit. b GDPR.',
            'Third-country transfer: Meta Platforms, Inc. is certified under the EU-US Data Privacy Framework, which the European Commission has recognised as providing an adequate level of protection (adequacy decision of 10 July 2023).',
            'Retention: messages are deleted once your enquiry has been dealt with conclusively, unless statutory retention obligations prevent deletion. If you would rather not use WhatsApp, email reaches us just as well.',
          ],
        },
        {
          heading: '7. Fonts and other assets',
          body: [
            'All fonts, images, scripts and stylesheets are served from this website’s own server. In particular, no Google Fonts CDN, no content delivery network and no social media plugins are used. No connection to third-party servers is established when you simply browse the site.',
          ],
        },
        {
          heading: '8. Cookies, analytics and tracking',
          body: [
            'This website sets no cookies and uses no analytics, tracking, remarketing or profiling technologies. Your language preference and colour theme, if you change them, are stored locally in your browser and never transmitted to us.',
          ],
        },
        {
          heading: '9. Your rights',
          body: [
            'You have the right to obtain information about the personal data we process concerning you (Art. 15 GDPR), to have inaccurate data corrected (Art. 16), to have data erased (Art. 17), to have processing restricted (Art. 18), to receive your data in a portable format (Art. 20) and to withdraw consent you have given at any time with effect for the future (Art. 7 para. 3).',
            'Right to object: you have the right to object at any time, on grounds relating to your particular situation, to processing based on Art. 6 para. 1 lit. f GDPR (Art. 21 GDPR).',
            'To exercise any of these rights, an informal email to the address above is sufficient.',
          ],
        },
        {
          heading: '10. Right to lodge a complaint',
          body: [
            'You have the right to lodge a complaint with a data protection supervisory authority, in particular in the member state of your habitual residence, place of work or the place of the alleged infringement (Art. 77 GDPR).',
            'The authority responsible for us is the Bavarian State Office for Data Protection Supervision (Bayerisches Landesamt für Datenschutzaufsicht), Promenade 18, 91522 Ansbach, Germany.', // TODO-CONTENT: adjust if the business is registered outside Bavaria
          ],
        },
        {
          heading: '11. Changes to this policy',
          body: [
            'We update this privacy policy when changes to the website or to the law make it necessary. The version published here always applies.',
          ],
        },
      ],
    },
  },

  notFound: {
    title: 'This page moved or never existed.',
    body: 'The link may be out of date. Everything the studio does is one click away from the homepage.',
    link: 'Back to the homepage',
  },
};
