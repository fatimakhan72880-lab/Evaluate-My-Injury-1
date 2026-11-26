export interface NavItem {
  label: string;
  path: string;
}

export interface NumberedItem {
  number: string;
  title: string;
  body: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const SITE_PHONE_DISPLAY = '+92 3412683864';
export const SITE_PHONE_HREF = 'tel:+923412683864';
export const SITE_WHATSAPP_HREF = 'https://wa.me/923412683864';
export const SITE_EMAIL = 'info@evaluatemyinjury.com';
export const SITE_EMAIL_HREF = 'mailto:info@evaluatemyinjury.com';

export const SHARED_NAV = {
  brand: 'Evaluate My Injury',
  links: [
    { label: 'Home', path: '/' },
    { label: 'How it works', path: '/how-it-works' },
    { label: 'Already represented', path: '/already-represented' },
    { label: 'Participating attorneys', path: '/participating-attorneys' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Case types', path: '/case-types' },
    { label: 'Contact', path: '/contact' },
  ] satisfies NavItem[],
  drawerButtons: {
    primary: 'Get a second opinion',
    call: 'Call +92 3412683864',
  },
  mobileStickyBar: {
    primary: 'Get a second opinion',
    call: 'Call +92 3412683864',
  },
} as const;

export const SHARED_FOOTER = {
  brand: 'Evaluate My Injury',
  summary:
    'A free, no-obligation way for people with questions about an auto accident case to reach independent participating attorneys.',
  links: [
    { label: 'Get a second opinion', type: 'review' as const },
    { label: 'Already have an attorney?', type: 'route' as const, path: '/already-represented' },
    { label: 'How it works', type: 'route' as const, path: '/how-it-works' },
    { label: 'Case types', type: 'route' as const, path: '/case-types' },
    { label: 'Participating attorneys', type: 'route' as const, path: '/participating-attorneys' },
    { label: 'FAQ', type: 'route' as const, path: '/faq' },
    { label: '+92 3412683864', type: 'tel' as const, href: SITE_PHONE_HREF },
    { label: 'info@evaluatemyinjury.com', type: 'mailto' as const, href: SITE_EMAIL_HREF },
    { label: 'Contact', type: 'route' as const, path: '/contact' },
    { label: 'Privacy policy', type: 'disclosure' as const, docId: 'privacy' as const },
    { label: 'Terms and disclaimer', type: 'disclosure' as const, docId: 'terms' as const },
  ],
  disclosures: [
    'Evaluate My Injury is not a law firm and does not provide legal advice. Submitting information does not create an attorney-client relationship with us or with any attorney.',
    'Participating attorneys are independent and are not employed by us. Each attorney decides whether they can help with your matter. Any attorney who contacts you will identify themselves before you share anything further or agree to anything.',
    'No outcome or result is promised. Prior results do not guarantee a similar outcome. There is no cost to submit a case for review.',
    'No aspect of this advertisement has been approved by the Supreme Court of New Jersey.',
    'Attorney advertising. This website is a group advertisement for independent participating attorneys, who pay a fee to advertise here. It is not a lawyer referral service, and Evaluate My Injury does not recommend or endorse any particular attorney. [Any additional state-specific disclosures to be added after legal review.]',
    '© 2026 Evaluate My Injury, LLC [placeholder — confirm legal entity]',
  ],
} as const;

export const CLOSING_CTA_DEFAULT = {
  headline: 'If you have questions about your case, it’s reasonable to ask them.',
  primaryButton: 'Get a second opinion',
  phoneButton: '+92 3412683864',
  disclaimer:
    'There is no cost to submit a case for review. Submitting information does not create an attorney-client relationship with us or with any attorney.',
} as const;

export const CLOSING_CTA_FAQ = {
  headline: 'If you have questions about your case, it’s reasonable to ask them.',
  primaryButton: 'Get a second opinion',
  phoneButton: '+92 3412683864',
  disclaimer:
    'There is no cost to submit a case for review. Submitting information does not create an attorney-client relationship with us or with any attorney.',
} as const;

export const HOME_CONTENT = {
  hero: {
    headline: 'Your case deserves another look.',
    body: 'Questions about fault, insurance or your injuries? Share what happened, free and in about a minute, and connect with an independent attorney who handles cases like yours.',
    prompt: 'Get a second opinion. You were the…',
    roles: ['Driver', 'Passenger', 'Pedestrian'] as const,
    alreadyHaveAttorney: 'Already have an attorney? You can still ask.',
    disclaimer:
      'Attorney advertising. We are not a law firm, and submitting your information does not create an attorney-client relationship.',
  },
  whySecondOpinion: {
    title: 'Why a second opinion matters',
    body: 'Most people go through one serious accident in their lives. Insurance companies handle thousands a year. A second look helps make sure the details that matter aren’t missed, whether or not you already have a lawyer.',
    button: 'Get a second opinion',
    items: [
      {
        number: '1.',
        title: 'Offers can come before the full picture',
        body: 'Insurance companies may make an offer before treatment is finished or before an MRI shows what’s really going on.',
      },
      {
        number: '2.',
        title: 'Coverage is easy to miss',
        body: 'Your own policy, a household member’s policy, or a commercial or rideshare policy may apply, and no one may have mentioned them.',
      },
      {
        number: '3.',
        title: 'Injuries change',
        body: 'Pain that seems minor at first can lead to imaging, injections or surgery weeks later, and that can change what a case is worth.',
      },
      {
        number: '4.',
        title: 'Time limits apply',
        body: 'Every state sets deadlines for bringing an injury claim. Understanding where you stand early keeps your options open.',
      },
    ] satisfies NumberedItem[],
  },
  trustStrip: [
    { label: 'Free and private', detail: 'No cost and no obligation.' },
    { label: 'Read by a real person', detail: 'Never sent out automatically.' },
    { label: 'Connected to your case type', detail: 'Local attorneys who handle cases like yours.' },
  ],
  keyFacts: [
    { value: '1,000+', label: 'Auto accident inquiries handled' },
    { value: '$0', label: 'To submit your information' },
    { value: '1 min', label: 'To get started' },
    { value: 'NJ + NY', label: 'Participating attorneys with offices across both states' },
    { value: 'Decades', label: 'Of experience among participating attorneys' },
    { value: 'Español', label: 'Help in Spanish and other languages' },
    { value: '0', label: 'Obligation to hire anyone' },
  ],
  howItWorksPreview: {
    phoneMockup: {
      question: 'Who appears to have caused it?',
      subtext: 'Your best guess is fine.',
      options: [
        'The other driver',
        'I may have been partly responsible',
        'Fault is being disputed',
        'Several vehicles were involved',
        'I’m not sure yet',
      ],
      badge: 'We received your case information — Get a second opinion',
    },
    heading: 'A minute to start. No obligation after.',
    subheading: 'A few taps about the accident, your care and how to reach you.',
    steps: [
      {
        number: '1.',
        title: 'Share what happened',
        body: 'A short, private questionnaire about the accident, your care and how to reach you. Most people finish in about a minute.',
      },
      {
        number: '2.',
        title: 'A real person reads it',
        body: 'Every submission is read by a person on our team, who may call or email to confirm your details. Nothing is sent out automatically.',
      },
      {
        number: '3.',
        title: 'Connected by case type and location',
        body: 'With your permission, your information goes to a participating attorney who handles your type of case in your area.',
      },
      {
        number: '4.',
        title: 'You decide',
        body: 'The attorney decides whether they can help, and you decide whether to work with them. There’s never an obligation.',
      },
    ] satisfies NumberedItem[],
    button: 'Get a second opinion',
  },
  networkRecoveries: {
    figure: '$800M+',
    lead: 'Recovered for injured people by participating attorney groups.',
    body: 'Serious injuries, commercial vehicles, rideshare crashes and insurance coverage disputes. Participating attorneys handle cases like these.',
    bullets: [
      'New Jersey Supreme Court Certified Civil Trial Attorneys',
      'Super Lawyers, Best Lawyers and Million Dollar Advocates Forum honorees',
      'Licensed in New Jersey and New York',
      'Attorneys who previously defended claims for insurance companies',
    ],
    button: 'Get a second opinion',
    disclaimer:
      'Total of recoveries publicly reported by participating attorney groups across their practices, not cases from this website. Recoveries were obtained by those attorneys, not by Evaluate My Injury. Prior results do not guarantee a similar outcome. Credentials describe attorneys across the group; not every attorney holds each one. Certification refers to the Supreme Court of New Jersey’s Civil Trial Attorney certification. For award selection standards, see superlawyers.com, bestlawyers.com and milliondollaradvocates.com. No aspect of this advertisement has been approved by the Supreme Court of New Jersey.',
  },
  whatToExpect: {
    heading: 'What to expect',
    subheading: 'Straightforward, with no pressure.',
    items: [
      {
        number: '1.',
        title: 'No fee unless there’s a recovery',
        body: 'Participating attorneys generally work on a contingency fee. Case costs may be handled differently, and any attorney will explain fees, costs and any alternative arrangement before you agree to anything.',
      },
      {
        number: '2.',
        title: 'Local offices',
        body: 'Participating attorneys have offices across New Jersey and New York.',
      },
      {
        number: '3.',
        title: 'Trial experience',
        body: 'Participating attorneys include lawyers who try injury cases in court.',
      },
      {
        number: '4.',
        title: 'Help in your language',
        body: 'Spanish and several other languages are spoken among participating attorneys.',
      },
      {
        number: '5.',
        title: 'Immigration status',
        body: 'You can submit your information regardless of immigration status. We don’t ask about it.',
      },
      {
        number: '6.',
        title: 'They can come to you',
        body: 'Some participating attorneys offer home or hospital visits if you can’t travel.',
      },
      {
        number: '7.',
        title: 'Already represented?',
        body: 'We never contact your current attorney, and no one will ask you to switch.',
      },
      {
        number: '8.',
        title: 'Always your choice',
        body: 'There’s no obligation to hire any attorney who contacts you.',
      },
    ] satisfies NumberedItem[],
    footnote: 'Services vary by attorney. Any attorney who contacts you will explain what they offer.',
  },
  yourHealthComesFirst: {
    illustrationCaption:
      'Illustration. Imaging and treatment records often shape how a case is understood.',
    heading: 'Your health comes first',
    subheading: 'You shouldn’t have to choose between your health and your case.',
    intro:
      'Participating attorneys regularly handle cases for people treated by experienced, hospital-affiliated medical teams. Care decisions stay between you and your doctor, based on your health alone.',
    items: [
      {
        number: '1.',
        title: 'Hospital-affiliated physicians',
        body: 'Physicians with active hospital affiliations, chosen for their credentials and experience treating auto-accident injuries.',
      },
      {
        number: '2.',
        title: 'Procedures in hospital settings',
        body: 'When an injection, another interventional procedure or surgery is needed, it’s performed in a hospital setting held to hospital accreditation and infection-control standards, not an outpatient surgery center.',
      },
      {
        number: '3.',
        title: 'Care, not a case strategy',
        body: 'Treatment is decided by you and your physician on medical need alone. No one should undergo a procedure to build a case, or skip care to protect one.',
      },
      {
        number: '4.',
        title: 'No referral fees',
        body: 'Physicians don’t pay or receive anything for referrals, and you’re always free to choose your own doctor.',
      },
      {
        number: '5.',
        title: 'Attorneys who understand medical cases',
        body: 'You’re connected by case type, including attorneys experienced with spinal injuries, interventional procedures and surgery.',
      },
    ] satisfies NumberedItem[],
    disclaimer:
      'Physicians are independent, licensed providers and are not employed by Evaluate My Injury. Information about medical care is shared only if you ask. We do not provide medical advice, and no outcome is promised.',
  },
  typesOfCases: {
    heading: 'Types of cases participating attorneys handle',
    subheading: 'Auto accident matters across a wide range of situations, including these.',
    items: [
      {
        number: '1.',
        title: 'Serious injuries and policy limits',
        body: 'Cases where injuries may exceed the at-fault driver’s insurance coverage.',
      },
      {
        number: '2.',
        title: 'Commercial truck and delivery vehicles',
        body: 'Claims involving box trucks, semis, vans and drivers who were working at the time.',
      },
      {
        number: '3.',
        title: 'Uber, Lyft and rideshare',
        body: 'Claims for passengers, other drivers and pedestrians involving rideshare coverage.',
      },
      {
        number: '4.',
        title: 'Uninsured and underinsured motorist',
        body: 'Claims under the injured person’s own policy when the other driver had little or no insurance.',
      },
      {
        number: '5.',
        title: 'Spinal injuries with injections or surgery',
        body: 'Disc injuries confirmed by MRI, with epidural injections, ablations or spinal surgery.',
      },
      {
        number: '6.',
        title: 'Fractures and orthopedic surgery',
        body: 'Broken bones, knee and shoulder injuries, and cases involving surgical repair.',
      },
      {
        number: '7.',
        title: 'Head injuries and concussion',
        body: 'Cases involving concussion and traumatic brain injury symptoms documented by specialists.',
      },
      {
        number: '8.',
        title: 'Disputed fault',
        body: 'Cases where the other driver denied responsibility or several vehicles were involved.',
      },
      {
        number: '9.',
        title: 'Pedestrian and passenger injuries',
        body: 'Claims for people who weren’t driving, often involving more than one policy.',
      },
      {
        number: '10.',
        title: 'PIP benefits and arbitration',
        body: 'Claims for medical bills and lost wages under New Jersey’s no-fault Personal Injury Protection coverage.',
      },
      {
        number: '11.',
        title: 'Motorcycle and bicycle crashes',
        body: 'Riders and cyclists injured by drivers, including e-bike and dooring collisions.',
      },
      {
        number: '12.',
        title: 'Wrongful death',
        body: 'Claims brought by families who lost someone in a crash.',
      },
    ] satisfies NumberedItem[],
    footnote: 'Case types only. Every case is different, and no result is promised.',
  },
  alreadyRepresentedBand: {
    kicker: 'Already represented',
    heading: 'Having an attorney doesn’t mean you can’t have questions.',
    body: 'Many people who request a review already have counsel. An independent second perspective can help you understand where things stand.',
    assurances: [
      'We never contact your current attorney.',
      'We won’t tell you to change representation.',
      'Any decision stays yours.',
    ],
    button: 'Get a second opinion',
    prompts: [
      "I'm not getting updates",
      "I'm unsure how liability is being handled",
      "I don't understand the insurance coverage",
      'My medical treatment has changed',
      'Surgery or injections have been recommended',
      'I have questions about settlement discussions',
      "I'm considering another perspective",
      'I simply want to understand my options',
    ],
  },
  whatASecondLookCanUncover: {
    heading: 'What a second look can uncover',
    subheading: 'Details that are easy to miss after a crash, and the questions a second look may raise.',
    items: [
      {
        number: '1.',
        title: 'The early offer',
        before:
          'An insurance company offers a settlement a few weeks after the crash, while treatment is still ongoing.',
        secondLook: 'Whether the medical picture is complete before any settlement discussion.',
      },
      {
        number: '2.',
        title: 'The coverage no one mentioned',
        before:
          'The other driver carries a minimum policy, and the injured person assumes that’s the only insurance available.',
        secondLook:
          'Whether other coverage, such as uninsured or underinsured motorist coverage, may apply.',
      },
      {
        number: '3.',
        title: 'The work vehicle',
        before: 'The crash is being handled like an ordinary two-car collision.',
        secondLook:
          'Whether the other driver was working, which can bring additional insurance into the picture.',
      },
      {
        number: '4.',
        title: 'The quiet case',
        before: 'Someone with an attorney hasn’t heard an update in months.',
        secondLook:
          'Where the case likely stands, so the person can make their own decision about next steps.',
      },
    ],
    footnote: 'General examples for information only, not specific clients or results. Every case is different.',
  },
  comparison: {
    heading: 'Not another injury ad',
    subheading: 'What’s different about asking for a second look here.',
    columnLabel: 'A typical injury ad vs. Evaluate My Injury:',
    rows: [
      {
        typical: 'Billboards and pressure to call right now.',
        evaluate: 'A quiet, one-minute questionnaire you can finish on your own time.',
      },
      {
        typical: '“Sign today.”',
        evaluate: 'No obligation. Take your time and ask questions.',
      },
      {
        typical: 'Already have a lawyer? Look elsewhere.',
        evaluate: 'Already represented? You can still ask. We never contact your attorney.',
      },
      {
        typical: 'A voice on the phone you don’t know.',
        evaluate: 'Any attorney who contacts you identifies themselves first.',
      },
      {
        typical: 'Loud promises about what your case is worth.',
        evaluate: 'Straight information. Every case is different, and no result is promised.',
      },
    ],
  },
  notableResults: {
    heading: 'Notable results from participating attorneys',
    subheading: 'Settlements published by a participating attorney group, across practice areas.',
    items: [
      {
        amount: '$20.0 Million',
        description:
          'Settlement for a man injured when a stairway collapsed (premises liability). Obtained by a participating attorney group.',
      },
      {
        amount: '$15.0 Million',
        description: 'Premises liability settlement. Obtained by a participating attorney group.',
      },
      {
        amount: '$6.75 Million',
        description: 'Recovery for a construction site explosion. Obtained by a participating attorney group.',
      },
    ],
    disclaimer:
      'Results were obtained by independent attorneys, not by Evaluate My Injury. Results depend on the facts of each case. Prior results do not guarantee a similar outcome. No aspect of this advertisement has been approved by the Supreme Court of New Jersey.',
  },
  serviceAreas: {
    heading: 'Local attorneys across New Jersey and New York',
    subheading: 'Participating attorneys have offices throughout the region, so help is usually close to home.',
    regions: [
      {
        state: 'New Jersey',
        counties: 'Bergen, Essex, Hudson, Middlesex, Monmouth, Morris, Passaic, Somerset, Union counties',
      },
      {
        state: 'New York',
        counties: 'Manhattan, Queens, Nassau County',
      },
    ],
  },
  networkOverview: {
    heading: 'A network built for different cases',
    body: 'Participating attorneys are licensed, independent personal-injury lawyers in New Jersey and New York, each with their own areas of experience. People are connected by case type, location and language.',
    pillars: [
      {
        number: '1.',
        title: 'Serious injuries',
        body: 'Experience with spinal and orthopedic injuries, surgery and substantial medical treatment.',
      },
      {
        number: '2.',
        title: 'Complex liability',
        body: 'Experience with disputed fault, multi-vehicle crashes and commercial vehicles.',
      },
      {
        number: '3.',
        title: 'Insurance coverage',
        body: 'Experience with uninsured and underinsured motorist claims and coverage questions.',
      },
      {
        number: '4.',
        title: 'Litigation and trial',
        body: 'Experience taking injury cases to court when they can’t be resolved beforehand.',
      },
    ] satisfies NumberedItem[],
    disclaimer:
      'Areas of experience among participating attorneys; not every attorney handles every type of case. Participating attorneys pay to advertise on this site. Connections are based on objective details you provide, such as case type, location and language. We don’t evaluate your case or recommend a particular attorney.',
  },
  questionsPeopleAsk: {
    heading: 'Questions people ask',
    subheading: 'Straight answers about how the review works and what it does and doesn’t do.',
    items: [
      {
        number: '1.',
        question: 'Can I submit my information if I already have an attorney?',
        answer:
          'Yes. A participating attorney may be able to offer another perspective. We never contact your current attorney, and whether you make any change is entirely your decision.',
      },
      {
        number: '2.',
        question: 'Does submitting this form create an attorney-client relationship?',
        answer:
          'No. Evaluate My Injury is not a law firm and does not provide legal advice. Submitting information does not create an attorney-client relationship with us or with any attorney. A relationship with an attorney begins only if you and that attorney both agree to it, usually in writing.',
      },
      {
        number: '3.',
        question: 'Is this a lawyer referral service?',
        answer:
          'No. This website is a group advertisement for independent participating attorneys, who pay a fee to advertise here. We don’t recommend, rank or endorse any particular attorney.',
      },
      {
        number: '4.',
        question: 'How is an attorney chosen for my information?',
        answer:
          'Connections are based on objective details you provide, such as case type, location and language. We don’t evaluate your case or recommend a particular attorney. Your information is shared only with your permission, and any attorney who contacts you will identify themselves first.',
      },
      {
        number: '5.',
        question: 'Will my current lawyer be contacted?',
        answer: 'No. We do not contact your current attorney. Sharing their name is optional.',
      },
      {
        number: '6.',
        question: 'Can you help me find a doctor?',
        answer:
          'If you ask, we can share information about independent, hospital-affiliated physicians who treat auto-accident injuries. You’re always free to choose your own doctor, and care decisions are made by you and your physician.',
      },
      {
        number: '7.',
        question: "What if I don't know the insurance policy limits?",
        answer:
          'That’s common. Answer what you can. “I don’t know” is a perfectly good answer, and an attorney can explain what may be useful to find.',
      },
    ] satisfies FaqItem[],
    linkText: 'Read all questions',
  },
};

export const HOW_IT_WORKS_CONTENT = {
  heading: 'How it works',
  subheading:
    'A short questionnaire, a review by an independent participating attorney in your area, and no obligation.',
  steps: [
    {
      number: '1.',
      title: 'Share what happened',
      body: 'A short, private questionnaire about the accident, your care and how to reach you. Most people finish in about a minute.',
    },
    {
      number: '2.',
      title: 'A real person reads it',
      body: 'Every submission is read by a person on our team, who may call or email to confirm your details. Nothing is sent out automatically.',
    },
    {
      number: '3.',
      title: 'Connected by case type and location',
      body: 'With your permission, your information goes to a participating attorney who handles your type of case in your area.',
    },
    {
      number: '4.',
      title: 'You decide',
      body: 'The attorney decides whether they can help, and you decide whether to work with them. There’s never an obligation.',
    },
  ] satisfies NumberedItem[],
};

export const ALREADY_REPRESENTED_CONTENT = {
  heading: 'Having an attorney doesn’t mean you can’t have questions.',
  subheading:
    'A second perspective from an independent attorney can help you understand where your case stands. It doesn’t require changing anything.',
  wonderingHeading: 'You might be wondering',
  wonderingSubheading: 'These are the questions we hear most often from people who already have a lawyer.',
  wonderingBullets: [
    "I'm not getting updates",
    "I'm unsure how liability is being handled",
    "I don't understand the insurance coverage",
    'My medical treatment has changed',
    'Surgery or injections have been recommended',
    'I have questions about settlement discussions',
    "I'm considering another perspective",
    'I simply want to understand my options',
  ],
  pillars: [
    {
      number: '1.',
      title: 'What it is',
      body: 'A chance to share your information with an independent participating attorney who may offer their own view.',
    },
    {
      number: '2.',
      title: 'What it isn’t',
      body: 'We don’t contact your current attorney, we don’t evaluate their work, and we won’t tell you to change representation.',
    },
    {
      number: '3.',
      title: 'What stays yours',
      body: 'Every decision about your case. Sharing your attorney’s name is optional, and you can stop at any point.',
    },
  ] satisfies NumberedItem[],
  button: 'Get a second opinion',
};

export const PARTICIPATING_ATTORNEYS_CONTENT = {
  heading: 'A network built for different cases',
  subheading: 'Licensed, independent personal-injury lawyers with offices across New Jersey and New York.',
  areasOfExperience: [
    {
      number: '1.',
      title: 'Serious injuries',
      body: 'Experience with spinal and orthopedic injuries, surgery and substantial medical treatment.',
    },
    {
      number: '2.',
      title: 'Complex liability',
      body: 'Experience with disputed fault, multi-vehicle crashes and commercial vehicles.',
    },
    {
      number: '3.',
      title: 'Insurance coverage',
      body: 'Experience with uninsured and underinsured motorist claims and coverage questions.',
    },
    {
      number: '4.',
      title: 'Litigation and trial',
      body: 'Experience taking injury cases to court when they can’t be resolved beforehand.',
    },
  ] satisfies NumberedItem[],
  areasDisclaimer:
    'Areas of experience among participating attorneys; not every attorney handles every type of case. Participating attorneys pay to advertise on this site. Connections are based on objective details you provide, such as case type, location and language. We don’t evaluate your case or recommend a particular attorney.',
  independentPractices: {
    heading: 'Independent practices, never a referral service',
    paragraphs: [
      'Every participating attorney maintains their own independent law firm in New Jersey or New York. They are not employed by Evaluate My Injury, and no firm is ranked, endorsed, or recommended over another.',
      'Attorneys who contact you identify themselves and their firm upfront, explain how fees and case costs work in plain language, and leave every decision about representation completely up to you.',
    ],
    disclosure:
      'Attorney advertising. This website is a group advertisement for independent participating attorneys, who pay a fee to advertise here. It is not a lawyer referral service, and Evaluate My Injury does not recommend or endorse any particular attorney.',
  },
};

export const FAQ_PAGE_CONTENT = {
  heading: 'Frequently asked questions',
  items: [
    {
      number: '1.',
      question: 'Can I submit my information if I already have an attorney — and will they be contacted?',
      answer:
        'Yes, a participating attorney may be able to offer another perspective. We never contact your current attorney, sharing their name is optional, and any decision stays completely yours.',
    },
    {
      number: '2.',
      question: 'Does submitting this form create an attorney-client relationship?',
      answer:
        'No. Evaluate My Injury is not a law firm and does not provide legal advice. Submitting information does not create an attorney-client relationship with us or with any attorney. A relationship with an attorney begins only if you and that attorney both agree to it, usually in writing.',
    },
    {
      number: '3.',
      question: 'Is this a lawyer referral service?',
      answer:
        'No. This website is a group advertisement for independent participating attorneys, who pay a fee to advertise here. We don’t recommend, rank or endorse any particular attorney.',
    },
    {
      number: '4.',
      question: 'How is an attorney chosen for my information?',
      answer:
        'Connections are based on objective details you provide, such as case type, location and language. We don’t evaluate your case or recommend a particular attorney. Your information is shared only with your permission, and any attorney who contacts you will identify themselves first.',
    },
    {
      number: '5.',
      question: 'Can you help me find a doctor?',
      answer:
        'If you ask, we can share information about independent, hospital-affiliated physicians who treat auto-accident injuries. You’re always free to choose your own doctor, and care decisions are made by you and your physician.',
    },
    {
      number: '6.',
      question: "What if I don't know the insurance policy limits?",
      answer:
        'That’s common. Answer what you can. “I don’t know” is a perfectly good answer, and an attorney can explain what may be useful to find.',
    },
    {
      number: '7.',
      question: 'What documents should I send?',
      answer:
        'Whatever you have: the police report, photos, insurance information, MRI reports, medical records and any written settlement offers. You don’t need everything to start, and you don’t need imaging files.',
    },
    {
      number: '8.',
      question: "What if I haven't had an MRI?",
      answer:
        'You can still submit your information. Questions about whether imaging is appropriate belong with your doctor.',
    },
    {
      number: '9.',
      question: 'Does my immigration status matter?',
      answer: 'No. You can submit your information regardless of immigration status, and we don’t ask about it.',
    },
    {
      number: '10.',
      question: 'Is it free?',
      answer:
        'Yes. There is no cost to submit your information. Participating attorneys generally work on a contingency fee, meaning no attorney fee unless there’s a recovery. Any attorney will explain fees, costs and any alternative arrangement before you agree to anything.',
    },
    {
      number: '11.',
      question: 'Will an attorney take my case?',
      answer:
        'Not necessarily. Each participating attorney decides independently whether they can help. No outcome is promised.',
    },
  ] satisfies FaqItem[],
};

export const CASE_TYPES_PAGE_CONTENT = {
  heading: 'Auto accident cases',
  subheading:
    'The details of a crash, the insurance involved and the injuries that follow all shape a case. These are the accident and injury matters participating attorneys handle.',
  directoryHeading: 'Types of cases participating attorneys handle',
  directorySubheading: 'Auto accident matters across New Jersey and New York, including these.',
  cases: [
    {
      number: '1.',
      title: 'Rear-end and intersection collisions',
      body: 'Common crashes that can still involve disputed accounts, delayed symptoms and questions about who pays.',
    },
    {
      number: '2.',
      title: 'Serious injuries and policy limits',
      body: 'Cases where injuries may exceed the at-fault driver’s insurance coverage.',
    },
    {
      number: '3.',
      title: 'Commercial truck and delivery vehicles',
      body: 'Claims involving box trucks, semis, vans and drivers who were on the job, where additional policies may apply.',
    },
    {
      number: '4.',
      title: 'Uber, Lyft and rideshare',
      body: 'Claims for passengers, other drivers and pedestrians where coverage depends on what the driver was doing at the time.',
    },
    {
      number: '5.',
      title: 'Uninsured and underinsured motorist',
      body: 'Claims under the injured person’s own policy when the other driver had little or no insurance.',
    },
    {
      number: '6.',
      title: 'Spinal injuries with injections or surgery',
      body: 'Disc injuries confirmed by MRI, with epidural injections, ablations or spinal surgery.',
    },
    {
      number: '7.',
      title: 'Fractures and orthopedic surgery',
      body: 'Broken bones, knee and shoulder injuries, and cases involving surgical repair.',
    },
    {
      number: '8.',
      title: 'Head injuries and concussion',
      body: 'Cases involving concussion and traumatic brain injury symptoms documented by specialists.',
    },
    {
      number: '9.',
      title: 'Disputed fault and multi-vehicle crashes',
      body: 'When the police report is unclear, the other driver denied responsibility, or several vehicles share fault.',
    },
    {
      number: '10.',
      title: 'Pedestrian and passenger injuries',
      body: 'Claims for people who weren’t driving, often involving more than one insurance policy.',
    },
    {
      number: '11.',
      title: 'PIP benefits and arbitration',
      body: 'Claims for medical bills and lost wages under New Jersey’s no-fault Personal Injury Protection coverage.',
    },
    {
      number: '12.',
      title: 'Motorcycle and bicycle crashes',
      body: 'Riders and cyclists injured by drivers, including e-bike and dooring collisions.',
    },
    {
      number: '13.',
      title: 'Wrongful death',
      body: 'Claims brought by families who lost someone in a crash.',
    },
  ] satisfies NumberedItem[],
  directoryFootnote: 'Case types only. Every case is different, and no result is promised.',
  seriousInjuries: {
    illustrationCaption:
      'Illustration. Imaging and treatment records often change how a case is understood.',
    heading: 'Serious injuries deserve a careful review.',
    paragraphs: [
      'When an MRI shows a disc injury, when injections haven’t helped, or when surgery has been recommended, the questions change. So does the kind of experience that matters.',
      'You can describe your treatment in a few taps and send the MRI report when you have it. There’s no need to send imaging files.',
    ],
    button: 'Get a second opinion',
  },
};

export const CONTACT_PAGE_CONTENT = {
  heading: 'Contact',
  subheading: 'The fastest way to start is the case review. If you’d rather talk first, we’re here.',
  ways: [
    { label: 'Call', value: '+92 3412683864', href: SITE_PHONE_HREF },
    { label: 'Email', value: 'info@evaluatemyinjury.com', href: SITE_EMAIL_HREF },
    { label: 'Hours', value: 'Monday to Friday, 8am to 7pm Central. Saturday, 9am to 2pm.' },
  ],
  documentNotice: {
    heading: 'Please don’t email medical records.',
    body: 'After you submit a case review, we’ll give you a secure way to send your police report, MRI report and other documents.',
    button: 'Get a second opinion',
  },
};
