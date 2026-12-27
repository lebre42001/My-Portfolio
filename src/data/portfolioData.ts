export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  focus: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  category: 'Web Development' | 'IoT & LoRa' | 'IT Troubleshooting';
  title: string;
  description: string;
  skills: {
    name: string;
    context: string;
    years: string;
  }[];
}

export interface CredentialItem {
  id: string;
  type: 'Certification' | 'Education' | 'Coursework';
  title: string;
  issuer: string;
  year: string;
  note: string;
  driveUrl?: string;
}

export interface ProofLinkItem {
  id: string;
  label: string;
  url: string;
  kind: 'Prototype Photo' | 'Dashboard Screenshot' | 'Manuscript / PDF' | 'Demo Folder';
  note?: string;
}

export interface ProofLinksState {
  resumeDriveUrl: string;
  resumeFileName: string;
  certificatesFolderUrl: string;
  certificateLinks: Record<string, string>;
  customCertificates: CredentialItem[];
  capstoneProofs: ProofLinkItem[];
  demoVideoUrl: string;
  demoVideoTitle: string;
  demoVideoNote: string;
}

export interface WebDetail {
  problem: string;
  architecture: string[];
  stack: string[];
  outcomes: string[];
  boundaries?: string[];
  repoLabel: string;
  demoLabel: string;
}

export interface TroubleshootingDetail {
  symptom: string;
  environment: string;
  rootCause: string;
  resolutionSteps: string[];
  verificationAndPrevention: string[];
}

export interface PreviewImageItem {
  id: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  url: string;
  alt: string;
}

export interface CaseStudy {
  id: string;
  category: 'Web Development' | 'IT Troubleshooting';
  title: string;
  year: string;
  contextLine: string;
  summary: string;
  outcomeMetric: string;
  image?: string;
  imageAlt?: string;
  previewGallery?: PreviewImageItem[];
  svgTheme?: 'tls' | 'dns';
  featured?: boolean;
  isCapstone?: boolean;
  webDetail?: WebDetail;
  troubleshootingDetail?: TroubleshootingDetail;
}

export interface DiagnosticStep {
  command?: string;
  note: string;
}

export interface DiagnosticScenario {
  id: string;
  title: string;
  scope: string;
  severity: string;
  symptom: string;
  environment: string;
  steps: DiagnosticStep[];
  escalationNote: string;
}

export interface InquiryRecord {
  id: string;
  referenceCode: string;
  name: string;
  email: string;
  organization: string;
  inquiryType:
    | 'OJT / Internship Placement'
    | 'Junior IT / Web Role'
    | 'Website Project Help'
    | 'Hardware / Tech Support';
  timeline: string;
  message: string;
  createdAt: string;
}

export const PROOF_STORAGE_KEY = 'jordan_reyes_proof_links_v1';

export const DEFAULT_PROOF_LINKS: ProofLinksState = {
  resumeDriveUrl: 'https://drive.google.com/drive/folders/13Ox60E1bGZq1XFcy3HYNjzs4WTUwtfmp',
  resumeFileName: 'Resume / CV (Google Drive)',
  certificatesFolderUrl: 'https://drive.google.com/drive/folders/1vewidvBEckKcpRgT_QAMGfKbVid3KCEI',
  certificateLinks: {},
  customCertificates: [],
  capstoneProofs: [],
  demoVideoUrl: 'https://drive.google.com/file/d/1qJ9Iwy369GjKTySK9NUTiBrSXIbf8H4p/view?usp=sharing',
  demoVideoTitle: 'AksyRes System Walkthrough',
  demoVideoNote: 'Live demo video of the AksyRes system hosted on Google Drive',
};

export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isDirectImageUrl(raw: string): boolean {
  if (!isSafeHttpUrl(raw)) return false;
  try {
    const parsed = new URL(raw.trim());
    return /\.(png|jpe?g|webp|gif|bmp|avif)$/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

export const PROFILE = {
  name: 'Leonel Abrea',
  title: 'B.S. IT Student · AksyRes Capstone Manager · OJT Candidate (600 hrs)',
  location: 'Available On-Site, Hybrid, or Remote',
  email: 'lebre42001@gmail.com',
  secondaryEmail: 'abreaonel2001@gmail.com',
  githubUrl: 'https://github.com/lebre42001',
  responseWindow: 'Replies within 24 hours',
  availability: 'Ready for 600 required OJT hours in web development, IoT/LoRa systems, or IT support',
  heroHeadline: 'Dual-path web platforms, ESP32–LoRa hardware, and hands-on IT support.',
  heroLead:
    'I am a graduating IT student and Capstone Manager of AksyRes—an AI-powered LoRa emergency response and severity detection system built for MDRRMO workflows. I handle the Laravel backend, frontend UI, technical manuscript, and embedded ESP32–LoRa devices, and I am ready for a 600-hour OJT placement.',
  avatarImage: '/assets/aistudio/Resume_Pic_8a598ca0.png',
  avatarAlt: 'Portrait photo of Leonel Abrea',
  heroImage: '/src/assets/images/hero_it_workstation_1798330451766.jpg',
  heroImageAlt:
    'Dark minimalist student workstation with an ultra-wide monitor, mechanical keyboard, notebook, and precision screwdriver kit.',
  resumeSummaryText: `LEONEL ABREA
B.S. Information Technology Student — Capstone Manager (AksyRes) & IT Intern / OJT Candidate
Required OJT Hours: 600 hrs · Available On-Site, Hybrid, or Remote
Email: lebre42001@gmail.com | abreaonel2001@gmail.com

OBJECTIVE
4th-year IT student and Capstone Manager seeking a 600-hour On-the-Job Training (OJT) or internship placement in full-stack web development, IT support/troubleshooting, or IoT systems. Led end-to-end delivery of AksyRes: AI-Powered LoRa Emergency Response and Severity Detection System.

EXPERIENCE & LEADERSHIP
• Capstone Manager — AksyRes: AI-Powered LoRa Emergency Response and Severity Detection System (2025 – Present)
  Built the Laravel/PHP backend and frontend PWA (plus Android TWA launcher), authored the technical manuscript, and engineered the offline ESP32–LoRa multihop reporting path bridging field nodes via NODE_1 to MDRRMO administrators. Implemented description-based severity assistance (character TF-IDF + Logistic Regression with multilingual rules) and admin-invoked LoRa narrative similarity checks.
• IT Support Student Assistant — Campus Computer Lab (2025 – 2026, 4th year)
  Hands-on experience with file directories, Active Directory Domain Services (AD DS), Static and DHCP IP configuration, remote access, network file sharing, basic system administration, troubleshooting, and assembling PC components.

EDUCATION & CERTIFICATIONS
• 31 training & course certificates (available via Google Drive link)`,
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '600 hrs',
    label: 'Required OJT Hours',
    detail: 'Flexible full-time schedule open to on-site, hybrid, or remote placement',
  },
  {
    value: 'AksyRes',
    label: 'Capstone Manager',
    detail: 'Laravel PWA, backend, manuscript, and ESP32–LoRa offline hardware',
  },
  {
    value: '2 Paths',
    label: 'Online & LoRa Offline',
    detail: 'Rich internet PWA paired with raw-LoRa multihop field node forwarding',
  },
  {
    value: '31',
    label: 'Certificates Acquired',
    detail: 'Training and course certificates linkable individually or via Drive folder',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-capstone',
    role: 'Capstone Manager — Backend, Frontend, Manuscript & IoT Hardware',
    company: 'AksyRes: AI-Powered LoRa Emergency Response & Severity Detection System',
    location: 'Team Lead & Primary Builder',
    period: '2025 – Present',
    duration: 'Capstone',
    focus: 'Laravel PWA · ESP32–LoRa · ML Severity · Manuscript',
    summary:
      'Led end-to-end development of a dual-path road-accident reporting and MDRRMO response-support system covering both internet-connected reporting and an independent local ESP32–LoRa multihop offline route.',
    highlights: [
      'Built the hosted Laravel PWA (and Android TWA launcher) with civilian account verification, legal notices, device readiness checks, live selfie/blink proof, scene photo upload, landmark/GPS entry, and account-specific drafts.',
      'Engineered the offline ESP32-hosted Wi-Fi reporting portal and custom authenticated raw-LoRa multihop network—retaining up to 16 durable report records per origin node, preserving identity across relays, bridging via NODE_1 backhaul, and supporting bounded response-cache recovery.',
      'Integrated description-based severity assistance (character TF-IDF + balanced multinomial Logistic Regression with versioned multilingual phrase/context rules) producing Minor, Serious, Critical, or Needs review advisories for human MDRRMO confirmation.',
      'Built the source-aware MDRRMO admin dashboard (reports, evidence, node reference coordinates, audit history, exports) and an admin-invoked LoRa report similarity search in Laravel/PHP, while authoring the complete technical manuscript.',
    ],
    stack: ['Laravel / PHP', 'JavaScript / PWA', 'Android TWA', 'ESP32', 'Raw LoRa Multihop', 'TF-IDF & Logistic Regression', 'Technical Manuscript'],
  },
  {
    id: 'exp-lab-assistant',
    role: 'IT Support Student Assistant',
    company: 'Campus Computer Lab',
    location: '',
    period: '2025 – 2026',
    duration: '4th year',
    focus: 'AD DS · IP Addressing · Remote Access · PC Assembly',
    summary:
      'Gained practical experience in basic system administration, network configuration, desktop support, and assembling PC hardware components.',
    highlights: [
      'Managed organized file directories, shared network folders, and user access permissions across lab systems.',
      'Learned and practiced Active Directory Domain Services (AD DS) tasks including user accounts, groups, and basic domain administration.',
      'Configured both Static and DHCP IP addressing on workstations and verified local network connectivity.',
      'Set up and tested remote access connections and network file sharing between lab computers.',
      'Performed basic IT troubleshooting and assembled/checked PC components (motherboard, CPU, RAM, storage drives, power supply, and cabling).',
    ],
    stack: ['File Directories', 'AD DS', 'Static & DHCP IP', 'Remote Access', 'File Sharing', 'System Administration', 'PC Assembly', 'Basic Troubleshooting'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'skill-web',
    category: 'Web Development',
    title: 'Full-Stack Web & PWA Development',
    description: 'Backend APIs, responsive frontends, and admin dashboards delivered in AksyRes and coursework.',
    skills: [
      { name: 'Laravel & PHP', context: 'PWA routes, verification flows, audit logs, LoRa similarity search', years: 'Capstone' },
      { name: 'HTML5, CSS3 & Tailwind', context: 'Responsive layouts, admin tables, accessible contrast', years: 'Proficient' },
      { name: 'JavaScript, TypeScript & React', context: 'Interactive UIs, forms, drafts, filtered queues', years: 'Proficient' },
      { name: 'Android TWA & PWA', context: 'Installable web app packaging, mobile readiness checks', years: 'Capstone' },
      { name: 'SQL & Relational Databases', context: 'Schema design, report state tracking, exports', years: 'Capstone' },
      { name: 'Severity NLP Integration', context: 'Character TF-IDF, Logistic Regression, multilingual rules', years: 'Capstone' },
    ],
  },
  {
    id: 'skill-iot',
    category: 'IoT & LoRa',
    title: 'ESP32, Raw LoRa & Embedded Systems',
    description: 'Offline emergency communication path built to forward compact reports without mobile data on the phone.',
    skills: [
      { name: 'ESP32 Local Wi-Fi Portal', context: 'On-device reporting page for no-data field users', years: 'Capstone' },
      { name: 'Raw-LoRa Multihop Forwarding', context: 'Authenticated packets, relays preserving origin node ID', years: 'Capstone' },
      { name: 'Durable Queue & Recovery', context: 'Up to 16 local records per node, bounded reply cache', years: 'Capstone' },
      { name: 'Gateway Backhaul (NODE_1)', context: 'Bridging accepted LoRa packets to Laravel server', years: 'Capstone' },
      { name: 'Hardware & Power Testing', context: 'Wiring, antenna checks, serial debugging, voltage stability', years: 'Hands-on' },
      { name: 'Capstone Manuscript & Specs', context: 'System reviews, architecture diagrams, evaluation scope', years: 'Lead Author' },
    ],
  },
  {
    id: 'skill-troubleshooting',
    category: 'IT Troubleshooting',
    title: 'IT Support, System Admin & PC Hardware',
    description: 'Hands-on fundamentals practiced in IT labs covering networking, directory services, remote support, and hardware assembly.',
    skills: [
      { name: 'Active Directory (AD DS)', context: 'User accounts, groups, basic domain administration', years: 'Lab use' },
      { name: 'Static & DHCP IP Setup', context: 'IPv4 configuration, subnetting checks, gateway/DNS tests', years: 'Hands-on' },
      { name: 'File Directories & Sharing', context: 'Folder hierarchy, shared network drives, permissions', years: 'Hands-on' },
      { name: 'Remote Access & Support', context: 'Remote desktop setup, basic client-server access', years: 'Lab use' },
      { name: 'PC Component Assembly', context: 'Installing CPU, RAM, storage, PSU, and internal cabling', years: 'Hands-on' },
      { name: 'System Admin & Troubleshooting', context: 'OS setup, driver checks, basic hardware/network fixes', years: 'Hands-on' },
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-capstone-aksyres',
    category: 'Web Development',
    title: 'AksyRes: AI-Powered LoRa Emergency Response and Severity Detection System',
    year: '2026',
    contextLine: 'Capstone Manager · Laravel PWA, ESP32–LoRa, ML Severity & Manuscript',
    summary:
      'Dual-path road-accident reporting and MDRRMO response-support system pairing a hosted Laravel PWA (with Android TWA) and an independent ESP32–LoRa multihop offline route for low-connectivity areas.',
    outcomeMetric: 'Dual-path online + offline LoRa architecture',
    image: '/assets/aistudio/01-admin-dashboard-local-preview_1a954e34.png',
    imageAlt: 'AksyRes MDRRMO Admin Command dashboard showing Live Monitoring, severity breakdown, node map, and audit activity log.',
    previewGallery: [
      {
        id: 'aksyres-admin',
        label: 'Admin Response Dashboard',
        shortLabel: '01. Admin Command',
        subtitle:
          'Source-aware MDRRMO overview separating Online vs. LoRa reports, severity advisories (Minor, Serious, Critical / Fatal, Needs review), 10-node Leaflet map, and admin audit activity.',
        url: '/assets/aistudio/01-admin-dashboard-local-preview_1a954e34.png',
        alt: 'AksyRes Admin Response Overview dashboard with KPI cards, source-aware report cards, severity breakdown, 10-node OpenStreetMap view, and admin activity table.',
      },
      {
        id: 'aksyres-online',
        label: 'Online Civilian PWA Dashboard',
        shortLabel: '02. Online End-User',
        subtitle:
          'Installable Laravel PWA home screen for internet-connected civilians: Report Emergency, My Reports & Status, saved drafts, device permissions, quick tutorial, and live status tracking.',
        url: '/assets/aistudio/02-civilian-dashboard-local-preview_de64f232.png',
        alt: 'AksyRes mobile Civilian Home PWA interface showing Report Emergency, My Reports & Status, total/active/resolved counters, latest report card, and bottom navigation.',
      },
      {
        id: 'aksyres-lora',
        label: 'Offline ESP32–LoRa Portal',
        shortLabel: '03. LoRa End-User',
        subtitle:
          'ESP32 local Wi-Fi portal (192.168.4.1 on NODE_2) for no-data reporting: peer detection (dBm), 64-byte radio description budget, radio diagnostics, local saved queue, and 16-response cache.',
        url: '/assets/aistudio/03-offline-lora-dashboard-firmware-preview_d3c07f1e.png',
        alt: 'AksyRes offline ESP32–LoRa firmware web portal showing NODE_2 connection, LoRa peer signal strength, compact Emergency Report form with 64-byte limit, latest report, and responder messages.',
      },
    ],
    featured: true,
    isCapstone: true,
    webDetail: {
      problem:
        'Road-accident reporting delays happen when civilians face weak cellular signal, zero mobile data, or unreachable online services. Relying on an internet-only platform cuts off users during low-connectivity emergencies between the community and the MDRRMO receiving office.',
      architecture: [
        'Online Path (Laravel PWA + Android TWA): Verified civilian accounts, legal notices, device readiness check, account liveness verification, GPS coordinates, road/barangay landmark, scene photo, description, fresh live selfie/blink proof, and account-specific drafts.',
        'Offline Local Path (ESP32–LoRa Multihop): Nearby phone connects to an ESP32-hosted Wi-Fi portal with no mobile data required and submits a compact Road Accident description and landmark. Originating nodes retain up to 16 durable report records, relays preserve original identity, and NODE_1 bridges accepted traffic over its backhaul to Laravel while resolving registered origin-node reference coordinates.',
        'Reply Recovery & Lane Release: Server receipt can release the normal sending lane before a human reply arrives, while a bounded response cache and authenticated recovery request support later reply retrieval.',
        'Severity Assistance & Admin Verification: Analyzes eligible online and LoRa description text using character TF-IDF and balanced multinomial Logistic Regression plus versioned multilingual phrase/context rules (Minor, Serious, Critical, Needs review). The MDRRMO admin dashboard separates severity, LoRa veracity, and coordination states, tracks audit history/exports, and includes admin-invoked LoRa report similarity search in Laravel/PHP.',
      ],
      stack: [
        'Laravel / PHP',
        'PWA & Android TWA',
        'ESP32 Local Wi-Fi Portal',
        'Authenticated Raw LoRa',
        'Character TF-IDF',
        'Multinomial Logistic Regression',
        'Technical Manuscript',
      ],
      outcomes: [
        'Delivered a working dual-path civilian-to-MDRRMO reporting workflow covering both connected and zero-mobile-data reporting environments.',
        'As Capstone Manager, coordinated backend, frontend, hardware assembly/testing, and the complete technical manuscript with clear release review records.',
        'Ready to link Google Drive prototype photos, dashboard screenshots, and the capstone manuscript PDF directly in Proof & Documentation above.',
      ],
      boundaries: [
        'Addresses the information path between civilian reporting and authorized MDRRMO receivers—not automatic accident detection or autonomous rescue.',
        'Description-based severity assistance does not analyze scene photographs or perform clinical diagnoses; human reviewers confirm or correct all assessments.',
        'Registered node coordinates represent the fixed installation reference, not a continuously measured victim position; both paths remain subject to power, backhaul/network, and human operations.',
        'AI-assisted LoRa similarity analysis surfaces possible narrative relationships for admin review without establishing emergency truthfulness, single-incident certainty, or sender independence.',
      ],
      repoLabel: 'AksyRes Current System Review & LoRa Similarity Implementation Brief (2026)',
      demoLabel: 'Attach Google Drive proof images & manuscript via Manage Proof Links',
    },
  },
  {
    id: 'case-helpdesk-intake',
    category: 'Web Development',
    title: 'Student IT Helpdesk Request & FAQ Hub',
    year: '2025',
    contextLine: 'Course Project · React, Express, SQLite',
    summary:
      'Built a clean ticket-intake site with quick self-help tips so students can attach device details, room numbers, and error notes before calling a technician.',
    outcomeMetric: 'Complete CRUD workflow + inline FAQ search',
    image: '/src/assets/images/case_helpdesk_portal_1798330454172.jpg',
    imageAlt: 'Minimalist dark IT operations monitor displaying structured workflow panels beside a brushed aluminum trackpad.',
    webDetail: {
      problem:
        'In our campus lab, students often submitted incomplete help messages ("Wi-Fi down" or "won’t turn on") without mentioning their workstation number or operating system.',
      architecture: [
        'Guided request form conditionally displaying fields based on category (Hardware, Account/Login, Printer, or Network).',
        'Express backend validating payloads and saving tickets locally to SQLite with status updates (Open, In Progress, Resolved).',
        'Searchable FAQ cards shown beside the form covering quick fixes like printer queue resets and password portals.',
      ],
      stack: ['TypeScript', 'React', 'Node.js', 'Express', 'SQLite', 'REST API'],
      outcomes: [
        'Received top marks in Web Systems course for clear validation, accessible labels, and responsive mobile layout.',
        'Made ticket reproduction faster during mock helpdesk triage drills with classmates.',
        'Designed to easily connect to a company email or ticketing tool during an OJT placement.',
      ],
      repoLabel: 'github.com/leonel-abrea/student-helpdesk-hub',
      demoLabel: 'Source code and wireframe notes available on request',
    },
  },
  {
    id: 'case-network-dhcp',
    category: 'IT Troubleshooting',
    title: 'Lab Row Wi-Fi & APIPA (169.254.x.x) Fix',
    year: '2025',
    contextLine: 'Campus Lab Support · DHCP, Patch Cables, DNS',
    summary:
      'Isolated why six desktop stations in one lab row suddenly lost internet access before an afternoon exam and restored connectivity cleanly using structured CLI checks.',
    outcomeMetric: 'Restored all 6 PCs before class started',
    image: '/src/assets/images/case_network_rack_1798330454911.jpg',
    imageAlt: 'Enterprise network switch and patch panel cabinet with neatly combed dark gray and cobalt-blue patch cables.',
    troubleshootingDetail: {
      symptom:
        'Six adjacent lab computers showed "No Internet, Secured" while the rest of the room browsed normally right before a scheduled practical exam.',
      environment:
        'University Windows 11 lab desktops connected via wall jacks back to a managed rack switch inside the IT closet.',
      rootCause:
        'Running ipconfig /all revealed self-assigned 169.254.x.x APIPA addresses—meaning those machines could not reach the DHCP server. Checking the patch panel with the lab coordinator showed a loose uplink patch lead on the sub-switch serving that row.',
      resolutionSteps: [
        'Checked affected workstations using ipconfig /all and ping to confirm local link failure rather than DNS or browser settings.',
        'Verified neighboring rows worked to narrow the fault down to the single floor-box uplink feeding stations 19–24.',
        'Alerted the lab coordinator, re-seated the labeled patch cable cleanly, and verified switch port link lights returned.',
        'Ran ipconfig /release and ipconfig /renew on all six stations and tested campus LMS sign-in.',
      ],
      verificationAndPrevention: [
        'Confirmed valid DHCP leases, gateway ping, and live DNS resolution on every affected PC before students arrived.',
        'Added a labeled port map entry in the lab notebook so future interns can trace row 4 faster.',
      ],
    },
  },
  {
    id: 'case-asset-portal',
    category: 'Web Development',
    title: 'Campus Equipment Borrowing Web App',
    year: '2025',
    contextLine: 'Web Development · React, TypeScript, PostgreSQL',
    summary:
      'Replaced paper sign-out notebooks with a searchable web portal where lab students reserve laptops, cables, and microcontroller kits while admins monitor returns.',
    outcomeMetric: 'Cut checkout logging to under 25 sec',
    image: '/src/assets/images/case_inventory_web_1798330452435.jpg',
    imageAlt: 'Space-black laptop displaying a minimalist dark analytics interface on a charcoal slate surface.',
    webDetail: {
      problem:
        'Lab coordinators tracked borrowed laptops, HDMI adapters, and microcontroller kits in a handwritten logbook. Missing entries made it hard to check availability before class sessions.',
      architecture: [
        'Responsive React and TypeScript frontend with instant search, status filters, and quick borrow/return forms.',
        'Node.js and Express REST API validating required fields, student ID format, and due-date boundaries.',
        'Normalized PostgreSQL schema linking equipment items, borrower records, return timestamps, and condition notes.',
      ],
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL'],
      outcomes: [
        'Cut average item lookup and checkout recording from ~2 minutes on paper to under 25 seconds.',
        'Eliminated illegible handwritten borrower records during pilot testing with lab assistants.',
        'Strengthened the full-stack patterns carried forward into AksyRes.',
      ],
      repoLabel: 'github.com/leonel-abrea/campus-lab-borrow',
      demoLabel: 'Available to walk through live during OJT interview',
    },
  },
  {
    id: 'case-api-nplus1',
    category: 'Web Development',
    title: 'Club Event Site Search & Pagination Upgrade',
    year: '2024',
    contextLine: 'Student Org Website · Node.js, PostgreSQL, Pagination',
    summary:
      'Sped up our IT club’s archived event directory by replacing a heavy full-table fetch with filtered SQL queries, clean pagination, and clear empty-search feedback.',
    outcomeMetric: 'Payload cut by 82% on mobile connections',
    svgTheme: 'dns',
    webDetail: {
      problem:
        'Our student organization website fetched every past event, workshop slide link, and attendee note at once on page load, making mobile browsing sluggish on campus Wi-Fi.',
      architecture: [
        'Refactored the backend route to accept search, semester filter, and page parameters using safe parameterized SQL.',
        'Added a lightweight database index on the event date column and capped responses to 12 items per page.',
        'Updated the frontend list to preserve filter states and show a clear reset button when searches return no results.',
      ],
      stack: ['React', 'Node.js', 'PostgreSQL', 'Parameterized SQL', 'REST API'],
      outcomes: [
        'Shrank JSON response size from ~640 KB down to ~110 KB per load on the main directory page.',
        'Improved mobile responsiveness for students checking workshop schedules between classes.',
        'Documented the API query format in the club README for incoming student officers.',
      ],
      repoLabel: 'github.com/leonel-abrea/it-club-events',
      demoLabel: 'Walkthrough & before/after DevTools screenshots ready',
    },
  },
  {
    id: 'case-tls-chain',
    category: 'IT Troubleshooting',
    title: 'Staging Site HTTPS Certificate Chain Fix',
    year: '2024',
    contextLine: 'Home Lab Deployment · TLS / HTTPS, Nginx, Linux',
    summary:
      'Solved a browser privacy warning that appeared on Firefox and mobile devices during a self-hosted web project demo by correcting the reverse-proxy certificate bundle.',
    outcomeMetric: 'Trusted across Chrome, Firefox & mobile',
    svgTheme: 'tls',
    troubleshootingDetail: {
      symptom:
        'My self-hosted class demo loaded fine in desktop Chrome, but Firefox and a professor’s iPhone displayed an "Unknown Issuer" HTTPS security warning.',
      environment:
        'Ubuntu VM home lab running Nginx as a reverse proxy in front of a web app backend.',
      rootCause:
        'The Nginx server block referenced cert.pem (leaf certificate only) rather than fullchain.pem, omitting the intermediate certificate required by clients without a cached trust chain.',
      resolutionSteps: [
        'Inspected the live handshake with openssl s_client -showcerts from a clean terminal to spot the missing intermediate entry.',
        'Updated the Nginx ssl_certificate path to point to fullchain.pem and ran sudo nginx -t to confirm valid syntax.',
        'Reloaded Nginx gracefully and re-tested the dry-run renewal command.',
      ],
      verificationAndPrevention: [
        'Verified clean green-lock HTTPS delivery across Firefox private window, curl, and mobile LTE.',
        'Saved a quick deployment checklist in my personal notes repository for all future web demos.',
      ],
    },
  },
];

export const DIAGNOSTIC_SCENARIOS: DiagnosticScenario[] = [
  {
    id: 'diag-wifi',
    title: 'No Internet / APIPA (169.254.x.x)',
    scope: 'First-Line Support · DHCP & DNS',
    severity: 'Common lab & office ticket',
    symptom: 'User connects to Wi-Fi or Ethernet but websites and internal apps will not load.',
    environment: 'Windows, macOS, or Linux workstation on a campus or office network.',
    steps: [
      {
        command: 'ipconfig /all   # macOS/Linux: ip addr && cat /etc/resolv.conf',
        note: 'Check IPv4 address, default gateway, and DNS servers. A 169.254.x.x address means DHCP did not respond.',
      },
      {
        command: 'ping -n 4 <default_gateway>   # macOS/Linux: ping -c 4 <gateway>',
        note: 'Verify local reachability to the router before testing outside sites.',
      },
      {
        command: 'nslookup example.com 1.1.1.1',
        note: 'Check whether the issue is a local DNS failure or a full connection drop.',
      },
      {
        command: 'ipconfig /release && ipconfig /renew',
        note: 'Try renewing the IP lease; inspect the Ethernet cable or Wi-Fi profile if it still times out.',
      },
    ],
    escalationNote: 'Log the workstation number, wall-jack label, and command output before escalating multi-PC outages to a senior network admin.',
  },
  {
    id: 'diag-pc',
    title: 'Slow Workstation or Frequent App Freezes',
    scope: 'Deskside Support · Hardware & OS',
    severity: 'Daily OJT task',
    symptom: 'A user’s PC boots slowly, runs loudly, or freezes when opening browsers and office apps.',
    environment: 'Windows 10/11 or Ubuntu laptop/desktop assigned to staff or students.',
    steps: [
      {
        note: 'Open Task Manager (or htop on Linux) to spot whether CPU, RAM, or Disk usage is pinned near 100%.',
      },
      {
        note: 'Confirm available free drive space (keep at least 15–20% free) and disable unnecessary startup programs.',
      },
      {
        command: 'wmic diskdrive get status   # Windows basic SMART health check',
        note: 'Screen for early drive failure warnings and ensure important user files are backed up before deeper repairs.',
      },
      {
        note: 'Inspect air vents for dust buildup, apply pending OS/driver updates, and run a clean reboot verification.',
      },
    ],
    escalationNote: 'Never wipe or format a user’s device until you double-check and verify a completed backup with the owner.',
  },
];
