import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  Search,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  ABOUT_SECTION_COPY,
  BLOG_ARTICLES,
  BRAND_INFO,
  ENTERPRISE_PILLARS,
  JOB_OPENINGS,
  OFFICE_LOCATIONS,
  WEBINAR_SESSIONS,
} from '../data/apexContent';
import type {
  AppRoute,
  BlogArticle,
  EnterpriseTabKey,
  JobOpening,
  WebinarSession,
} from '../types/apex';
import { ResilientImage } from './ResilientImage';

interface SubPageProps {
  route: AppRoute;
  enterpriseTab: EnterpriseTabKey;
  onEnterpriseTabChange: (tab: EnterpriseTabKey) => void;
  onNavigate: (route: AppRoute, tab?: EnterpriseTabKey) => void;
  onOpenConsultation: (topic?: string, tier?: 'silver' | 'gold' | 'platinum') => void;
}

function SubPageBreadcrumb({
  section,
  title,
  onHome,
}: {
  section: string;
  title: string;
  onHome: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
      <button
        type="button"
        onClick={onHome}
        className="inline-flex items-center gap-1 hover:text-blue-800 transition-colors"
      >
        <ArrowLeft className="size-3.5" />
        Home
      </button>
      <span aria-hidden="true">/</span>
      <span>{section}</span>
      <span aria-hidden="true">/</span>
      <span className="font-medium text-slate-900">{title}</span>
    </div>
  );
}

export function SubPages({
  route,
  enterpriseTab,
  onEnterpriseTabChange,
  onNavigate,
  onOpenConsultation,
}: SubPageProps) {
  // Open Jobs filters & modal
  const [jobQuery, setJobQuery] = useState('');
  const [jobDeptFilter, setJobDeptFilter] = useState('All');
  const [applyingJob, setApplyingJob] = useState<JobOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantLink, setApplicantLink] = useState('');
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);

  // Webinars registration modal
  const [registeringWebinar, setRegisteringWebinar] = useState<WebinarSession | null>(null);
  const [webinarName, setWebinarName] = useState('');
  const [webinarEmail, setWebinarEmail] = useState('');
  const [registeredWebinars, setRegisteredWebinars] = useState<string[]>([]);

  // Blog category filter & reader
  const [blogCategory, setBlogCategory] = useState('All');
  const [readingArticle, setReadingArticle] = useState<BlogArticle | null>(null);

  // Contact page form
  const [activeOfficeId, setActiveOfficeId] = useState('noida');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('Enterprise Solutions Inquiry');
  const [contactBody, setContactBody] = useState('');
  const [contactSms, setContactSms] = useState(false);
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // 1. ABOUT SUB-PAGES
  if (
    route === '/about/why-apex-tek' ||
    route === '/about/diversity-inclusion' ||
    route === '/about/sustainability-csr'
  ) {
    const aboutMap = {
      '/about/why-apex-tek': {
        title: 'Why Apex-Tek',
        kicker: 'Established 2008 · Wholly Owned Subsidiary of APN Consulting, Inc.',
        lead: ABOUT_SECTION_COPY.lead,
        paragraphs: [
          ABOUT_SECTION_COPY.body,
          'Unlike fragmented staffing vendors or advisory-only consultancies, Apex-Tek connects strategic solution architecture directly with execution capacity. Our teams in Noida Sector 63 and Delhi coordinate seamlessly with North American leadership in Monmouth Junction, New Jersey.',
        ],
        highlights: [
          {
            title: 'Proven Cross-Border Governance',
            text: 'Dual-shore accountability aligning EST and IST workstreams with clear SLA and security benchmarks.',
          },
          {
            title: 'Domain-Specific Technical Vetting',
            text: 'Recruiters and lead architects evaluate candidates against real production scenarios before presentation.',
          },
          {
            title: 'Long-Term Client Retention',
            text: '185+ active client engagements supported across Healthcare, Insurance, Banking, and Systems Integration.',
          },
        ],
      },
      '/about/diversity-inclusion': {
        title: 'Diversity and Inclusion',
        kicker: 'People & Culture · Equal Opportunity Across Global Hubs',
        lead: 'Equitable hiring, inclusive engineering leadership, and bias-free competency evaluation form the foundation of how Apex-Tek builds teams.',
        paragraphs: [
          'Across our Noida, Delhi, and New Jersey offices, we enforce structured, skills-first technical rubrics that widen access for underrepresented technologists and returning career professionals.',
          'We actively partner with enterprise procurement and HR leaders to meet supplier diversity and inclusive workforce representation objectives without compromising delivery velocity.',
        ],
        highlights: [
          {
            title: 'Structured Technical Rubrics',
            text: 'Standardized, competency-based scorecards minimize subjective bias during sourcing and client interviews.',
          },
          {
            title: 'Inclusive Returnship Pathways',
            text: 'Apex-Tek Academy provides refresher engineering and QA automation tracks for professionals returning from career breaks.',
          },
          {
            title: 'Accessible Workplace Standards',
            text: 'Hybrid flexibility, WCAG-conscious internal tooling, and equitable leadership mentorship.',
          },
        ],
      },
      '/about/sustainability-csr': {
        title: 'Sustainability & CSR',
        kicker: 'Responsible Operations · Community & Digital Literacy',
        lead: 'Apex-Tek invests in sustainable cloud engineering practices and community technical education across India.',
        paragraphs: [
          'From optimizing client cloud compute footprints through FinOps architecture to eliminating paper-heavy HR workflows via digital onboarding, we embed operational efficiency into every engagement.',
          'Through our CSR initiatives in Delhi NCR and Uttar Pradesh, Apex-Tek volunteers mentor early-career engineering students in cloud fundamentals, automated software testing, and workplace readiness.',
        ],
        highlights: [
          {
            title: 'Green Cloud & FinOps Architecture',
            text: 'Right-sizing compute clusters and eliminating idle cloud workloads reduces client energy consumption and spend.',
          },
          {
            title: 'STEM & QA Mentorship',
            text: 'Hands-on technical workshops conducted with regional universities across Delhi NCR.',
          },
          {
            title: 'Paperless Talent Operations',
            text: '100% digital candidate onboarding, verification, and compliance documentation across India and US teams.',
          },
        ],
      },
    }[route];

    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SubPageBreadcrumb
            section="About"
            title={aboutMap.title}
            onHome={() => onNavigate('/')}
          />

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-blue-800">{aboutMap.kicker}</p>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-slate-950">
                {aboutMap.title}
              </h1>
              <p className="text-lg leading-relaxed text-slate-700">{aboutMap.lead}</p>
              {aboutMap.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-slate-600">
                  {p}
                </p>
              ))}
              <div className="pt-4 flex flex-wrap gap-3">
                <Button
                  type="button"
                  onClick={() => onOpenConsultation(aboutMap.title)}
                  className="h-11 bg-blue-800 px-6 text-white hover:bg-blue-900"
                >
                  Free Consultation
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onNavigate('/services/enterprise-solutions')}
                  className="h-11 border-slate-300"
                >
                  Explore Services
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-80 w-full overflow-hidden rounded-xl border border-slate-200 lg:h-full">
                <ResilientImage
                  src={ABOUT_SECTION_COPY.image}
                  alt={aboutMap.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {aboutMap.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6"
              >
                <h2 className="font-heading text-base font-bold text-slate-900">
                  {h.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{h.text}</p>
              </div>
            ))}
          </div>

          {/* Sibling About Links */}
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-8 text-sm">
            <span className="text-slate-500">Explore About:</span>
            <button
              type="button"
              onClick={() => onNavigate('/about/why-apex-tek')}
              className={`font-medium ${route === '/about/why-apex-tek' ? 'text-blue-800 underline' : 'text-slate-700 hover:text-blue-800'}`}
            >
              Why Apex-Tek
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about/diversity-inclusion')}
              className={`font-medium ${route === '/about/diversity-inclusion' ? 'text-blue-800 underline' : 'text-slate-700 hover:text-blue-800'}`}
            >
              Diversity and Inclusion
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about/sustainability-csr')}
              className={`font-medium ${route === '/about/sustainability-csr' ? 'text-blue-800 underline' : 'text-slate-700 hover:text-blue-800'}`}
            >
              Sustainability &amp; CSR
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. SERVICES: ENTERPRISE SOLUTIONS (WITH ALL 7 SUB-PILLARS)
  if (route === '/services/enterprise-solutions') {
    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SubPageBreadcrumb
            section="Services"
            title="Enterprise Solutions"
            onHome={() => onNavigate('/')}
          />

          <div className="mt-8 flex flex-col justify-between gap-6 border-b border-slate-200 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-blue-800">
                Enterprise Solutions Practice · India &amp; North America
              </p>
              <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-950">
                Full-Lifecycle Architecture, Implementation, and Managed Support
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Explore each capability pillar across our Enterprise Solutions division—from certified delivery teams and Apex-Tek Academy upskilling to 24/7 managed application support.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => onOpenConsultation('Enterprise Solutions Discovery')}
              className="h-11 shrink-0 bg-blue-800 px-6 text-white hover:bg-blue-900"
            >
              Schedule Architecture Call
            </Button>
          </div>

          <div className="mt-10">
            <Tabs
              value={enterpriseTab}
              onValueChange={(val) => onEnterpriseTabChange(val as EnterpriseTabKey)}
              className="w-full"
            >
              <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1.5 rounded-xl bg-slate-100 p-1.5">
                {ENTERPRISE_PILLARS.map((pillar) => (
                  <TabsTrigger
                    key={pillar.key}
                    value={pillar.key}
                    className="rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap data-active:bg-white data-active:text-blue-800 data-active:shadow-sm"
                  >
                    {pillar.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {ENTERPRISE_PILLARS.map((pillar) => (
                <TabsContent key={pillar.key} value={pillar.key} className="mt-8">
                  <div className="grid grid-cols-1 gap-8 rounded-xl border border-slate-200 bg-slate-50 p-8 lg:grid-cols-12">
                    <div className="lg:col-span-7 space-y-4">
                      <p className="text-xs font-semibold text-blue-800">{pillar.label}</p>
                      <h2 className="font-heading text-2xl font-bold text-slate-950">
                        {pillar.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {pillar.summary}
                      </p>
                      <ul className="space-y-3 pt-2">
                        {pillar.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <Check className="mt-0.5 size-4 shrink-0 text-blue-800" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
                      <div>
                        <p className="text-xs font-semibold text-slate-500">
                          Practice Benchmark
                        </p>
                        <p className="mt-2 font-mono text-lg font-semibold text-blue-800">
                          {pillar.outcomeMetric}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-600">
                          Available as standalone advisory, dedicated multi-quarter pod, or Platinum Enterprise Transformation tier.
                        </p>
                      </div>
                      <div className="mt-6 space-y-2.5">
                        <Button
                          type="button"
                          onClick={() =>
                            onOpenConsultation(`Enterprise Solutions · ${pillar.label}`)
                          }
                          className="w-full h-10 bg-blue-800 text-white hover:bg-blue-900"
                        >
                          Request {pillar.label} Scope
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => onNavigate('/services/testing-coe')}
                          className="w-full h-10 border-slate-300"
                        >
                          Pair with Testing CoE
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </div>
    );
  }

  // 3. SERVICES: STAFFING SERVICES, TESTING COE, COUNTRY ENABLEMENT
  if (
    route === '/services/staffing-services' ||
    route === '/services/testing-coe' ||
    route === '/services/country-enablement'
  ) {
    const practice = {
      '/services/staffing-services': {
        title: 'Staffing Services',
        kicker: 'Talent That Delivers · India, US & Canada',
        headline: 'Contract, Contract-to-Hire, Permanent Placement, and RPO',
        description:
          'Backed by APN Consulting, Inc. and our Noida Sector 63 recruitment hub, Apex-Tek delivers domain-vetted engineers, cloud architects, ERP specialists, and QA leads at enterprise scale.',
        cards: [
          {
            title: 'Contract & Project Staffing',
            detail:
              'Rapidly close sprint skill gaps with pre-vetted specialists onboarded on flexible monthly or milestone terms.',
          },
          {
            title: 'Contract-to-Hire',
            detail:
              'Evaluate technical velocity and team fit in live production sprints prior to converting into permanent headcount.',
          },
          {
            title: 'Recruitment Process Outsourcing (RPO)',
            detail:
              'Embed dedicated technical recruiter pods aligned exclusively to your hiring managers, ATS workflows, and brand.',
          },
          {
            title: 'Direct Permanent Search',
            detail:
              'Targeted executive and principal engineering search across Systems Integrators, Healthcare, and Insurance.',
          },
        ],
        tier: 'silver' as const,
      },
      '/services/testing-coe': {
        title: 'Testing CoE',
        kicker: 'Smart Testing Assured · Quality Engineering',
        headline: 'Independent Testing Center of Excellence (CoE)',
        description:
          'Eliminate manual regression bottlenecks with standardized automation harnesses, shift-left API contract validation, performance engineering, and release sign-off governance.',
        cards: [
          {
            title: 'CI/CD Test Automation',
            detail:
              'Modular Playwright, Cypress, and Selenium suites integrated directly into GitHub Actions, GitLab, or Jenkins.',
          },
          {
            title: 'Performance & Load Engineering',
            detail:
              'Simulate peak transactional workloads for claims, banking, and clinical portals before production cutover.',
          },
          {
            title: 'API & Integration Validation',
            detail:
              'Automated schema, contract, and microservice reliability checks preventing downstream regressions.',
          },
          {
            title: 'Security & Accessibility Audits',
            detail:
              'Continuous OWASP vulnerability scanning and WCAG 2.1 AA compliance verification.',
          },
        ],
        tier: 'gold' as const,
      },
      '/services/country-enablement': {
        title: 'Country Enablement',
        kicker: 'Workflows Simplified · Global Expansion',
        headline: 'Turnkey India & Cross-Border Delivery Center Enablement',
        description:
          'Launch and scale compliant engineering, QA, and corporate support teams in India without navigating statutory registration, payroll setup, or local facility overhead alone.',
        cards: [
          {
            title: 'Entity & Compliance Readiness',
            detail:
              'Structured guidance across statutory registrations, vendor onboarding, and cross-border governance.',
          },
          {
            title: 'Turnkey Talent Acquisition',
            detail:
              'Build foundational engineering and leadership cohorts in Delhi NCR and pan-India tech hubs.',
          },
          {
            title: 'Payroll, HR & Benefits Administration',
            detail:
              'Compliant employment contracts, statutory filings, and retention-focused consultant support.',
          },
          {
            title: 'Workspace & IT Provisioning',
            detail:
              'Managed workstation logistics, secure VPN access, and seamless integration with US headquarters.',
          },
        ],
        tier: 'platinum' as const,
      },
    }[route];

    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SubPageBreadcrumb
            section="Services"
            title={practice.title}
            onHome={() => onNavigate('/')}
          />

          <div className="mt-8 grid grid-cols-1 items-center gap-10 border-b border-slate-200 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-blue-800">{practice.kicker}</p>
              <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-950">
                {practice.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                {practice.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Button
                type="button"
                onClick={() => onOpenConsultation(practice.title, practice.tier)}
                className="h-11 bg-blue-800 px-6 text-white hover:bg-blue-900"
              >
                Request Proposal
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {practice.cards.map((card, i) => (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-7"
              >
                <span className="font-mono text-sm font-semibold text-blue-800">
                  0{i + 1}.
                </span>
                <h2 className="mt-2 font-heading text-xl font-bold text-slate-900">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 4. RESOURCES: OPEN JOBS
  if (route === '/resources/open-jobs') {
    const filteredJobs = JOB_OPENINGS.filter((job) => {
      const matchesDept =
        jobDeptFilter === 'All' || job.department === jobDeptFilter;
      const q = jobQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });

    const handleApplySubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!applicantName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
        toast.error('Please provide your full name and a valid email address.');
        return;
      }
      if (applyingJob) {
        setAppliedJobIds((prev) => [...prev, applyingJob.id]);
        toast.success('Application submitted', {
          description: `Applied for ${applyingJob.title}. Our talent desk will review your profile.`,
        });
      }
      setApplyingJob(null);
      setApplicantName('');
      setApplicantEmail('');
      setApplicantLink('');
    };

    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SubPageBreadcrumb
            section="Resources"
            title="Open Jobs"
            onHome={() => onNavigate('/')}
          />

          <div className="mt-8 flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-blue-800">
                Careers at Apex-Tek · India &amp; North America
              </p>
              <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-950">
                Open Technical &amp; Consulting Roles
              </h1>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={jobQuery}
                  onChange={(e) => setJobQuery(e.target.value)}
                  placeholder="Search role or city..."
                  aria-label="Search open jobs"
                  className="h-10 w-64 pl-9 border-slate-300"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {['All', 'Enterprise Solutions', 'Testing CoE', 'Staffing Services'].map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setJobDeptFilter(dept)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  jobDeptFilter === dept
                    ? 'bg-blue-800 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
                <p className="text-sm font-medium text-slate-800">
                  No open roles match your current filter.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setJobQuery('');
                    setJobDeptFilter('All');
                  }}
                  className="mt-4"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              filteredJobs.map((job) => {
                const isApplied = appliedJobIds.includes(job.id);
                return (
                  <div
                    key={job.id}
                    className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 md:flex-row md:items-center"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-blue-800">{job.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.workModel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.experience}</span>
                      </div>
                      <h2 className="font-heading text-xl font-bold text-slate-900">
                        {job.title}
                      </h2>
                      <p className="text-sm text-slate-600">{job.summary}</p>
                    </div>

                    <div className="shrink-0">
                      <Button
                        type="button"
                        disabled={isApplied}
                        onClick={() => setApplyingJob(job)}
                        className={`h-10 px-5 ${
                          isApplied
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-blue-800 text-white hover:bg-blue-900'
                        }`}
                      >
                        {isApplied ? 'Application Submitted' : 'Apply Now'}
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <Dialog open={Boolean(applyingJob)} onOpenChange={(o) => !o && setApplyingJob(null)}>
          <DialogContent className="sm:max-w-md bg-white border border-slate-200 p-6">
            {applyingJob && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-lg font-bold text-slate-950">
                    Apply: {applyingJob.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-slate-600">
                    {applyingJob.location} · {applyingJob.experience}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleApplySubmit} className="mt-3 space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="job-name" className="block text-xs font-medium text-slate-700">
                      Full Name *
                    </label>
                    <Input
                      id="job-name"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="job-email" className="block text-xs font-medium text-slate-700">
                      Email Address *
                    </label>
                    <Input
                      id="job-email"
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="job-link" className="block text-xs font-medium text-slate-700">
                      LinkedIn or Portfolio URL
                    </label>
                    <Input
                      id="job-link"
                      value={applicantLink}
                      onChange={(e) => setApplicantLink(e.target.value)}
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <Button type="button" variant="outline" onClick={() => setApplyingJob(null)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-blue-800 text-white hover:bg-blue-900">
                      Submit Application
                    </Button>
                  </div>
                </form>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // 5. RESOURCES: WEBINARS
  if (route === '/resources/webinars') {
    const handleWebinarSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!webinarName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(webinarEmail.trim())) {
        toast.error('Enter your name and corporate email to reserve your seat.');
        return;
      }
      if (registeringWebinar) {
        setRegisteredWebinars((prev) => [...prev, registeringWebinar.id]);
        toast.success('Seat confirmed', {
          description: `Access details for "${registeringWebinar.title}" sent to ${webinarEmail}.`,
        });
      }
      setRegisteringWebinar(null);
      setWebinarName('');
      setWebinarEmail('');
    };

    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SubPageBreadcrumb
            section="Resources"
            title="Webinars"
            onHome={() => onNavigate('/')}
          />
          <div className="mt-8 border-b border-slate-200 pb-8">
            <p className="text-xs font-semibold text-blue-800">Executive Briefings</p>
            <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-950">
              Apex-Tek Webinars &amp; Technical Workshops
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WEBINAR_SESSIONS.map((session) => {
              const isReg = registeredWebinars.includes(session.id);
              return (
                <div
                  key={session.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                      <span className="font-semibold text-blue-800">{session.format}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3.5" />
                        {session.dateLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {session.duration}
                      </span>
                    </div>
                    <h2 className="mt-4 font-heading text-2xl font-bold text-slate-950">
                      {session.title}
                    </h2>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      Presented by {session.speaker}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {session.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                      {session.topics.map((t) => (
                        <li key={t} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-blue-800" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Button
                      type="button"
                      disabled={isReg}
                      onClick={() => setRegisteringWebinar(session)}
                      className={`h-10 px-6 ${
                        isReg
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-blue-800 text-white hover:bg-blue-900'
                      }`}
                    >
                      {isReg
                        ? 'Registration Confirmed'
                        : session.format === 'Upcoming Live'
                          ? 'Reserve Seat'
                          : 'Watch Replay'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Dialog
          open={Boolean(registeringWebinar)}
          onOpenChange={(o) => !o && setRegisteringWebinar(null)}
        >
          <DialogContent className="sm:max-w-md bg-white border border-slate-200 p-6">
            {registeringWebinar && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-lg font-bold text-slate-950">
                    {registeringWebinar.format === 'Upcoming Live'
                      ? 'Reserve Webinar Seat'
                      : 'Access On-Demand Replay'}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-slate-600">
                    {registeringWebinar.title}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleWebinarSubmit} className="mt-3 space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="web-name" className="block text-xs font-medium text-slate-700">
                      Full Name *
                    </label>
                    <Input
                      id="web-name"
                      value={webinarName}
                      onChange={(e) => setWebinarName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="web-email" className="block text-xs font-medium text-slate-700">
                      Work Email *
                    </label>
                    <Input
                      id="web-email"
                      type="email"
                      value={webinarEmail}
                      onChange={(e) => setWebinarEmail(e.target.value)}
                      placeholder="name@company.com"
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setRegisteringWebinar(null)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-blue-800 text-white hover:bg-blue-900">
                      Confirm Access
                    </Button>
                  </div>
                </form>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // 6. RESOURCES: BLOG
  if (route === '/resources/blog') {
    const filteredPosts =
      blogCategory === 'All'
        ? BLOG_ARTICLES
        : BLOG_ARTICLES.filter((a) => a.category === blogCategory);

    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SubPageBreadcrumb
            section="Resources"
            title="Blog"
            onHome={() => onNavigate('/')}
          />

          <div className="mt-8 flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-blue-800">Insights &amp; Articles</p>
              <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-950">
                Apex-Tek Engineering &amp; Talent Journal
              </h1>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Testing CoE', 'Staffing & RPO', 'Country Enablement'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBlogCategory(cat)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    blogCategory === cat
                      ? 'bg-blue-800 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {filteredPosts.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div>
                  <div className="h-48 w-full overflow-hidden border-b border-slate-200">
                    <ResilientImage
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-slate-500">
                      {article.category} · {article.publishedAt} · {article.readTime}
                    </p>
                    <h2 className="mt-3 font-heading text-xl font-bold text-slate-900">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setReadingArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950"
                  >
                    Read Full Article
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <Dialog open={Boolean(readingArticle)} onOpenChange={(o) => !o && setReadingArticle(null)}>
          <DialogContent className="sm:max-w-2xl bg-white border border-slate-200 p-6 max-h-[85vh] overflow-y-auto">
            {readingArticle && (
              <>
                <DialogHeader>
                  <p className="text-xs text-slate-500">
                    {readingArticle.category} · {readingArticle.publishedAt} · {readingArticle.readTime}
                  </p>
                  <DialogTitle className="text-2xl font-bold text-slate-950">
                    {readingArticle.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs font-medium text-blue-800">
                    By {readingArticle.author}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-3 space-y-4">
                  <div className="h-56 w-full overflow-hidden rounded-lg border border-slate-200">
                    <ResilientImage
                      src={readingArticle.image}
                      alt={readingArticle.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {readingArticle.content.map((p, i) => (
                    <p key={i} className="text-sm leading-relaxed text-slate-700">
                      {p}
                    </p>
                  ))}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // 7. CONTACT PAGE
  if (route === '/contact') {
    const handleContactPageSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!contactName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
        setContactError('Please enter your full name and a valid work email address.');
        return;
      }
      if (contactSms && contactPhone.trim().length < 7) {
        setContactError('Provide a phone number to enable SMS updates.');
        return;
      }
      if (!contactBody.trim()) {
        setContactError('Please describe how Apex-Tek can assist your team.');
        return;
      }
      setContactError('');
      setContactSent(true);
      toast.success('Message sent to Apex-Tek', {
        description: 'Our regional office lead will reply within 1 business day.',
      });
    };

    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SubPageBreadcrumb
            section="Contact"
            title="Global Offices & Inquiries"
            onHome={() => onNavigate('/')}
          />

          <div className="mt-8 border-b border-slate-200 pb-8">
            <p className="text-xs font-semibold text-blue-800">Contact Apex-Tek</p>
            <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-950">
              India &amp; North America Consulting Desks
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              {OFFICE_LOCATIONS.map((office) => (
                <button
                  key={office.id}
                  type="button"
                  onClick={() => setActiveOfficeId(office.id)}
                  className={`w-full rounded-xl border p-6 text-left transition-colors ${
                    activeOfficeId === office.id
                      ? 'border-blue-800 bg-blue-50/40'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-semibold text-blue-800">{office.regionLabel}</p>
                  <p className="mt-1 font-heading text-base font-bold text-slate-900">
                    {office.entityName}
                  </p>
                  <div className="mt-3 flex items-start gap-2 text-xs text-slate-600">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-slate-400" />
                    <span>{office.addressLines.join(', ')}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-700">
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Phone className="size-3 text-blue-800" />
                      {office.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="size-3 text-blue-800" />
                      {office.email}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{office.hours}</p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
                {contactSent ? (
                  <div className="py-10 text-center space-y-3">
                    <h2 className="font-heading text-2xl font-bold text-slate-950">
                      Inquiry Received
                    </h2>
                    <p className="text-sm text-slate-600">
                      Thank you, {contactName}. Our{' '}
                      {OFFICE_LOCATIONS.find((o) => o.id === activeOfficeId)?.regionLabel} team will contact {contactEmail} shortly.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setContactSent(false);
                        setContactBody('');
                      }}
                      className="mt-3 bg-white"
                    >
                      Submit Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleContactPageSubmit} className="space-y-4">
                    <h2 className="font-heading text-xl font-bold text-slate-950">
                      Send a Direct Message
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="c-name" className="block text-xs font-medium text-slate-700">
                          Full Name *
                        </label>
                        <Input
                          id="c-name"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Full name"
                          className="bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="c-email" className="block text-xs font-medium text-slate-700">
                          Work Email *
                        </label>
                        <Input
                          id="c-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="bg-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="c-phone" className="block text-xs font-medium text-slate-700">
                          Phone Number
                        </label>
                        <Input
                          id="c-phone"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+91-120-4166374"
                          className="bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="c-subject" className="block text-xs font-medium text-slate-700">
                          Topic
                        </label>
                        <select
                          id="c-subject"
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
                        >
                          <option value="Enterprise Solutions Inquiry">Enterprise Solutions</option>
                          <option value="IT Staffing & RPO">Staffing Services</option>
                          <option value="Testing CoE Assessment">Testing CoE</option>
                          <option value="Country Enablement">Country Enablement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="c-body" className="block text-xs font-medium text-slate-700">
                        Project or Staffing Details *
                      </label>
                      <Textarea
                        id="c-body"
                        rows={4}
                        value={contactBody}
                        onChange={(e) => setContactBody(e.target.value)}
                        placeholder="Share timelines, technology stack, or regional office preference..."
                        className="bg-white"
                      />
                    </div>
                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                      <Checkbox
                        checked={contactSms}
                        onCheckedChange={(checked) => setContactSms(Boolean(checked))}
                        className="mt-0.5"
                      />
                      <span>
                        Opt in to receive SMS scheduling updates from {BRAND_INFO.legalName} ({BRAND_INFO.domain}). Reply STOP anytime.
                      </span>
                    </label>
                    {contactError && (
                      <p role="alert" className="text-xs font-medium text-red-600">
                        {contactError}
                      </p>
                    )}
                    <Button
                      type="submit"
                      className="h-11 bg-blue-800 px-6 text-white hover:bg-blue-900"
                    >
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 8. PRIVACY POLICY
  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <SubPageBreadcrumb
          section="Legal"
          title="Privacy Policy"
          onHome={() => onNavigate('/')}
        />
        <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-slate-950">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          {BRAND_INFO.legalName} · {BRAND_INFO.domain}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              1. Information We Collect
            </h2>
            <p>
              When you submit consultation requests, job applications, webinar registrations, or newsletter signups through {BRAND_INFO.domain}, Apex-Tek Placement Consultants Pvt. Ltd. collects contact details you voluntarily provide, including your name, corporate email address, phone number, company affiliation, and inquiry scope.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              2. How We Use Information &amp; SMS Opt-In
            </h2>
            <p>
              Submitted contact details are used solely to respond to enterprise service inquiries, coordinate candidate interviews, and deliver requested resources. SMS notifications are sent only when you explicitly select the SMS consent checkbox; mobile opt-in data is never sold or shared with third-party marketers, and you may reply STOP at any time.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              3. Cross-Border Governance &amp; Contact
            </h2>
            <p>
              As a wholly owned subsidiary of {BRAND_INFO.parentCompany}, data is handled under strict confidentiality across our Noida Sector 63, Delhi Pitampura, and Monmouth Junction, NJ teams. For privacy inquiries or data removal requests, email{' '}
              <a href={`mailto:${BRAND_INFO.primaryEmail}`} className="text-blue-800 underline">
                {BRAND_INFO.primaryEmail}
              </a>{' '}
              or{' '}
              <a href={`mailto:${BRAND_INFO.corporateEmail}`} className="text-blue-800 underline">
                {BRAND_INFO.corporateEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
