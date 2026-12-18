import type { PageKey, ServiceKey } from '@/lib/i18n';

/** Projects shown in the "current builds" band; each maps to one image. */
export type BuildKey =
  | 'davidleutert'
  | 'fritzloesel'
  | 'yosoytattoo'
  | 'harmonia'
  | 'bauernfeind'
  | 'homemed'
  | 'trazo'
  | 'kanbot';

/** Finished, live client projects with their own case-study page. */
export type CaseKey = 'physio' | 'ikuna' | 'kreisel' | 'brickwater';

/** Real relaunches the hero transformer can compare (screenshots in public/images/relaunch). */
export type RelaunchKey = 'kreisel' | 'physio' | 'bauernfeind' | 'homemed' | 'davidleutert';

/** One typed shape for all three languages — translations cannot drift. */
export interface SiteContent {
  meta: Record<PageKey, { title: string; description: string }>;

  nav: {
    /** `hash` links to a section of that page (e.g. home#references). */
    items: { page: PageKey; label: string; hash?: string }[];
    cta: string;
    menuLabel: string;
    langsLabel: string;
    homeAria: string;
    openMenu: string;
    closeMenu: string;
  };

  footer: {
    blurb: string;
    servicesLabel: string;
    studioLabel: string;
    contactLabel: string;
    locations: string;
    legalImprint: string;
    legalPrivacy: string;
    colophon: string;
  };

  /**
   * WhatsApp is a site-wide contact channel (floating button, footer, contact
   * page), so it lives here rather than under any one surface. `prefill` is the
   * message the chat opens with — it must never promise anything on our behalf.
   */
  whatsapp: {
    label: string;
    aria: string;
    prefill: string;
  };

  home: {
    eyebrow: string;
    headline: [string, string];
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    /** Reassurance under the hero's check field */
    checkNote: string;
    /** Google-transfer disclosure under the hero's check field; links to the privacy policy */
    checkPrivacyNote: string;
    facts: { value: string; label: string }[];
    transformer: {
      before: string;
      after: string;
      /** Screen-reader completion of the Before/After buttons, e.g. "show the old website". */
      showBefore: string;
      showAfter: string;
      hint: string;
      /** Accessible name of the project switcher under the stage. */
      pickLabel: string;
      /**
       * One entry per switcher button, first = shown on load. Each compares
       * screenshots of the old and the new home page. `status` must stay true
       * (live vs. launching vs. in review). `link` is the published website,
       * opened in a new tab — only for sites that are actually live; never a
       * password-protected or review preview.
       */
      projects: {
        key: RelaunchKey;
        label: string;
        status: string;
        alt: string;
        link?: { label: string; url: string };
      }[];
    };
    services: { eyebrow: string; title: string; intro: string; more: string };
    work: { eyebrow: string; title: string; intro: string; more: string };
    process: {
      eyebrow: string;
      title: string;
      steps: { title: string; body: string }[];
    };
    /**
     * Client references. Only wording the client approved in writing goes
     * here: an unapproved testimonial is a fake review (UWG, EU Omnibus
     * Directive). Record the approval date in `approvedOn`.
     */
    references: { title: string; intro: string; pause: string; play: string; items: Reference[] };
  };

  /** Websites with their own content management system: a homepage card and
   *  a highlighted block on the relaunch page (`#cms`). Needs a backend, so it
   *  is never offered at the fixed prices. */
  cms: {
    cardTitle: string;
    cardDesc: string;
    title: string;
    body: string;
    points: string[];
    exampleTitle: string;
    exampleText: string;
    exampleLink: string;
  };

  /** The three service offerings — used on the homepage and as full pages. */
  services: Record<
    ServiceKey,
    {
      /** Short label for nav and cards */
      navLabel: string;
      cardTitle: string;
      cardDesc: string;
      /** Full page */
      eyebrow: string;
      title: string;
      lead: string;
      problem: { title: string; body: string };
      solution: { title: string; body: string };
      includesLabel: string;
      includes: string[];
      forWhomLabel: string;
      forWhom: string[];
      faqLabel: string;
      faq: { q: string; a: string }[];
    }
  >;

  work: {
    eyebrow: string;
    title: string;
    intro: string;
    visitLabel: string;
    readLabel: string;
    /**
     * Heading over the two case studies. Their sites are live and in daily
     * use — the heading has to say so, because the cards alone did not.
     */
    casesEyebrow: string;
    casesTitle: string;
    casesIntro: string;
    /** Chip on each case card marking the site as live client work. */
    liveBadge: string;
    buildsEyebrow: string;
    buildsTitle: string;
    buildsIntro: string;
    /** What the projects above can do, each backed by the projects that have
     *  it built (verified in their repos on 2026-12-17). Only list features
     *  that actually exist in a named project. */
    capabilities: {
      title: string;
      intro: string;
      proofLabel: string;
      items: { title: string; desc: string; proof: string }[];
    };
    /** Appended to external links for screen readers. */
    newTab: string;
    /**
     * Projects currently in flight — client work not yet launched, plus the
     * studio's own products. `key` selects the image from `buildImages`.
     * `preview` is one object so a URL can never ship without its label.
     */
    builds: {
      key: BuildKey;
      client: string;
      sector: string;
      desc: string;
      status: string;
      preview?: { url: string; label: string };
      imageAlt: string;
    }[];
  };

  cases: Record<
    CaseKey,
    {
      client: string;
      sector: string;
      url: string;
      urlLabel: string;
      imageAlt: string;
      cardTitle: string;
      cardDesc: string;
      metrics: { value: string; label: string }[];
      title: string;
      summary: string;
      specs: { label: string; value: string }[];
      sections: { heading: string; body: string }[];
      outcomeLabel: string;
      outcomes: string[];
    }
  >;

  caseMeta: { eyebrow: string; specLabel: string; backLabel: string; nextLabel: string };

  about: {
    eyebrow: string;
    title: string;
    lead: string;
    principlesLabel: string;
    principles: { title: string; body: string }[];
    personEyebrow: string;
    personTitle: string;
    personLead: string;
    portraitAlt: string;
    timelineLabel: string;
    timeline: { period: string; title: string; body: string }[];
    facts: { label: string; value: string }[];
  };

  contact: {
    eyebrow: string;
    title: string;
    body: string;
    emailLabel: string;
    availability: string;
    languagesNote: string;
    reviewTitle: string;
    reviewBody: string;
    /** What to put in the first email, so the reply is useful straight away */
    includeTitle: string;
    include: string[];
    nextTitle: string;
    next: { title: string; body: string }[];
  };

  cta: { eyebrow: string; title: string; body: string; button: string };

  /**
   * Published prices. Deliberately transparent for simple frontend work and
   * deliberately silent for everything else: a `price` of `null` renders the
   * "talk to us" state instead of a number, so a tier can never accidentally
   * ship a figure we have not committed to. Prices are formatted per locale in
   * the data, never computed — no currency conversion anywhere.
   */
  pricing: {
    eyebrow: string;
    title: string;
    lead: string;
    /** Sits under the lead — why the numbers are public at all. */
    promise: string;
    buildsLabel: string;
    tiers: {
      name: string;
      /** `null` = no published price; the card shows `talkLabel` instead. */
      price: string | null;
      /** Set ("from" / "ab" / "desde") when `price` is a starting price, not
       *  a fixed one. Such a tier leads to a conversation, not the review CTA,
       *  and its figure is never presented as a quote. */
      from?: string;
      priceNote: string;
      /** Names in `desc` that become links, opening in a new tab. `url` is a
       *  published website; `workAnchor` points at the project on our Work
       *  page, for sites that are not public yet (never link a preview). */
      links?: { label: string; url?: string; workAnchor?: string }[];
      desc: string;
      timeLabel: string;
      time: string;
      includesLabel: string;
      includes: string[];
      /** Marks the card visitors should look at first. */
      featured?: boolean;
    }[];
    /** Offers with no published price at all (shops, the AI assistant). */
    tiersNote: string;
    /** CTA on a tier without a fixed price. */
    talkLabel: string;
    talkCta: string;
    careEyebrow: string;
    careTitle: string;
    careIntro: string;
    care: {
      name: string;
      /** Set on a plan whose price is a rough range, not a commitment: the
       *  word shown before it ("about"). Such a plan is left out of the
       *  machine-readable offers. */
      estimate?: string;
      price: string | null;
      priceNote: string;
      desc: string;
      includesLabel: string;
      includes: string[];
    }[];
    /** Renting a builder site vs. owning one we build. Never names a vendor;
     *  builder figures are typical published German net rates and must be
     *  re-checked when `updated` changes. The "ours" cells repeat the tier,
     *  hosting and care prices — keep them in step. */
    compare: {
      title: string;
      intro: string;
      /** Column headings: row label, builder, ours. */
      head: [string, string, string];
      rows: { label: string; builder: string; ours: string }[];
      note: string;
    };
    notesLabel: string;
    notes: string[];
    faqLabel: string;
    faq: { q: string; a: string }[];
    /** Dated, so a visitor knows how current the numbers are. */
    updated: string;
  };

  /** Free website check — client-side PageSpeed Insights lead magnet */
  check: {
    eyebrow: string;
    title: string;
    lead: string;
    inputLabel: string;
    placeholder: string;
    submit: string;
    running: string;
    runningNote: string;
    /** Announced to screen readers when results arrive. */
    doneNote: string;
    privacyNote: string;
    privacyLink: string;
    scoresLabel: string;
    categories: { performance: string; accessibility: string; bestPractices: string; seo: string };
    vitalsLabel: string;
    vitals: { lcp: string; cls: string; tbt: string; si: string };
    opportunitiesLabel: string;
    /** Only shown when performance scores 90+ — otherwise it would contradict the rings. */
    opportunitiesNone: string;
    /** Empty list under a sub-90 performance score: no single fix, not "no problem". */
    opportunitiesNoStandout: string;
    savingsLabel: string;
    /** `na` labels a score PageSpeed could not compute — never shown as 0. */
    scale: { good: string; ok: string; poor: string; na: string };
    /** Recovery action shown with a failed check — a real button, not prose. */
    errorCta: string;
    errorSubject: string;
    errors: {
      /** Empty field is a different mistake from a malformed address. */
      empty: string;
      invalid: string;
      failed: string;
      quota: string;
      unreachable: string;
    };
    resultFor: string;
    /** Plain-language explainer of what each score means */
    explainTitle: string;
    explain: { term: string; body: string }[];
    afterTitle: string;
    afterBody: string;
    afterButton: string;
    disclaimer: string;
  };

  /** Site assistant — the chat widget, talking to the RENOVO worker */
  chat: {
    launch: string;
    launchAria: string;
    title: string;
    subtitle: string;
    /** The assistant's opening line, rendered client-side (not model output) */
    intro: string;
    suggestionsLabel: string;
    suggestions: string[];
    inputLabel: string;
    placeholder: string;
    send: string;
    close: string;
    thinking: string;
    /** Announced to screen readers when a reply finishes */
    replyReady: string;
    privacyNote: string;
    privacyLink: string;
    disclaimer: string;
    errors: {
      failed: string;
      busy: string;
      rateLimited: string;
      tooLong: string;
      offline: string;
    };
  };

  legal: {
    imprint: { title: string; intro: string; sections: { heading: string; body: string[] }[] };
    privacy: {
      title: string;
      intro: string;
      updated: string;
      sections: { heading: string; body: string[] }[];
    };
  };

  notFound: { title: string; body: string; link: string };
}

export interface Reference {
  /** Matches a case or build key; also names the logo in public/images/references/<key>.webp. */
  key: string;
  quote: string;
  client: string;
  /** Date (YYYY-MM-DD) the client approved this wording in writing. Required to publish. */
  approvedOn: string;
  /** Optional person quoted; without it the quote is attributed to the business. */
  name?: string;
  role?: string;
  /** Logo size in public/images/references/<key>.webp, to reserve space (no layout shift). */
  logo: { width: number; height: number };
  /** Only for sites that are publicly live; never a password-protected preview. */
  url?: string;
}
