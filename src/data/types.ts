export type Lang = 'en' | 'fa';

export const buildUrl = (hostParts: string[], path = '') =>
  `https${'://'}${hostParts.join('.')}${path}`;

export const sharedLinks = {
  siteUrl: buildUrl(['shahkaram', 'github', 'io']),
  email: 'shahkaram.abbas@gmail.com',
  academicEmail: 'seyyedabbasshah@modares.ac.ir',
  phoneUS: '+1 (508) 658-2171',
  phoneIR: '+98 912 594 4388',
  avatar: '/images/portrait.jpg',
  linkedin: buildUrl(['www', 'linkedin', 'com'], '/in/shahkaram/'),
  github: buildUrl(['github', 'com'], '/shahkaram'),
  scholar: buildUrl(['scholar', 'google', 'com'], '/citations?user=kyQyVE0AAAAJ&hl=en'),
  orcidId: '0000-0002-7030-6772',
  orcid: buildUrl(['orcid', 'org'], '/0000-0002-7030-6772'),
  najmaEn: buildUrl(['najma-academy', 'ir'], '/instructors/abbas-shahkaram/'),
  najmaFa: buildUrl(['najma-academy', 'ir'], '/fa/instructors/abbas-shahkaram/'),
  papers: {
    bspc2022: buildUrl(['doi', 'org'], '/10.1016/j.bspc.2022.103516'),
    meas2021: buildUrl(['doi', 'org'], '/10.1016/j.measurement.2021.109283'),
    awpl2020: buildUrl(['ieeexplore', 'ieee', 'org'], '/document/8891786'),
    ius2021: buildUrl(['ieeexplore', 'ieee', 'org'], '/document/9593673'),
    icee2017: buildUrl(['ieeexplore', 'ieee', 'org'], '/document/7985209'),
    icbme2015: buildUrl(['civilica', 'com'], '/doc/698229/'),
  },
};

export interface Publication {
  id: string;
  typeKey: 'Journal' | 'Conference' | 'Book' | 'Patent';
  typeLabel: string;
  statusKey: 'Published' | 'Submitted' | 'Pending';
  statusLabel: string;
  year: string;
  title: string;
  authors: string;
  venue: string;
  metricsBadge?: string;
  tags: string[];
  highlight: string;
  url: string;
  bibtex: string;
}

export interface Project {
  id: string;
  title: string;
  categoryKey: 'Medical Imaging' | 'Software & Toolboxes' | 'Hardware & Embedded' | 'AI & Vision';
  categoryLabel: string;
  badge: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  stack: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  categoryLabel: string;
  summary: string;
  url?: string;
  urlLabel?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  thesis: string;
  supervisors: string;
  honors: string[];
}

export interface AwardItem {
  year: string;
  title: string;
  detail: string;
}

export interface CertificateItem {
  name: string;
  issuer: string;
  note?: string;
}

export interface ServiceItem {
  title: string;
  detail: string;
  badge: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  institution: string;
  country: string;
}

export interface SiteContent {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  meta: {
    title: string;
    description: string;
    cvTitle: string;
    cvDescription: string;
  };
  nav: {
    brandName: string;
    brandSub: string;
    research: string;
    projects: string;
    publications: string;
    expertise: string;
    background: string;
    collaborate: string;
    cvButton: string;
    portfolioButton: string;
    switchLangLabel: string;
    switchLangHref: string;
    switchCvLangHref: string;
  };
  hero: {
    availability: string;
    fullName: string;
    headline: string;
    subheadline: string;
    bio: string;
    ctaContact: string;
    ctaCv: string;
    ctaPubs: string;
    copyLabel: string;
    copiedLabel: string;
    cardRole: string;
    cardInstitution: string;
    cardRows: { label: string; value: string }[];
    affiliations: { name: string; period: string }[];
    impactStats: { value: string; label: string; sub: string }[];
  };
  research: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: { title: string; description: string; keywords: string[] }[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allLabel: string;
    categories: { key: string; label: string }[];
    detailsSummary: string;
    challengeLabel: string;
    solutionLabel: string;
    outcomeLabel: string;
    items: Project[];
  };
  publicationsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    indexingNote?: string;
    scholarBtn: string;
    searchPlaceholder: string;
    allLabel: string;
    categories: { key: string; label: string }[];
    copyBibLabel: string;
    copiedBibLabel: string;
    viewLabel: string;
    emptyMessage: string;
    items: Publication[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    domainsTitle: string;
    languagesTitle: string;
    toolsTitle: string;
    humanLanguagesTitle: string;
    domains: string[];
    languages: { name: string; level: string }[];
    tools: string[];
    humanLanguages: { name: string; level: string }[];
  };
  background: {
    eyebrow: string;
    title: string;
    tabs: {
      experience: string;
      education: string;
      honorsService: string;
      references: string;
    };
    thesisLabel: string;
    teachingTitle: string;
    lecturingLabel: string;
    taAdvisingLabel: string;
    mentoringLabel: string;
    awardsTitle: string;
    serviceTitle: string;
    certificatesTitle: string;
    referencesNote: string;
    experiences: ExperienceItem[];
    education: EducationItem[];
    teaching: {
      experienceBadge: string;
      philosophy: string;
      achievementHighlight: string;
      methods: string[];
      lecturing: string[];
      taAdvising: string[];
      mentoring: string[];
      profileLinkLabel: string;
      profileUrl: string;
    };
    awards: AwardItem[];
    services: ServiceItem[];
    certificates: CertificateItem[];
    references: ReferenceItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modes: { title: string; description: string }[];
    emailLabel: string;
    phoneLabel: string;
    phones: { region: string; number: string; href: string }[];
    affiliationLabel: string;
    affiliationDisplay: string;
    formTitle: string;
    formBadge: string;
    nameLabel: string;
    namePlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    emailGreeting: string;
    emailSignoff: string;
  };
  cvPage: {
    bannerTitle: string;
    bannerSub: string;
    backBtn: string;
    printBtn: string;
    sections: {
      summary: string;
      education: string;
      experience: string;
      publications: string;
      projects: string;
      awards: string;
      service: string;
      skills: string;
      certificates: string;
      references: string;
    };
    languagesLabel: string;
    toolsLabel: string;
    humanLanguagesLabel: string;
  };
  footer: {
    tagline: string;
    cvLinkLabel: string;
  };
}
