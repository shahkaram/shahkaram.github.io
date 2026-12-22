const buildUrl = (hostParts: string[], path = '') =>
  `https${'://'}${hostParts.join('.')}${path}`;

const scholarSearch = (query: string) =>
  buildUrl(['scholar', 'google', 'com'], `/scholar?q=${encodeURIComponent(query)}`);

export interface Publication {
  id: string;
  type: 'Journal' | 'Conference' | 'Book' | 'Patent';
  status: 'Published' | 'Submitted' | 'Patent Pending';
  year: number;
  title: string;
  authors: string;
  venue: string;
  publisherBadge?: string;
  tags: string[];
  highlight: string;
  url: string;
  bibtex: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Medical Imaging' | 'Hardware & Embedded' | 'AI & Vision' | 'Software & Toolboxes';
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
  category: 'Research' | 'Industry' | 'Academic';
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  thesis: string;
  supervisors: string;
  honors: string[];
  contributions: string[];
}

export interface AwardItem {
  year: string;
  title: string;
  detail: string;
  tier: 'National' | 'International' | 'Academic';
}

export interface ReferenceItem {
  name: string;
  role: string;
  institution: string;
  country: string;
  email: string;
}

export const profile = {
  fullName: 'Dr. Seyed Abbas Shah Karam',
  shortName: 'Seyed Abbas Shah Karam',
  monogram: 'SK',
  headline: 'Biomedical Imaging Researcher, Algorithm Architect & AI Systems Engineer',
  subheadline: 'Assistant Professor & Researcher in Biomedical Engineering',
  availability: 'Open to International Research Collaborations, R&D Advisory & Visiting Roles',
  location: 'Tehran, Iran · Collaborating Globally (U.S. & Europe)',
  office: 'Tarbiat Modares University, Engineering School, Room 6/41, Tehran, Iran',
  email: 'shahkaram.abbas@gmail.com',
  phone: '+98 912 594 4388',
  avatar: '/images/github-avatar.png',
  // To link a static PDF CV instead of the printable web CV, place your PDF in /public and update this path:
  pdfCvUrl: '/cv',
  siteUrl: buildUrl(['shahkaram', 'github', 'io']),
  links: {
    linkedin: buildUrl(['www', 'linkedin', 'com'], '/in/shahkaram'),
    github: buildUrl(['github', 'com'], '/shahkaram'),
    scholar: scholarSearch('"Shah Karam" beamformer'),
  },
  bio: 'Distinguished researcher and educator in Biomedical Engineering, holding a Ph.D. from Tarbiat Modares University (Rank #1, Publication Prize). My work pioneers high-contrast, low-complexity nonlinear beamforming algorithms (DMAS, Fast-DMAS, Double-Stage DMAS) for microwave, photoacoustic, and ultrasound cancer imaging—bridging deep mathematical optimization with end-to-end medical hardware, real-time biomedical signal processing, and AI-driven clinical systems.',
  affiliations: [
    { name: 'OPIRA Lab · University of Illinois', period: '2024–Present' },
    { name: 'Trinity College Dublin (BRIGID / MERIT)', period: '2018–2021' },
    { name: 'Tarbiat Modares University', period: 'Ph.D. · Rank #1' },
    { name: 'Novin Medical Radiation Institute', period: '2022–2024' },
  ],
  impactStats: [
    {
      value: '#1',
      label: 'National Elite Projects (2024)',
      sub: 'Full hardware & software medical thermal imaging system',
    },
    {
      value: 'Top 0.01%',
      label: 'National Top Talent',
      sub: 'Selected among 500,000+ applicants (National Elite Foundation)',
    },
    {
      value: 'Rank #1',
      label: 'Ph.D. Biomedical Engineering',
      sub: 'Tarbiat Modares University · Publication Prize Laureate',
    },
    {
      value: 'IEEE & Elsevier',
      label: 'High-Impact Research & Patent',
      sub: 'Nonlinear beamforming, AI imaging & 2024 medical device patent',
    },
  ],
  researchPillars: [
    {
      title: 'Medical Imaging & Advanced Beamforming',
      description:
        'Designing fast, high-contrast nonlinear beamformers (DMAS, Fast-DMAS, Weighted DAS, Double-Stage & 3rd-order extensions) for breast confocal microwave, photoacoustic, and ultrasound imaging.',
      keywords: ['Confocal Microwave Imaging', 'Photoacoustic Imaging', 'Ultrasound Beamforming', 'Thermal Imaging'],
    },
    {
      title: 'Algorithm Optimization & Signal Processing',
      description:
        'Reducing computational bottlenecks from O(N²) to real-time O(N) execution while denoising and extracting biomarkers from ECG, EEG, and EMG signals.',
      keywords: ['Complexity Reduction', 'EEG/ECG/EMG Analysis', 'Real-Time DSP', 'Biomedical Instrumentation'],
    },
    {
      title: 'Artificial Intelligence & Medical Computer Vision',
      description:
        'Applying deep neural networks (CNNs), rough neural architectures, and multi-source vision pipelines to CT, MRI, thermal diagnostics, satellite analytics, and 3D reconstruction.',
      keywords: ['Deep Learning & CNNs', 'Image Segmentation', '3D Reconstruction', 'Multi-Source Analytics'],
    },
  ],
  publications: [
    {
      id: 'patent-2024-thermal',
      type: 'Patent',
      status: 'Patent Pending',
      year: 2024,
      title: 'Medical Thermal Imaging Device for Analyzing Radiation-Induced Skin Injuries',
      authors: 'Shah Karam, S. A.',
      venue: 'Medical Device Patent Application (Legal procedures currently underway)',
      publisherBadge: 'Patent · 2024',
      tags: ['Thermal Imaging', 'Medical Hardware', 'Radiation Oncology'],
      highlight: 'End-to-end medical thermal imaging hardware and analytical pipeline for quantitative radiation-induced skin injury assessment.',
      url: '#projects',
      bibtex: `@misc{shahkaram2024thermal,
  author       = {Shah Karam, Seyed Abbas},
  title        = {Medical Thermal Imaging Device for Analyzing Radiation-Induced Skin Injuries},
  year         = {2024},
  note         = {Patent application, legal procedures currently underway}
}`,
    },
    {
      id: 'sub-2024-pa-dmas',
      type: 'Journal',
      status: 'Submitted',
      year: 2024,
      title: 'Acceleration of double stage DMAS method in photoacoustic imaging',
      authors: 'Shah Karam, S. A., & Nazari, E.',
      venue: 'Biomedical Signal Processing and Control (Submitted)',
      publisherBadge: 'Elsevier · Under Review',
      tags: ['Photoacoustic Imaging', 'Double-Stage DMAS', 'Algorithm Acceleration'],
      highlight: 'Algebraic reformulation accelerating double-stage DMAS beamforming for high-contrast photoacoustic reconstruction.',
      url: scholarSearch('Acceleration of double stage DMAS method in photoacoustic imaging'),
      bibtex: `@article{shahkaram2024photoacoustic,
  author  = {Shah Karam, Seyed Abbas and Nazari, E.},
  title   = {Acceleration of double stage DMAS method in photoacoustic imaging},
  journal = {Biomedical Signal Processing and Control},
  year    = {2024},
  note    = {Submitted}
}`,
    },
    {
      id: 'sub-2024-viral-alife',
      type: 'Journal',
      status: 'Submitted',
      year: 2024,
      title: 'Agent-based generational modeling of viral transmission and immunity inheritance',
      authors: 'Shah Karam, S. A., & Ranjbar, S.',
      venue: 'Artificial Life · MIT Press (Submitted)',
      publisherBadge: 'MIT Press · Under Review',
      tags: ['Agent-Based Modeling', 'Computational Biology', 'Complex Systems'],
      highlight: 'Multi-generational agent-based simulation examining pathogen spread dynamics and inherited immunity traits.',
      url: scholarSearch('Agent-based generational modeling of viral transmission and immunity inheritance'),
      bibtex: `@article{shahkaram2024agent,
  author    = {Shah Karam, Seyed Abbas and Ranjbar, S.},
  title     = {Agent-based generational modeling of viral transmission and immunity inheritance},
  journal   = {Artificial Life},
  publisher = {MIT Press},
  year      = {2024},
  note      = {Submitted}
}`,
    },
    {
      id: 'bspc-2022-dmas',
      type: 'Journal',
      status: 'Published',
      year: 2022,
      title: 'A novel sophisticated form of DMAS beamformer: Application to breast cancer detection',
      authors: "Shah Karam, S. A., O'Loughlin, D., & Asl, B. M.",
      venue: 'Biomedical Signal Processing and Control, Vol. 74, 103516',
      publisherBadge: 'Elsevier · Q1',
      tags: ['Microwave Imaging', 'DMAS Beamformer', 'Breast Cancer Detection'],
      highlight: 'Significantly improves tumor-to-clutter contrast and sidelobe suppression in confocal breast microwave imaging.',
      url: scholarSearch('A novel sophisticated form of dmas beamformer Application to breast cancer detection'),
      bibtex: `@article{shahkaram2022novel,
  author    = {Shah Karam, Seyed Abbas and O'Loughlin, Declan and Asl, Babak Mohammadzadeh},
  title     = {A novel sophisticated form of DMAS beamformer: Application to breast cancer detection},
  journal   = {Biomedical Signal Processing and Control},
  volume    = {74},
  pages     = {103516},
  year      = {2022},
  publisher = {Elsevier}
}`,
    },
    {
      id: 'meas-2021-wdas',
      type: 'Journal',
      status: 'Published',
      year: 2021,
      title: 'Weighted delay-and-sum beamformer for breast cancer detection using microwave imaging',
      authors: "Shah Karam, S. A., O'Loughlin, D., Oliveira, B. L., O'Halloran, M., & Asl, B. M.",
      venue: 'Measurement, Vol. 177, 109283',
      publisherBadge: 'Elsevier · Q1',
      tags: ['Weighted DAS', 'Breast Microwave Imaging', 'International Collaboration'],
      highlight: 'Joint work with European microwave imaging teams introducing adaptive weighting for robust tumor localization.',
      url: scholarSearch('Weighted delay-and-sum beamformer for breast cancer detection using microwave imaging'),
      bibtex: `@article{shahkaram2021weighted,
  author    = {Shah Karam, Seyed Abbas and O'Loughlin, Declan and Oliveira, B. L. and O'Halloran, Martin and Asl, Babak Mohammadzadeh},
  title     = {Weighted delay-and-sum beamformer for breast cancer detection using microwave imaging},
  journal   = {Measurement},
  volume    = {177},
  pages     = {109283},
  year      = {2021},
  publisher = {Elsevier}
}`,
    },
    {
      id: 'ius-2021-third-degree',
      type: 'Conference',
      status: 'Published',
      year: 2021,
      title: 'A new extension of DMAS ultrasound nonlinear beamformer using the third degree terms with low computational complexity',
      authors: 'Eslami, L., Makouei, F., Ziksari, M. S., Karam, S. A. S., & Asl, B. M.',
      venue: '2021 IEEE International Ultrasonics Symposium (IUS), pp. 1–4',
      publisherBadge: 'IEEE IUS',
      tags: ['Ultrasound Imaging', 'Nonlinear Beamforming', 'Low Complexity'],
      highlight: 'Extends DMAS to third-order correlation terms for sharper ultrasound resolution without prohibitive compute overhead.',
      url: scholarSearch('A new extension of dmas ultrasound nonlinear beamformer using the third degree terms'),
      bibtex: `@inproceedings{eslami2021extension,
  author       = {Eslami, L. and Makouei, F. and Ziksari, M. S. and Karam, S. A. S. and Asl, B. M.},
  title        = {A new extension of DMAS ultrasound nonlinear beamformer using the third degree terms with low computational complexity},
  booktitle    = {2021 IEEE International Ultrasonics Symposium (IUS)},
  pages        = {1--4},
  year         = {2021},
  organization = {IEEE}
}`,
    },
    {
      id: 'book-2021-cmi',
      type: 'Book',
      status: 'Published',
      year: 2021,
      title: 'An Introduction to Breast Confocal Microwave Imaging',
      authors: 'Shah Karam, S. A.',
      venue: 'Shaparak Sorkh Publishing',
      publisherBadge: 'Monograph · Book',
      tags: ['Microwave Imaging', 'Breast Cancer', 'Textbook'],
      highlight: 'Comprehensive foundational reference covering electromagnetic propagation, confocal reconstruction, and beamforming techniques.',
      url: scholarSearch('An introduction to breast confocal microwave imaging Shah Karam'),
      bibtex: `@book{shahkaram2021book,
  author    = {Shah Karam, Seyed Abbas},
  title     = {An Introduction to Breast Confocal Microwave Imaging},
  publisher = {Shaparak Sorkh},
  year      = {2021}
}`,
    },
    {
      id: 'awpl-2020-fdmas',
      type: 'Journal',
      status: 'Published',
      year: 2020,
      title: 'Fast delay-multiply-and-sum beamformer: Application to confocal microwave imaging',
      authors: 'SeyedShah KaramFard, S., & Mohammadzadeh Asl, B.',
      venue: 'IEEE Antennas and Wireless Propagation Letters, 19(1), 14–18',
      publisherBadge: 'IEEE AWPL · Q1',
      tags: ['Fast-DMAS', 'Real-Time Beamforming', 'Confocal Microwave'],
      highlight: 'Reduces DMAS computational complexity from O(N²) to O(N) while preserving identical image reconstruction accuracy.',
      url: scholarSearch('Fast delay-multiply-and-sum beamformer Application to confocal microwave imaging'),
      bibtex: `@article{shahkaram2020fast,
  author    = {SeyedShah KaramFard, Seyed Abbas and Mohammadzadeh Asl, Babak},
  title     = {Fast delay-multiply-and-sum beamformer: Application to confocal microwave imaging},
  journal   = {IEEE Antennas and Wireless Propagation Letters},
  volume    = {19},
  number    = {1},
  pages     = {14--18},
  year      = {2020},
  publisher = {IEEE}
}`,
    },
    {
      id: 'icee-2017-2stage',
      type: 'Conference',
      status: 'Published',
      year: 2017,
      title: '2-stage delay-multiply-and-sum beamforming for breast cancer detection using microwave imaging',
      authors: 'KaramFard, S. S., & Asl, B. M.',
      venue: '2017 Iranian Conference on Electrical Engineering (ICEE), pp. 101–106',
      publisherBadge: 'IEEE ICEE',
      tags: ['2-Stage DMAS', 'Microwave Imaging', 'Clutter Suppression'],
      highlight: 'Introduces cascaded two-stage nonlinear beamforming to drastically elevate signal-to-clutter ratio in breast phantoms.',
      url: scholarSearch('2-stage delay-multiply-and-sum beamforming for breast cancer detection'),
      bibtex: `@inproceedings{karamfard2017twostage,
  author       = {KaramFard, S. S. and Asl, B. M.},
  title        = {2-stage delay-multiply-and-sum beamforming for breast cancer detection using microwave imaging},
  booktitle    = {2017 Iranian Conference on Electrical Engineering (ICEE)},
  pages        = {101--106},
  year         = {2017},
  organization = {IEEE}
}`,
    },
    {
      id: 'icbme-2015-eeg',
      type: 'Conference',
      status: 'Published',
      year: 2015,
      title: 'Epilepsy seizure detection using EEG via neural network by frequency features',
      authors: 'KaramFard, S. S., & Teshnehlab, M.',
      venue: '22nd Iranian Conference on Biomedical Engineering (ICBME), pp. 31–36',
      publisherBadge: 'IEEE ICBME',
      tags: ['EEG Signal Processing', 'Neural Networks', 'Epilepsy Detection'],
      highlight: 'Spectral feature extraction paired with multi-layer neural classification for automated epileptic seizure identification.',
      url: scholarSearch('Epilepsy seizure detection using EEG via neural network by frequency features'),
      bibtex: `@inproceedings{karamfard2015epilepsy,
  author       = {KaramFard, S. S. and Teshnehlab, M.},
  title        = {Epilepsy seizure detection using EEG via neural network by frequency features},
  booktitle    = {22nd Iranian Conference on Biomedical Engineering (ICBME)},
  pages        = {31--36},
  year         = {2015},
  organization = {IEEE}
}`,
    },
  ] as Publication[],

  projects: [
    {
      id: 'medical-thermal-system',
      title: 'Medical Thermal Imaging System (Hardware & Software)',
      category: 'Medical Imaging',
      badge: '1st Place National Elite 2024 · Patent Pending',
      summary: 'Complete end-to-end medical infrared thermography hardware and clinical analytics platform for radiation-induced skin injury assessment.',
      challenge: 'Clinical radiotherapy lacks accessible, standardized, non-invasive instrumentation to quantify early thermal biomarkers of radiation dermatitis.',
      solution: 'Engineered both custom optical/electronic imaging acquisition hardware and calibrated diagnostic software featuring automated ROI segmentation and thermal anomaly scoring.',
      impact: 'Awarded 1st Place in National Elite Projects (2024) and advanced to national patent filing at Novin Medical Radiation Institute.',
      stack: ['Infrared Thermography', 'Hardware Design', 'Python', 'C++', 'Medical Image Processing'],
    },
    {
      id: 'satellite-data-platform',
      title: 'Real-Time Multi-Source Satellite Data Visualization & Analytics Platform',
      category: 'Software & Toolboxes',
      badge: 'Production Software · Since 2024',
      summary: 'High-throughput desktop software platform built for the National Geographical Organization to ingest, fuse, visualize, and interpret multi-source satellite telemetry in real time.',
      challenge: 'Processing heterogeneous atmospheric and geospatial satellite streams with minimal latency while offering domain scientists an intuitive analytical interface.',
      solution: 'Architected a modular, maintainable Python-based analysis engine with optimized rendering pipelines and comparative multi-sensor visualization tools.',
      impact: 'Deployed for operational real-time interpretation and atmospheric dataset exploration.',
      stack: ['Python', 'Geospatial Analytics', 'Real-Time Visualization', 'Algorithm Optimization', 'Git'],
    },
    {
      id: 'mw-matlab-toolbox',
      title: 'Microwave Imaging MATLAB Toolbox',
      category: 'Software & Toolboxes',
      badge: 'Research Software',
      summary: 'Comprehensive computational framework implementing DAS, Weighted-DAS, DMAS, Fast-DMAS, and multi-stage confocal microwave beamformers.',
      challenge: 'Researchers needed a reproducible, computationally efficient environment to benchmark novel nonlinear beamformers across realistic tissue models.',
      solution: 'Developed vectorized MATLAB implementations achieving O(N) complexity acceleration alongside quantitative contrast (SCR/SMR) evaluation suites.',
      impact: 'Directly accelerated multi-institutional publications with Trinity College Dublin and Tarbiat Modares University.',
      stack: ['MATLAB', 'CST Microwave Studio', 'Beamforming', 'Signal Processing'],
    },
    {
      id: 'breast-mw-dataset',
      title: 'Physically Realistic Breast Microwave Response Dataset',
      category: 'Medical Imaging',
      badge: 'Scientific Dataset',
      summary: 'High-fidelity electromagnetic scattering dataset modeling anatomically realistic breast phantoms and tumor dielectric profiles for microwave imaging benchmarks.',
      challenge: 'Validating cancer-detection beamformers requires realistic heterogeneous tissue backscattering rather than oversimplified synthetic approximations.',
      solution: 'Constructed multi-frequency electromagnetic simulation models capturing skin reflection, glandular heterogeneity, and variable tumor geometries.',
      impact: 'Enables objective, reproducible evaluation of reconstruction algorithms and machine-learning classifiers.',
      stack: ['CST Microwave Studio', 'Electromagnetics', 'MATLAB', 'Phantom Modeling'],
    },
    {
      id: 'realtime-eeg-device',
      title: 'EEG Device with Real-Time Analyzing Capabilities',
      category: 'Hardware & Embedded',
      badge: 'Biomedical Instrumentation',
      summary: 'Integrated bio-signal acquisition hardware and real-time digital signal processing software for live EEG monitoring and spectral feature analysis.',
      challenge: 'Microvolt-level brain signals are highly susceptible to power-line noise, motion artifacts, and latency bottlenecks during continuous monitoring.',
      solution: 'Designed low-noise analog front-end circuitry paired with real-time filtering, frequency decomposition, and neural-network classification pipelines.',
      impact: 'Demonstrates full-stack capability from PCB/circuit engineering to clinical AI inference.',
      stack: ['Analog & Digital Circuits', 'Altium Designer', 'EEG DSP', 'Neural Networks', 'C++'],
    },
    {
      id: '3d-face-reconstruction',
      title: '3D Face Reconstruction Using 2D Images',
      category: 'AI & Vision',
      badge: 'Computer Vision & 3D AI',
      summary: 'Algorithmic and deep-learning pipeline reconstructing high-fidelity 3D facial geometry directly from unconstrained 2D photographic inputs.',
      challenge: 'Inferring depth, pose, and fine surface geometry from monocular 2D views under varying illumination is inherently ill-posed.',
      solution: 'Combined geometric landmark estimation with learned 3D morphable representations and iterative optimization for dense mesh recovery.',
      impact: 'Achieved accurate facial topology reconstruction suitable for biometric and biomedical modeling applications.',
      stack: ['Python', 'Computer Vision', 'Deep Learning', '3D Geometry', 'C++'],
    },
    {
      id: 'realtime-face-verification',
      title: 'Real-Time Face Verification System',
      category: 'AI & Vision',
      badge: 'Real-Time AI System',
      summary: 'Low-latency biometric face verification engine engineered for accurate identity matching under real-world lighting and throughput constraints.',
      challenge: 'Balancing high verification accuracy (low false-accept rate) with real-time inference speed on standard compute hardware.',
      solution: 'Implemented CNN-based embedding extraction paired with fast metric comparison and preprocessing optimization.',
      impact: 'Delivered dependable real-time biometric verification performance.',
      stack: ['Python', 'CNNs', 'OpenCV', 'C++', 'Optimization'],
    },
    {
      id: 'iv-monitoring-device',
      title: 'IV Monitoring Device',
      category: 'Hardware & Embedded',
      badge: 'Clinical Hardware',
      summary: 'Automated intravenous fluid-flow and drop-rate monitoring instrument designed to improve bedside patient safety and nursing workflow.',
      challenge: 'Manual IV drip monitoring is error-prone in high-load clinical wards, creating risks of occlusion, depletion, or incorrect infusion rates.',
      solution: 'Designed an optical/electronic sensing module with real-time signal conditioning and threshold alerting logic.',
      impact: 'Bridges biomedical instrumentation principles with practical hospital safety needs.',
      stack: ['Biomedical Instrumentation', 'Embedded Circuits', 'Proteus', 'Altium Designer'],
    },
  ] as Project[],

  experiences: [
    {
      role: 'Researcher on Advanced Photoacoustic & Microwave Beamformers',
      organization: 'OPIRA Lab, University of Illinois',
      location: 'Remote · United States',
      period: '2024 – Present',
      category: 'Research',
      summary: 'Developing next-generation accelerated nonlinear beamforming algorithms (Double-Stage DMAS and fast variants) for photoacoustic and microwave medical imaging.',
    },
    {
      role: 'Software Developer',
      organization: 'National Geographical Organization',
      location: 'Tehran, Iran',
      period: '2024 – Present',
      category: 'Industry',
      summary: 'Architecting and building a real-time software platform for visualizing, comparing, and interpreting multi-source atmospheric and satellite datasets.',
    },
    {
      role: 'Medical Imaging System Designer & Researcher',
      organization: 'Novin Medical Radiation Institute',
      location: 'Tehran, Iran',
      period: '2022 – 2024',
      category: 'Research',
      summary: 'Led the end-to-end hardware and software design of a medical thermal imaging device for analyzing radiation-induced skin injuries (2024 National Elite 1st Place & Patent Pending).',
    },
    {
      role: 'Professional Medical Interpreter (U.S. Hospitals)',
      organization: 'MNX, Language Link (LLK), & IMS',
      location: 'Remote · United States',
      period: '2021 – Present',
      category: 'Industry',
      summary: 'Delivering high-accuracy clinical and biomedical interpreting for U.S. hospital networks across Persian, Dari, Tajiki, and English.',
    },
    {
      role: 'University Lecturer',
      organization: 'Payam Noor University & Allame Helly University',
      location: 'Tehran, Iran',
      period: '2015 – Present',
      category: 'Academic',
      summary: 'Teaching undergraduate and graduate engineering courses in Digital Signal Processing, Medical Imaging Devices, Biomedical Instrumentation, and Programming; supervising B.Sc. and M.Sc. theses.',
    },
    {
      role: 'Collaborating Researcher (BRIGID & MERIT Projects)',
      organization: 'Trinity College Dublin',
      location: 'Dublin, Ireland (Collaborative)',
      period: '2018 – 2021',
      category: 'Research',
      summary: 'Collaborated with European microwave imaging teams on clinical breast cancer detection beamformers, resulting in joint Q1 publications in Elsevier Measurement and BSPC.',
    },
    {
      role: 'Manager & Technical Supervisor',
      organization: 'Amiran Teb Noafarin Company',
      location: 'Tehran, Iran',
      period: '2012 – 2015',
      category: 'Industry',
      summary: 'Directed engineering operations, regulatory compliance, and technical supervision of medical devices.',
    },
    {
      role: 'Olympiad & STEM Instructor',
      organization: 'School for Talented Students of Iran (NODET) & Mehr Taban International School',
      location: 'Iran',
      period: '2007 – 2020',
      category: 'Academic',
      summary: 'Mentored top-performing students in algorithms, programming (C++, Python), mathematics, physics, and practical electronics.',
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: 'Ph.D. in Biomedical Engineering',
      institution: 'Tarbiat Modares University, Tehran, Iran',
      period: '2015 – 2021',
      thesis: 'Introducing a Practical Beamformer Based on Delay-Multiply-and-Sum to Enhance the Contrast of the Resulting Images in Breast Confocal Microwave Imaging',
      supervisors: "Supervisor: Prof. Babak Mohammadzadeh Asl · Advisor: Dr. Declan O'Loughlin (Trinity College Dublin)",
      honors: ['Ranked #1 among Ph.D. students', 'Biomedical Engineering Publication Prize'],
      contributions: ['Chair, Tarbiat Modares University Society for Biomedical Engineering', 'Graduate Teaching Assistant'],
    },
    {
      degree: 'M.Sc. in Electrical Engineering',
      institution: 'K.N. Toosi University of Technology, Tehran, Iran',
      period: '2012 – 2015',
      thesis: 'Epilepsy Seizure Detection Using EEG via Multi-Layer Rough Neural Network',
      supervisors: 'Supervisor: Prof. Mohammad Teshnehlab · Advisor: Dr. Reza Jafari',
      honors: ['Ranked #2 among M.Sc. graduating students', 'Biomedical Engineering Publication Prize'],
      contributions: ['Teaching Assistant'],
    },
    {
      degree: 'B.Sc. in Electrical Engineering',
      institution: 'University of Tehran, Tehran, Iran',
      period: '2007 – 2012',
      thesis: 'Design, Hardware and Software for Recording and Analyzing ECG Signal',
      supervisors: 'Supervisor: Dr. Fariba Bahrami',
      honors: ['Best Iranian IEEE Student Branch (2011)', 'Rank #3 ACM Programming Contest at UT (2010)'],
      contributions: ['Chair, IEEE Student Branch of University of Tehran', 'Student Council Representative', 'Manager of Academic Camps & Paper Contests', 'Teaching Assistant'],
    },
  ] as EducationItem[],

  teaching: {
    lecturing: [
      'Digital Signal Processing',
      'Medical Imaging Devices',
      'Biomedical Instrumentation',
      'Signals and Systems',
      'Computer Programming',
      'Electromechanical & Medical Lab Devices',
      'Logic Circuit Lab',
      'Introduction to Biomedical Engineering',
      'Entrepreneurship in Medical Engineering',
      'Principles of Healthcare Management',
      'Materials in Medical Engineering',
      'Information Technology',
      'Physiology and Anatomy',
      'Physiology Lab',
    ],
    ta: [
      'Digital Image Processing',
      'Statistical Pattern Recognition',
      'Digital Signal Processing',
      'Signals and Systems',
      'Medical Imaging Devices',
      'Logic Circuit',
      'Fundamentals of Computer and Programming',
    ],
    advising: ['M.Sc. Thesis Supervision', 'B.Sc. Capstone & Research Projects'],
    workshops: ['MATLAB', 'Python', 'C++', 'Practical Electronics', 'Algorithms & Programming', 'Mathematics & Physics'],
  },

  awards: [
    { year: '2024', title: '1st Place, National Elite Projects', detail: 'Awarded for designing and building a complete medical thermal imaging system (hardware & software).', tier: 'National' },
    { year: '2022', title: 'National Top Talent (Top 0.01%)', detail: 'Selected among 500,000+ applicants by the National Elite Foundation.', tier: 'National' },
    { year: '2021', title: 'Rank #1 Ph.D. Graduate & Publication Prize', detail: 'Top-ranked Ph.D. student in Biomedical Engineering at Tarbiat Modares University.', tier: 'Academic' },
    { year: '2015', title: 'Rank #10 National Ph.D. Entrance Exam', detail: 'Ministry of Science & Research (also Top 20 in Ministry of Health & Medical Education).', tier: 'National' },
    { year: '2015', title: 'Rank #2 M.Sc. Graduate & Publication Prize', detail: 'K.N. Toosi University of Technology Biomedical Engineering Publication Prize.', tier: 'Academic' },
    { year: '2011', title: 'Bronze Medal · INFOMATRIX International', detail: '9th International Computer Project Competition (INFOMATRIX).', tier: 'International' },
    { year: '2011', title: 'Best Iranian IEEE Student Branch', detail: 'Recognized under leadership as Chair of University of Tehran IEEE Student Branch.', tier: 'International' },
    { year: '2010', title: 'Rank #3 · ACM Programming Competition', detail: 'University of Tehran ACM collegiate programming competition.', tier: 'Academic' },
    { year: '2007', title: 'Rank #1 · 3rd Iranian Programming Contest (IPS)', detail: 'First place nationwide in algorithmic programming.', tier: 'National' },
    { year: '2006', title: 'Rank #47 · Iranian Mathematics Olympiad', detail: 'Also ranked Top 1000 in both Iranian Physics and Computer Olympiads.', tier: 'National' },
  ] as AwardItem[],

  certificates: [
    { name: 'Artificial Intelligence with Python', issuer: 'Harvard University' },
    { name: 'Technical Supervisor for Medical Devices', issuer: 'National Medical Devices Directorate of Iran' },
    { name: 'Professional Medical Interpreting', issuer: 'Clinical Healthcare Interpreting Standards' },
    { name: 'Transcranial Magnetic Stimulation (TMS)', issuer: 'Neuromodulation Training' },
    { name: 'Transcranial Direct Current Stimulation (tDCS)', issuer: 'Neuromodulation Training' },
    { name: 'Electromagnetic Wave Propagation Workshop', issuer: 'Applied Electromagnetics Series' },
    { name: 'The A to Z of Getting Published & Maximizing Your Research Impact', issuer: 'Academic Publishing Workshop' },
  ],

  skills: {
    research: [
      'Algorithm Development & Optimization',
      'Nonlinear Beamforming (DAS / DMAS / Fast-DMAS)',
      'Biomedical Signal Processing (ECG, EEG, EMG)',
      'Medical Image Processing (CT, MRI, Thermal, MW, PA)',
      'Deep Learning & CNNs',
      'Statistical Pattern Recognition',
      'Analog & Digital Circuit Design',
    ],
    languages: [
      { name: 'MATLAB', level: 'Proficient' },
      { name: 'Python', level: 'Proficient' },
      { name: 'C++', level: 'Proficient' },
      { name: 'C#', level: 'Proficient' },
      { name: 'R', level: 'Familiar' },
      { name: 'Java', level: 'Familiar' },
      { name: 'Objective-C', level: 'Familiar' },
    ],
    tools: [
      'CST Microwave Studio',
      'Field II (Ultrasound)',
      'Altium Designer',
      'LabVIEW',
      'Simulink',
      'SPSS',
      'Proteus',
      'Git & GitHub',
    ],
    humanLanguages: [
      { name: 'English', level: 'Proficient' },
      { name: 'Persian (Farsi)', level: 'Native' },
      { name: 'Dari', level: 'Proficient' },
      { name: 'Tajiki', level: 'Proficient' },
      { name: 'Arabic', level: 'Elementary' },
    ],
  },

  references: [
    {
      name: 'Prof. Babak Mohammadzadeh Asl',
      role: 'Professor of Biomedical Engineering',
      institution: 'Tarbiat Modares University',
      country: 'Iran',
      email: 'babakmasl@modares.ac.ir',
    },
    {
      name: "Dr. Declan O'Loughlin",
      role: 'Assistant Professor',
      institution: 'Trinity College Dublin (University of Dublin)',
      country: 'Ireland',
      email: 'd.oloughlin@tcd.ie',
    },
    {
      name: 'Dr. Fariba Bahrami',
      role: 'Associate Professor',
      institution: 'University of Tehran',
      country: 'Iran',
      email: 'fbahrami@ut.ac.ir',
    },
    {
      name: 'Prof. Hamid Abrishami Moghaddam',
      role: 'Professor of Electrical Engineering',
      institution: 'K.N. Toosi University of Technology',
      country: 'Iran',
      email: 'moghaddam@kntu.ac.ir',
    },
    {
      name: 'Dr. Fatemeh Makouei',
      role: 'Research Fellow',
      institution: 'Copenhagen University – Rigshospitalet',
      country: 'Denmark',
      email: 'fatemeh.makouei@regionh.dk',
    },
    {
      name: 'Dr. Mahsa Sotoodeh',
      role: 'Postdoctoral Research Fellow',
      institution: 'University of Oslo',
      country: 'Norway',
      email: 'mahsasz@uio.no',
    },
  ] as ReferenceItem[],
};
