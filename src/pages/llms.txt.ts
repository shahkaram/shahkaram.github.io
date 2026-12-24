import type { APIRoute } from 'astro';
import { enContent } from '../data/en';
import { sharedLinks } from '../data/types';

export const GET: APIRoute = () => {
  const base = sharedLinks.siteUrl;

  const lines = [
    '# Dr. Seyed Abbas Shah Karam (دکتر سید عباس شاه‌کرم)',
    '',
    '> Official bilingual (English & Persian) academic, biomedical engineering, and software R&D portfolio of Dr. Seyed Abbas Shah Karam — Assistant Professor & Head of Biomedical Engineering Department, Senior Software & Algorithm Engineer, and Medical Imaging Researcher (Ph.D., Rank #1, Tarbiat Modares University).',
    '',
    '## Quick Identity & Disambiguation',
    '- **Canonical English Name**: Dr. Seyed Abbas Shah Karam',
    '- **Canonical Persian Name**: دکتر سید عباس شاه‌کرم',
    '- **Common Spelling & Citation Variants**: Seyyed Abbas Shah Karam, Abbas Shah Karam, ShahKaram, S. A. Shah Karam, S. A. S. Karam, دکتر سیدعباس شاه‌کرم, دکتر شاه‌کرم, دکتر شاه کرم',
    '- **Former Legal Surname (2015–2017 papers)**: Seyed Abbas Seyed Shah Karam Fard (SeyedShah KaramFard / KaramFard / سید شاه‌کرم فرد)',
    '- **Current Roles**: Assistant Professor, Head of Biomedical Engineering Department & Vice President for Cultural/Student Affairs (Allameh Helli Higher Education Institute, Chalous); Senior Software Developer & IT Manager (Sepehr Payesh)',
    '- **Past International Research**: OPIRA Lab, University of Illinois Chicago (UIC, 2024); Trinity College Dublin (BRIGID / MERIT Microwave Imaging Toolbox, 2018–2021)',
    '- **Core Specialties**: Medical Imaging (Confocal Microwave, Photoacoustic, Ultrasound, Medical Thermography), Nonlinear Beamforming (Fast-DMAS O(N²)->O(N), Weighted-DAS, 2-Stage DMAS), Digital & Biomedical Signal Processing (EEG/ECG), Artificial Intelligence, Scientific Software (Python, C++, Qt/PySide, MATLAB), Geospatial & Satellite Big Data (30+ TB)',
    '- **Key Distinctions**: 1st Place National Elite Projects (2024) for 5 Hz AI-assisted Medical Thermal Imaging System; National Top Talent (2022); Rank #1 Ph.D. Graduate & Publication Prize (Tarbiat Modares University); 19 years of teaching experience with a 100% gifted-school (SAMPAD) admission record over 3 consecutive years',
    '',
    '## Official Pages & Machine-Readable Endpoints',
    `- [English Portfolio](${base}/): Main academic and engineering showcase, interactive DAS vs. DMAS beamforming demo, projects, and publications`,
    `- [Persian Portfolio (نسخه فارسی)](${base}/fa/): Complete Persian (RTL) academic and engineering portfolio (also reachable via ShahKaram.ir)`,
    `- [English Academic & Engineering CV](${base}/cv/): Structured, printable full Curriculum Vitae in English`,
    `- [Persian Academic & Engineering CV (رزومه فارسی)](${base}/fa/cv/): Structured, printable full Curriculum Vitae in Persian`,
    `- [Full AI Knowledge Base (llms-full.txt)](${base}/llms-full.txt): Complete plain-Markdown CV, all publications with DOIs, flagship projects, awards, education, and Persian summary for accurate LLM grounding and citation`,
    `- [Structured Knowledge Graph (JSON-LD)](${base}/profile.json): Schema.org Person, WebSite, and ScholarlyArticle graph`,
    '',
    '## Selected Peer-Reviewed Publications',
    ...enContent.publicationsSection.items
      .filter((p) => p.statusKey === 'Published')
      .map((p) => `- [${p.title} (${p.year})](${p.url}) — ${p.authors}. ${p.venue}.`),
    '',
    '## Verified Profiles & Contact',
    `- **Official Website**: ${base}/ (Persian alias: https${'://'}shahkaram.ir)`,
    `- **Emails**: ${sharedLinks.email} | ${sharedLinks.academicEmail}`,
    `- **Phone**: U.S. ${sharedLinks.phoneUS} | Iran ${sharedLinks.phoneIR}`,
    `- **Google Scholar**: ${sharedLinks.scholar}`,
    `- **ORCID**: ${sharedLinks.orcid}`,
    `- **LinkedIn**: ${sharedLinks.linkedin}`,
    `- **GitHub**: ${sharedLinks.github}`,
    `- **Najma Academy Instructor Profile**: ${sharedLinks.najmaEn} | ${sharedLinks.najmaFa}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
