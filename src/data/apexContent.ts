import type {
  BlogArticle,
  EngagementTier,
  EnterprisePillar,
  FeatureHighlight,
  HeroSlide,
  JobOpening,
  MetricStat,
  OfficeLocation,
  ProcessStep,
  ProjectCase,
  ServiceOffering,
  TestimonialItem,
  WebinarSession,
} from '../types/apex';

export const BRAND_INFO = {
  name: 'Apex-Tek',
  legalName: 'Apex-Tek Placement Consultants Pvt. Ltd.',
  domain: 'https://www.apex-tek.in/',
  parentCompany: 'APN Consulting, Inc.',
  foundedYear: 2008,
  primaryEmail: 'info@apex-tek.in',
  corporateEmail: 'sujatak@apnconsultinginc.com',
  indiaPhone: '+91-120-4166374',
  usPhone: '+1 (609) 924-3400',
};

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'noida',
    regionLabel: 'India Delivery Center · Noida',
    entityName: 'Apex-Tek Placement Consultants Pvt. Ltd.',
    addressLines: [
      'BSI Business Park, Suite No. 03, Ground Floor',
      'H Block, Plot No. 161, Sector 63',
      'Noida, Uttar Pradesh 201301, India',
    ],
    phone: '+91-120-4166374',
    email: 'info@apex-tek.in',
    hours: 'Mon – Fri · 09:30 AM – 06:30 PM IST',
  },
  {
    id: 'delhi',
    regionLabel: 'Registered Corporate Office · Delhi',
    entityName: 'Apex-Tek Placement Consultants Pvt. Ltd.',
    addressLines: [
      'HU-67, Pitampura',
      'New Delhi - 110034, India',
    ],
    phone: '+91-120-4166374',
    email: 'sujatak@apnconsultinginc.com',
    hours: 'Mon – Fri · 09:30 AM – 06:00 PM IST',
  },
  {
    id: 'new-jersey',
    regionLabel: 'North America Parent HQ · New Jersey',
    entityName: 'APN Consulting, Inc. (Parent Organization)',
    addressLines: [
      'Princeton Park Corporate Center',
      '1100 Cornwall Road, Suite 219',
      'Monmouth Junction, NJ 08852, USA',
    ],
    phone: '+1 (609) 924-3400',
    email: 'info@apex-tek.in',
    hours: 'Mon – Fri · 08:30 AM – 05:30 PM EST',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'workflow-digitization',
    kicker: 'Enterprise Digital Transformation · India & North America',
    headline: 'Digitize Core Workflows with Precision Engineering',
    subheadline:
      'Apex-Tek partners with enterprise leaders to modernize legacy platforms, automate operational workflows, and deploy resilient cloud-native systems at scale.',
    ctaLabel: 'Free Consultation',
    secondaryLabel: 'Explore Enterprise Solutions',
    secondaryRoute: '/services/enterprise-solutions',
    image: '/src/assets/images/hero_enterprise_modernization_1796285347572.jpg',
    imageAlt: 'Enterprise technology executives reviewing cloud modernization architecture in a modern glass boardroom',
  },
  {
    id: 'skilled-it-talent',
    kicker: 'Specialized Workforce Solutions · Est. 2008',
    headline: 'Skilled IT Talent Ready for High-Velocity Delivery',
    subheadline:
      'From contract-to-hire engineers to dedicated RPO pods across Noida, Delhi NCR, and New Jersey, we match domain-vetted specialists to your exact delivery roadmap.',
    ctaLabel: 'Free Consultation',
    secondaryLabel: 'View Staffing Services',
    secondaryRoute: '/services/staffing-services',
    image: '/src/assets/images/hero_global_talent_1796285347498.jpg',
    imageAlt: 'Senior IT engineering and consulting team collaborating across architectural specifications',
  },
  {
    id: 'business-modernization',
    kicker: 'Quality Assurance & Country Enablement',
    headline: 'Modernize Operations with Assured Quality & Governance',
    subheadline:
      'Accelerate release confidence through our Testing Center of Excellence and establish compliant global delivery hubs without operational friction.',
    ctaLabel: 'Free Consultation',
    secondaryLabel: 'Discover Testing CoE',
    secondaryRoute: '/services/testing-coe',
    image: '/src/assets/images/project_cloud_infrastructure_1796285348132.jpg',
    imageAlt: 'Modern cloud engineering and QA operations center with collaborative glass workspaces',
  },
];

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    id: 'it-management',
    title: 'IT Management',
    description:
      'End-to-end infrastructure governance, SLA-backed application support, and proactive systems oversight.',
    iconName: 'Server',
    targetRoute: '/services/enterprise-solutions',
  },
  {
    id: 'cloud-services',
    title: 'Cloud Services',
    description:
      'Multi-cloud migration blueprints, Kubernetes orchestration, and automated DevSecOps pipelines.',
    iconName: 'Cloud',
    targetRoute: '/services/enterprise-solutions',
  },
  {
    id: 'data-security',
    title: 'Data Security',
    description:
      'Zero-trust access controls, regulatory compliance readiness, and continuous vulnerability assurance.',
    iconName: 'ShieldCheck',
    targetRoute: '/services/testing-coe',
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    description:
      'Applied predictive analytics, intelligent document processing, and production-grade ML workflows.',
    iconName: 'Cpu',
    targetRoute: '/services/enterprise-solutions',
  },
];

export const ABOUT_SECTION_COPY = {
  eyebrow: 'About Us · Setting Industry Standards',
  headline: 'Setting Industry Standards Across Consulting, Engineering, and Talent',
  lead:
    'Founded in 2008 as a wholly owned India subsidiary of New Jersey-based APN Consulting, Inc., Apex-Tek unites deep enterprise engineering with disciplined talent acquisition across India, the United States, and Canada.',
  body:
    'Through https://www.apex-tek.in/ and our integrated delivery centers in Noida Sector 63 and Delhi NCR, our certified consultants, proprietary talent-vetting frameworks, and Apex-Tek Academy pipelines help systems integrators, healthcare networks, financial institutions, and software enterprises build resilient technology teams and modern digital platforms.',
  pillars: [
    '18+ years of cross-border IT consulting & workforce delivery since 2008',
    'Dedicated technical recruiter & solution architect pods aligned by domain',
    'Unified accountability across staffing, Testing CoE, and country enablement',
  ],
  image: '/src/assets/images/about_corporate_atrium_1796285349389.jpg',
  imageAlt: 'Apex-Tek corporate consulting atrium with architectural limestone and glass daylight',
};

export const SERVICES_OVERVIEW: ServiceOffering[] = [
  {
    id: 'enterprise-solutions',
    index: '01',
    title: 'Enterprise Solutions',
    summary:
      'Full-lifecycle ERP modernization, cloud platform architecture, and managed application delivery led by certified domain consultants.',
    deliverables: ['Solution Architecture & Migration', 'Managed Services & L2/L3 Support', 'Apex-Tek Academy Upskilling'],
    route: '/services/enterprise-solutions',
    tab: 'delivery-capability',
  },
  {
    id: 'talent-that-delivers',
    index: '02',
    title: 'Talent That Delivers',
    summary:
      'Precision IT staffing, contract-to-hire, direct permanent placement, and Recruitment Process Outsourcing (RPO) tailored for rapid scale.',
    deliverables: ['Technical Screening Pods', 'Systems Integrator & Healthcare Focus', 'India, US & Canada Coverage'],
    route: '/services/staffing-services',
  },
  {
    id: 'workflows-simplified',
    index: '03',
    title: 'Workflows Simplified',
    summary:
      'Country Enablement and business process digitization that streamline cross-border operations, compliance, and vendor governance.',
    deliverables: ['GCC & Entity Setup Support', 'Payroll & Compliance Enablement', 'Process Automation Playbooks'],
    route: '/services/country-enablement',
  },
  {
    id: 'smart-testing-assured',
    index: '04',
    title: 'Smart Testing Assured',
    summary:
      'Independent Testing Center of Excellence (CoE) delivering continuous test automation, performance engineering, and release governance.',
    deliverables: ['CI/CD Automation Frameworks', 'Security & Load Validation', 'Zero-Defect Release Gates'],
    route: '/services/testing-coe',
  },
];

export const SPOTLIGHT_CARDS = [
  {
    id: 'build-smart',
    kicker: 'Build Smart',
    title: 'Architect Resilient Digital Platforms from Day One',
    description:
      'Deploy modular cloud services, clean API integrations, and automated quality gates backed by our Noida and New Jersey engineering leadership.',
    ctaLabel: 'Explore Enterprise Solutions',
    route: '/services/enterprise-solutions' as const,
  },
  {
    id: 'scale-faster',
    kicker: 'Scale Faster',
    title: 'Expand Engineering Capacity Without Hiring Bottlenecks',
    description:
      'Activate pre-vetted full-stack developers, QA automation leads, and ERP specialists within days through our dedicated staffing and country enablement teams.',
    ctaLabel: 'Explore Staffing Services',
    route: '/services/staffing-services' as const,
  },
];

export const METRICS_STATS: MetricStat[] = [
  {
    id: 'happy-clients',
    label: 'Happy Clients',
    target: 185,
    suffix: '+',
    context: 'Active enterprise & healthcare accounts served across India and North America',
  },
  {
    id: 'companies',
    label: 'Partner Companies',
    target: 92,
    suffix: '+',
    context: 'Systems integrators, insurers, and SaaS leaders supported since 2008',
  },
  {
    id: 'projects-done',
    label: 'Projects Delivered',
    target: 640,
    suffix: '+',
    context: 'Enterprise modernization, QA automation, and RPO engagements completed',
  },
];

export const WORKING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'Audit existing systems, talent gaps, compliance constraints, and business KPIs with your technology and procurement stakeholders.',
    deliverable: 'Capability & Risk Baseline',
  },
  {
    step: '02',
    title: 'Planning',
    description:
      'Define architecture blueprints, automated testing criteria, milestone staffing schedules, and transparent SLA governance.',
    deliverable: 'Delivery Roadmap & Staffing Plan',
  },
  {
    step: '03',
    title: 'Execute',
    description:
      'Mobilize certified consultants and dedicated engineering pods in iterative sprints with continuous quality assurance.',
    deliverable: 'Production Releases & Talent Onboarding',
  },
  {
    step: '04',
    title: 'Deliver',
    description:
      'Validate production stability, complete knowledge transfer through Apex-Tek Academy, and transition into managed support.',
    deliverable: 'Measured Outcomes & Ongoing Support',
  },
];

export const PROJECTS_SHOWCASE: ProjectCase[] = [
  {
    id: 'innovative-interfaces',
    title: 'Innovative Interfaces',
    category: 'Interfaces',
    clientSector: 'Healthcare & Patient Portals',
    outcome: '42% faster clinician onboarding across 18 regional clinics',
    summary:
      'Redesigned a fragmented patient intake and scheduling suite into a unified, accessible web workspace with real-time eligibility verification.',
    architectureNotes: [
      'Component-driven React & TypeScript interface system with WCAG AA compliance',
      'Role-based clinical views reducing daily navigation clicks by 35%',
      'Automated cross-browser regression coverage via Testing CoE',
    ],
    image: '/src/assets/images/hero_enterprise_modernization_1796285347572.jpg',
  },
  {
    id: 'product-engineering',
    title: 'Product Engineering',
    category: 'Engineering',
    clientSector: 'Insurance Technology',
    outcome: '99.95% claims processing uptime with 3x release cadence',
    summary:
      'Re-architected a monolithic policy underwriting engine into containerized microservices deployed on multi-region cloud infrastructure.',
    architectureNotes: [
      'Event-driven policy rules engine with automated blue-green deployments',
      'Dedicated 14-engineer Apex-Tek pod integrated directly into client Agile rituals',
      'Comprehensive API contract and load testing up to 12,000 concurrent claims',
    ],
    image: '/src/assets/images/project_cloud_infrastructure_1796285348132.jpg',
  },
  {
    id: 'analytic-solutions',
    title: 'Analytic Solutions',
    category: 'Analytics',
    clientSector: 'Global Systems Integrator',
    outcome: 'Unified executive telemetry across 6 regional delivery hubs',
    summary:
      'Built a centralized workforce utilization and delivery forecasting warehouse surfacing SLA adherence, bench readiness, and margin trends.',
    architectureNotes: [
      'Automated ETL pipelines ingesting ERP, ATS, and time-tracking feeds',
      'Tabular KPI dashboards enabling weekly capacity planning in under 10 minutes',
      'Row-level security controls aligned to regional data residency mandates',
    ],
    image: '/src/assets/images/blog_quality_engineering_1796285348213.jpg',
  },
  {
    id: 'product-design',
    title: 'Product Design',
    category: 'Interfaces',
    clientSector: 'B2B Financial Services',
    outcome: '28% reduction in commercial loan underwriting cycle time',
    summary:
      'Conducted workflow discovery with credit analysts to craft a dense, keyboard-first underwriting workbench replacing manual spreadsheet handoffs.',
    architectureNotes: [
      'Zero-latency document inspection side-by-side with financial ratios',
      'Standardized design tokens and reusable form validation patterns',
      'Iterative usability validation across 40+ enterprise analysts',
    ],
  },
  {
    id: 'growth-strategies',
    title: 'Growth Strategies',
    category: 'Platform',
    clientSector: 'Enterprise SaaS Provider',
    outcome: 'Scaled India Global Capability Center to 55 specialists in 90 days',
    summary:
      'Executed end-to-end Country Enablement and RPO hiring across Noida and Bengaluru, establishing engineering, QA, and support functions.',
    architectureNotes: [
      'Structured technical competency scorecards with 88% first-year retention',
      'Compliant India payroll, onboarding, and workspace readiness playbooks',
      'Seamless alignment with New Jersey executive leadership',
    ],
  },
  {
    id: 'platform-integration',
    title: 'Platform Integration',
    category: 'Engineering',
    clientSector: 'Manufacturing & Logistics',
    outcome: 'Eliminated 1,400+ manual data reconciliation hours per quarter',
    summary:
      'Connected legacy ERP inventory ledgers with modern cloud CRM and supplier portals via resilient middleware and automated audit logging.',
    architectureNotes: [
      'Idempotent REST & webhook integration bus with dead-letter recovery',
      'Automated reconciliation alerts and end-to-end transaction traceability',
      '24/7 L2/L3 managed monitoring post-launch',
    ],
  },
];

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    id: 'silver',
    name: 'Silver',
    subtitle: 'Essential Talent & Sprint Augmentation',
    cadence: 'Flexible Monthly Retainer · 1–5 Specialists',
    rateLabel: 'Rapid Deployment',
    description:
      'Ideal for teams needing immediate, pre-vetted IT engineers, QA analysts, or ERP specialists under contract or contract-to-hire terms.',
    features: [
      'Domain-vetted engineers matched within 5–7 business days',
      'Dedicated technical recruiter & account coordinator',
      'Contract, contract-to-hire, or direct placement flexibility',
      'Bi-weekly performance & onboarding check-ins',
    ],
    ctaLabel: 'Buy Now · Select Silver',
  },
  {
    id: 'gold',
    name: 'Gold',
    subtitle: 'Managed Testing CoE & Delivery Pod',
    cadence: 'Quarterly Engagement · Cross-Functional Pod',
    rateLabel: 'Most Selected',
    recommended: true,
    description:
      'Designed for organizations scaling product engineering or establishing an automated Testing Center of Excellence with guaranteed SLAs.',
    features: [
      'Dedicated engineering & QA automation pod (6–15 specialists)',
      'CI/CD test automation & performance benchmarking framework',
      'Lead Solution Architect oversight from Noida & New Jersey',
      '24/7 priority incident response & sprint velocity reporting',
    ],
    ctaLabel: 'Buy Now · Select Gold',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    subtitle: 'Enterprise Transformation & Country Enablement',
    cadence: 'Annual Partnership · Multi-Region Program',
    rateLabel: 'Full Governance',
    description:
      'Comprehensive strategic partnership combining legacy modernization, full RPO pipelines, Academy training, and India/US delivery center enablement.',
    features: [
      'Custom Enterprise Solutions architecture & cloud modernization',
      'Dedicated RPO hiring engine + Country Enablement setup',
      'Apex-Tek Academy custom certification & upskilling tracks',
      'Executive QBRs, custom SLA governance, and 24/7 managed support',
    ],
    ctaLabel: 'Buy Now · Select Platinum',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Before partnering with Apex-Tek, our claims platform releases took six weeks of manual regression. Within one quarter, their Testing CoE automated 78% of our core test suite and cut production defects in half.',
    author: 'Rajeshwari Menon',
    role: 'VP of Quality Engineering',
    organization: 'Meridian Health Systems',
    outcomeTag: '78% test automation coverage in 90 days',
  },
  {
    id: 't2',
    quote:
      'Apex-Tek bridged our New Jersey architecture team with a high-caliber Noida engineering pod. Their technical vetting saved our directors dozens of interview hours and helped us ship our cloud portal ahead of schedule.',
    author: 'David Kowalski',
    role: 'Director of Enterprise Platforms',
    organization: 'Northbridge Insurance Group',
    outcomeTag: '12 senior engineers onboarded in 3 weeks',
  },
  {
    id: 't3',
    quote:
      'Launching an offshore delivery team usually stalls on compliance and retention. Apex-Tek handled our Country Enablement and specialized RPO end to end, delivering 94% retention across our first year.',
    author: 'Ananya Deshmukh',
    role: 'Chief Operating Officer',
    organization: 'Veritas FinTech Solutions',
    outcomeTag: '94% first-year specialist retention',
  },
];

export const ENTERPRISE_PILLARS: EnterprisePillar[] = [
  {
    key: 'delivery-capability',
    label: 'Delivery Capability',
    title: 'Global Delivery Across Noida, Delhi NCR, and New Jersey',
    summary:
      'Synchronized onshore-offshore execution uniting US executive client alignment with deep engineering capacity in Noida Sector 63.',
    highlights: [
      'Follow-the-sun sprint handoffs bridging EST and IST time zones',
      'ISO-aligned security governance and milestone accountability',
      'Scalable pods from single specialists to 50+ member delivery units',
    ],
    outcomeMetric: '99.4% SLA adherence across active managed engagements',
  },
  {
    key: 'solution-areas',
    label: 'Solution Areas',
    title: 'Cloud Modernization, Enterprise Apps, Data & Intelligent Automation',
    summary:
      'Pragmatic engineering across core enterprise ecosystems, API integration layers, cloud-native workloads, and applied machine learning.',
    highlights: [
      'Cloud migration, Kubernetes orchestration, and FinOps optimization',
      'Enterprise ERP, CRM, and bespoke microservices integration',
      'Applied ML pipelines for document extraction and predictive analytics',
    ],
    outcomeMetric: '38% average infrastructure & operational cost reduction',
  },
  {
    key: 'industry-focus',
    label: 'Industry Focus',
    title: 'Deep Domain Fluency in Regulated & High-Scale Verticals',
    summary:
      'Purpose-built practices serving Systems Integrators, Healthcare, Insurance, Banking & Financial Services, and B2B SaaS.',
    highlights: [
      'Healthcare interoperability, HIPAA-conscious workflows, and payer/provider portals',
      'Insurance underwriting, claims modernization, and policy administration',
      'Co-delivery partnerships supporting Tier-1 Systems Integrators',
    ],
    outcomeMetric: '18+ years serving regulated enterprise verticals',
  },
  {
    key: 'certified-consultants',
    label: 'Certified Consultants',
    title: 'Multi-Stage Vetted Architects, Developers, and QA Leads',
    summary:
      'Every Apex-Tek consultant undergoes rigorous technical evaluation, system-design review, and communication readiness checks.',
    highlights: [
      'Cloud-certified architects (AWS, Azure, GCP) and DevSecOps specialists',
      'Full-stack TypeScript, Java, .NET, Python, and SAP/Salesforce practitioners',
      'ISTQB and automated Playwright/Selenium/Cypress quality engineers',
    ],
    outcomeMetric: 'Top 6% technical interview pass-through selection',
  },
  {
    key: 'apex-tek-academy',
    label: 'Apex-Tek Academy',
    title: 'Continuous Upskilling & Role-Ready Talent Readiness',
    summary:
      'Our internal enablement and upskilling initiative aligns engineers to client tech stacks, compliance protocols, and modern Agile toolchains.',
    highlights: [
      'Bootcamps for cloud-native engineering, automated testing, and AI tooling',
      'Domain-specific onboarding modules for healthcare and insurance systems',
      'Continuous certification sponsorship keeping teams current',
    ],
    outcomeMetric: '40% faster ramp-up to first production commit',
  },
  {
    key: 'managed-services',
    label: 'Managed Services & Support',
    title: '24/7 Application Reliability, Monitoring, and L2/L3 Support',
    summary:
      'Keep mission-critical enterprise workloads resilient around the clock with structured incident response, patching, and root-cause remediation.',
    highlights: [
      '24/7 operational coverage backed by defined P1–P4 response SLAs',
      'Proactive observability, log analytics, and performance tuning',
      'Continuous backlog resolution and security dependency updates',
    ],
    outcomeMetric: '< 15 min critical P1 incident acknowledgment',
  },
  {
    key: 'implementation-approach',
    label: 'Implementation Approach',
    title: 'Disciplined 4-Phase Delivery from Discovery to Handover',
    summary:
      'Predictable, transparent execution grounded in early risk identification, modular builds, automated quality gates, and documented transfer.',
    highlights: [
      'Discovery workshops yielding concrete architecture and staffing matrices',
      'Two-week sprint increments with live stakeholder demos',
      'Automated Testing CoE sign-off prior to every production release',
    ],
    outcomeMetric: 'On-time milestone delivery across 640+ projects',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'testing-coe-velocity',
    title: 'Why an Independent Testing CoE Accelerates Enterprise Release Velocity',
    category: 'Testing CoE',
    publishedAt: 'November 18, 2026',
    readTime: '5 min read',
    author: 'Apex-Tek Architecture Practice',
    excerpt:
      'How shifting from ad-hoc manual QA to a centralized Testing Center of Excellence eliminates release bottlenecks and lowers defect escape rates.',
    image: '/src/assets/images/blog_quality_engineering_1796285348213.jpg',
    content: [
      'Enterprise software teams rarely slow down because developers cannot write features fast enough—they slow down when regression verification becomes a manual bottleneck right before release.',
      'An independent Testing Center of Excellence (CoE) standardizes automation frameworks, synthetic test data, and CI/CD quality gates across every squad. Rather than rebuilding test harnesses per project, teams inherit proven Playwright, API contract, and load-testing templates from day one.',
      'At Apex-Tek, our Noida and New Jersey QA leaders pair dedicated automation engineers with domain business analysts so critical healthcare and insurance workflows stay continuously verified without slowing sprint cadence.',
    ],
  },
  {
    id: 'cross-border-talent-india-us',
    title: 'Building High-Retention India–US Engineering Pods for Systems Integrators',
    category: 'Staffing & RPO',
    publishedAt: 'October 29, 2026',
    readTime: '4 min read',
    author: 'Apex-Tek Talent Advisory',
    excerpt:
      'Practical benchmarks for structuring hybrid delivery pods between Noida Sector 63 and North American headquarters without cultural or handoff friction.',
    image: '/src/assets/images/hero_global_talent_1796285347498.jpg',
    content: [
      'High-performing cross-border engineering depends on shared ownership rather than ticket-throwing across time zones. When India delivery specialists participate directly in architecture reviews and sprint planning, velocity climbs immediately.',
      'Through our parent organization APN Consulting, Inc. in New Jersey and Apex-Tek’s Noida hub, we structure pods with overlapping morning/evening collaboration windows, clear technical leads, and continuous upskilling through Apex-Tek Academy.',
      'The result is measurable: higher code quality, faster incident resolution, and specialist retention well above industry averages.',
    ],
  },
  {
    id: 'country-enablement-playbook',
    title: 'The Country Enablement Blueprint: Launching Compliant Delivery Hubs Faster',
    category: 'Country Enablement',
    publishedAt: 'October 11, 2026',
    readTime: '6 min read',
    author: 'Apex-Tek Advisory Team',
    excerpt:
      'Key operational, legal, and talent milestones every technology enterprise should sequence before scaling an international capability center.',
    image: '/src/assets/images/about_corporate_atrium_1796285349389.jpg',
    content: [
      'Expanding into a new engineering market involves far more than opening job requisitions. Organizations must align statutory compliance, payroll infrastructure, workspace security, and technical employer branding simultaneously.',
      'Apex-Tek’s Country Enablement practice de-risks market entry by providing turnkey workforce onboarding, local compliance governance, and dedicated recruitment pods while your leadership stays focused on product strategy.',
    ],
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Full-Stack Engineer (React & TypeScript)',
    department: 'Enterprise Solutions',
    location: 'Noida, Sector 63 (Hybrid)',
    workModel: 'Full-Time',
    experience: '5–8 Years',
    summary:
      'Lead frontend architecture and REST/GraphQL integration for enterprise cloud modernization clients across US and India time zones.',
    requirements: [
      'Deep proficiency in React, TypeScript, Tailwind CSS, and Node.js',
      'Experience designing accessible enterprise dashboards and workflows',
      'Strong collaboration with US-based product stakeholders',
    ],
  },
  {
    id: 'job-2',
    title: 'QA Automation Lead — Testing CoE',
    department: 'Testing CoE',
    location: 'Noida / Delhi NCR (Hybrid)',
    workModel: 'Full-Time',
    experience: '6–10 Years',
    summary:
      'Architect CI/CD automated regression suites using Playwright, Cypress, and API performance tooling for healthcare and insurance engagements.',
    requirements: [
      'Proven leadership building scalable automation frameworks from scratch',
      'Expertise in Playwright/Selenium, REST Assured, and GitHub Actions/Jenkins',
      'Strong defect triage and stakeholder reporting discipline',
    ],
  },
  {
    id: 'job-3',
    title: 'Cloud & DevSecOps Architect',
    department: 'Enterprise Solutions',
    location: 'Monmouth Junction, NJ / Remote US',
    workModel: 'Contract-to-Hire',
    experience: '7+ Years',
    summary:
      'Design secure multi-cloud landing zones, Terraform IaC modules, and zero-trust Kubernetes deployments for North American clients.',
    requirements: [
      'AWS or Azure Solutions Architect certification',
      'Production experience with Terraform, Kubernetes, and SOC2/HIPAA controls',
      'Client-facing advisory presence',
    ],
  },
  {
    id: 'job-4',
    title: 'Technical IT Recruiter — US & India Staffing',
    department: 'Staffing Services',
    location: 'Noida, Sector 63 (Onsite)',
    workModel: 'Full-Time',
    experience: '3–6 Years',
    summary:
      'Partner with enterprise hiring managers and APN Consulting US leads to source, screen, and place specialized software and ERP talent.',
    requirements: [
      'Track record closing niche cloud, data, and QA engineering roles',
      'Strong ATS pipeline discipline and candidate experience standards',
      'Fluency supporting North America or domestic India IT requisitions',
    ],
  },
];

export const WEBINAR_SESSIONS: WebinarSession[] = [
  {
    id: 'web-1',
    title: 'Modernizing Legacy Insurance & Healthcare Workflows Without Downtime',
    dateLabel: 'December 18, 2026 · 11:00 AM EST / 09:30 PM IST',
    duration: '45 mins + Live Q&A',
    format: 'Upcoming Live',
    speaker: 'Apex-Tek Enterprise Architecture & Testing CoE Leads',
    summary:
      'A practical walkthrough of strangler-fig API patterns, automated regression safety nets, and phased team onboarding for regulated enterprises.',
    topics: [
      'De-risking legacy database decoupling',
      'Automated contract testing before cutover',
      'Staffing hybrid Noida–New Jersey modernization squads',
    ],
  },
  {
    id: 'web-2',
    title: 'Scaling Specialized IT Staffing & RPO for Tier-1 Systems Integrators',
    dateLabel: 'On-Demand Replay',
    duration: '38 mins',
    format: 'On-Demand',
    speaker: 'Apex-Tek Workforce Advisory Panel',
    summary:
      'Discover how domain-aligned sourcing pods reduce time-to-offer by 40% while elevating first-year consultant retention.',
    topics: [
      'Technical screening rubrics that predict delivery success',
      'Contract-to-hire vs. dedicated pod economics',
      'Cross-border compliance across India, US, and Canada',
    ],
  },
];
