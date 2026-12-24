import { enContent } from './en';
import { sharedLinks } from './types';

export const schemaContext = `https${'://'}${['schema', 'org'].join('.')}`;
export const personId = `${sharedLinks.siteUrl}/#person`;
export const websiteId = `${sharedLinks.siteUrl}/#website`;

export const personAlternateNames = [
  // English canonical, transliteration & abbreviation variants
  'Seyed Abbas Shah Karam',
  'Dr. Seyed Abbas Shah Karam',
  'Seyyed Abbas Shah Karam',
  'Dr. Seyyed Abbas Shah Karam',
  'Seyed Abbas ShahKaram',
  'Dr. Seyed Abbas ShahKaram',
  'Seyyed Abbas ShahKaram',
  'Dr. Seyyed Abbas ShahKaram',
  'Abbas Shah Karam',
  'Dr. Abbas Shah Karam',
  'Abbas ShahKaram',
  'Dr. Abbas ShahKaram',
  'Dr. Shah Karam',
  'Dr. ShahKaram',
  'Shah Karam',
  'ShahKaram',
  'S. A. Shah Karam',
  'S. A. S. Karam',
  // Historical English surname variants (2015–2017 publications)
  'Seyed Abbas Seyed Shah Karam Fard',
  'Seyyed Abbas Seyyed Shah Karam Fard',
  'Seyed Abbas SeyedShah KaramFard',
  'Seyed Shah Karam Fard',
  'Seyyed Shah Karam Fard',
  'Shah Karam Fard',
  'ShahKaramFard',
  'S. SeyedShah KaramFard',
  'S. S. KaramFard',
  'KaramFard',
  // Persian variants (ZWNJ, space, attached, with/without دکتر & سید)
  'دکتر سید عباس شاه‌کرم',
  'دکتر سید عباس شاه کرم',
  'دکتر سیدعباس شاه‌کرم',
  'دکتر سیدعباس شاه کرم',
  'سید عباس شاه‌کرم',
  'سید عباس شاه کرم',
  'سیدعباس شاه‌کرم',
  'سیدعباس شاه کرم',
  'دکتر عباس شاه‌کرم',
  'دکتر عباس شاه کرم',
  'عباس شاه‌کرم',
  'عباس شاه کرم',
  'دکتر شاه‌کرم',
  'دکتر شاه کرم',
  'شاه‌کرم',
  'شاه کرم',
  // Historical Persian legal surname variants
  'دکتر سید عباس سید شاه‌کرم فرد',
  'سید عباس سید شاه‌کرم فرد',
  'سید عباس سید شاه کرم فرد',
  'سیدعباس سید شاه‌کرم فرد',
  'سیدعباس سید شاه کرم فرد',
  'عباس سید شاه‌کرم فرد',
  'سید شاه‌کرم فرد',
  'سید شاه کرم فرد',
  'شاه‌کرم فرد',
  'شاه کرم فرد',
];

export function buildPersonNode() {
  const portraitUrl = new URL(sharedLinks.avatar, sharedLinks.siteUrl).href;

  return {
    '@type': 'Person',
    '@id': personId,
    name: 'Dr. Seyed Abbas Shah Karam',
    honorificPrefix: 'Dr.',
    givenName: 'Seyed Abbas',
    familyName: 'Shah Karam',
    alternateName: personAlternateNames,
    disambiguatingDescription:
      'Biomedical Engineering Ph.D. (Rank #1, Tarbiat Modares University), Assistant Professor & Head of Biomedical Engineering Department, and Senior Software & Algorithm Engineer specializing in confocal microwave, photoacoustic, ultrasound, and medical thermal imaging, signal processing (Fast-DMAS, O(N) beamforming), and AI. Also indexed as Seyyed Abbas Shah Karam and—in 2015–2017 papers—under former legal surname Seyed Shah Karam Fard (SeyedShah KaramFard / KaramFard).',
    jobTitle:
      'Assistant Professor & Head of Biomedical Engineering Department; Senior Software & Algorithm Engineer',
    url: sharedLinks.siteUrl,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'ORCID',
      value: sharedLinks.orcidId,
      url: sharedLinks.orcid,
    },
    email: [`mailto:${sharedLinks.email}`, `mailto:${sharedLinks.academicEmail}`],
    telephone: ['+1-508-658-2171', '+98-912-594-4388'],
    image: {
      '@type': 'ImageObject',
      url: portraitUrl,
      width: 747,
      height: 1000,
    },
    sameAs: [
      sharedLinks.orcid,
      sharedLinks.scholar,
      sharedLinks.linkedin,
      sharedLinks.github,
      sharedLinks.najmaEn,
      sharedLinks.najmaFa,
    ],
    worksFor: [
      { '@type': 'CollegeOrUniversity', name: 'Allameh Helli Higher Education Institute, Chalous' },
      { '@type': 'Organization', name: 'Sepehr Payesh' },
    ],
    knowsAbout: [
      'Biomedical Engineering',
      'Medical Imaging',
      'Confocal Microwave Imaging',
      'Photoacoustic Imaging',
      'Ultrasound Imaging',
      'Medical Thermal Imaging',
      'Delay-Multiply-and-Sum (DMAS)',
      'Fast-DMAS Beamforming',
      'Digital Signal Processing',
      'EEG & ECG Signal Processing',
      'Artificial Intelligence',
      'Deep Learning & Computer Vision',
      'Geospatial & Satellite Data Analytics',
      'Python',
      'C++',
      'Qt / PySide',
      'MATLAB',
    ],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Tarbiat Modares University' },
      { '@type': 'CollegeOrUniversity', name: 'K. N. Toosi University of Technology' },
      { '@type': 'CollegeOrUniversity', name: 'University of Tehran' },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'Ph.D. in Biomedical Engineering (Bioelectric)',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Tarbiat Modares University' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'M.Sc. in Biomedical Engineering (Bioelectric)',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'K. N. Toosi University of Technology' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'B.Sc. in Electrical Engineering',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'University of Tehran' },
      },
    ],
    award: [
      '1st Place, National Elite Projects (2024) — AI-Assisted Medical Thermal Imaging System',
      'Selected National Top Talent, National Elite Foundation (2022)',
      'Rank #1 Ph.D. Graduate & Biomedical Engineering Publication Prize, Tarbiat Modares University (2021)',
      'Rank #2 M.Sc. Graduate & Biomedical Engineering Publication Prize, K. N. Toosi University of Technology (2015)',
      '100% Gifted-School (Tizhooshan / SAMPAD) Entrance Admission Record across 3 Consecutive Years',
      'Bronze Medal, 9th INFOMATRIX International Computer Project Competition (2011)',
      'Rank #3, ACM Programming Competition, University of Tehran (2010)',
      'Rank #1, 3rd National IPS Programming Contest (2007)',
      'Rank #47, Iranian National Mathematics Olympiad (2006)',
    ],
    knowsLanguage: ['Persian', 'English', 'Dari', 'Tajiki'],
  };
}

export function buildWebsiteNode() {
  const logoPngUrl = new URL('/android-chrome-512x512.png', sharedLinks.siteUrl).href;

  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: sharedLinks.siteUrl,
    name: 'Dr. Seyed Abbas Shah Karam',
    alternateName: ['ShahKaram.ir', 'ShahKaram.github.io', 'دکتر سید عباس شاه‌کرم', 'دکتر شاه‌کرم'],
    inLanguage: ['en', 'fa'],
    publisher: { '@id': personId },
    image: {
      '@type': 'ImageObject',
      url: logoPngUrl,
      width: 512,
      height: 512,
    },
  };
}

export function buildPublishedWorksNodes() {
  return enContent.publicationsSection.items
    .filter((pub) => pub.statusKey === 'Published')
    .map((pub) => ({
      '@type': pub.typeKey === 'Book' ? 'Book' : 'ScholarlyArticle',
      '@id': `${sharedLinks.siteUrl}/#pub-${pub.id}`,
      name: pub.title,
      headline: pub.title,
      datePublished: pub.year,
      author: { '@id': personId },
      description: pub.highlight,
      keywords: pub.tags.join(', '),
      url: pub.url.startsWith('http') ? pub.url : `${sharedLinks.siteUrl}/#publications`,
      ...(pub.typeKey === 'Book'
        ? { publisher: { '@type': 'Organization', name: 'Shaparak Sorkh Publications' } }
        : { isPartOf: { '@type': 'Periodical', name: pub.venue } }),
    }));
}
