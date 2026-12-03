import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cloud,
  Cpu,
  Mail,
  Phone,
  Server,
  ShieldCheck,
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
import { Textarea } from '@/components/ui/textarea';
import {
  ABOUT_SECTION_COPY,
  BLOG_ARTICLES,
  BRAND_INFO,
  ENGAGEMENT_TIERS,
  FEATURE_HIGHLIGHTS,
  HERO_SLIDES,
  METRICS_STATS,
  OFFICE_LOCATIONS,
  PROJECTS_SHOWCASE,
  SERVICES_OVERVIEW,
  SPOTLIGHT_CARDS,
  TESTIMONIALS,
  WORKING_PROCESS,
} from '../data/apexContent';
import type {
  AppRoute,
  BlogArticle,
  EnterpriseTabKey,
  ProjectCase,
} from '../types/apex';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (route: AppRoute, enterpriseTab?: EnterpriseTabKey) => void;
  onOpenConsultation: (topic?: string, tier?: 'silver' | 'gold' | 'platinum') => void;
}

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }
    let startTime: number | null = null;
    const duration = 900;
    let rafId = 0;
    setValue(0);

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="font-mono text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-5xl">
      {value}
      {suffix}
    </span>
  );
}

const CAPABILITY_ICONS = {
  Server,
  Cloud,
  ShieldCheck,
  Cpu,
} as const;

export function HomeView({ onNavigate, onOpenConsultation }: HomeViewProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  // Metrics observer
  const metricsRef = useRef<HTMLDivElement>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  // Let's Connect form state
  const [connectName, setConnectName] = useState('');
  const [connectEmail, setConnectEmail] = useState('');
  const [connectPhone, setConnectPhone] = useState('');
  const [connectOffice, setConnectOffice] = useState('noida');
  const [connectMessage, setConnectMessage] = useState('');
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [connectError, setConnectError] = useState('');
  const [connectReceipt, setConnectReceipt] = useState<string | null>(null);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const currentSlide = HERO_SLIDES[heroIndex] || HERO_SLIDES[0];

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS_SHOWCASE
      : PROJECTS_SHOWCASE.filter((item) => item.category === projectFilter);

  const currentTestimonial = TESTIMONIALS[testimonialIndex] || TESTIMONIALS[0];

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectName.trim()) {
      setConnectError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(connectEmail.trim())) {
      setConnectError('Please provide a valid work email address.');
      return;
    }
    if (smsOptIn && connectPhone.trim().length < 7) {
      setConnectError('Enter a phone number to enable SMS consultation updates.');
      return;
    }
    if (!connectMessage.trim()) {
      setConnectError('Please include a brief summary of your requirements.');
      return;
    }
    setConnectError('');
    const refCode = `CNX-${Math.floor(10000 + Math.random() * 90000)}`;
    setConnectReceipt(refCode);
    toast.success('Inquiry delivered to Apex-Tek', {
      description: `Reference ${refCode} routed to our ${
        OFFICE_LOCATIONS.find((o) => o.id === connectOffice)?.regionLabel ?? 'consulting'
      } desk.`,
    });
    setConnectName('');
    setConnectEmail('');
    setConnectPhone('');
    setConnectMessage('');
  };

  return (
    <div>
      {/* 1. HERO SPLIT + CAPABILITY HIGHLIGHTS STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Hero Copy Column */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-blue-800">
                  {currentSlide.kicker}
                </p>
                <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl">
                  {currentSlide.headline}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                  {currentSlide.subheadline}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    type="button"
                    onClick={() => onOpenConsultation(currentSlide.headline)}
                    className="h-11 rounded-lg bg-blue-800 px-6 text-sm font-medium text-white hover:bg-blue-900"
                  >
                    {currentSlide.ctaLabel}
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onNavigate(currentSlide.secondaryRoute)}
                    className="h-11 rounded-lg border-slate-300 px-5 text-sm font-medium text-slate-800 hover:bg-slate-50"
                  >
                    {currentSlide.secondaryLabel}
                  </Button>
                </div>
              </div>

              {/* Slide Controls & Direct Regional Contacts */}
              <div className="mt-10 space-y-5 border-t border-slate-200 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === heroIndex}
                        aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                        onClick={() => setHeroIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === heroIndex
                            ? 'w-8 bg-blue-800'
                            : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      aria-label="Previous hero slide"
                      onClick={() =>
                        setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                      }
                      className="border-slate-200"
                    >
                      <ArrowLeft className="size-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      aria-label="Next hero slide"
                      onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                      className="border-slate-200"
                    >
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                  <a
                    href={`tel:${BRAND_INFO.indiaPhone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-slate-900"
                  >
                    <Phone className="size-3.5 text-blue-800" aria-hidden="true" />
                    India: {BRAND_INFO.indiaPhone}
                  </a>
                  <a
                    href={`tel:${BRAND_INFO.usPhone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-slate-900"
                  >
                    <Phone className="size-3.5 text-blue-800" aria-hidden="true" />
                    US: {BRAND_INFO.usPhone}
                  </a>
                  <a
                    href={`mailto:${BRAND_INFO.primaryEmail}`}
                    className="inline-flex items-center gap-1.5 hover:text-slate-900"
                  >
                    <Mail className="size-3.5 text-blue-800" aria-hidden="true" />
                    {BRAND_INFO.primaryEmail}
                  </a>
                </div>
              </div>
            </div>

            {/* Hero Visual Column (lg:h-full object-cover matching text column height) */}
            <div className="lg:col-span-6">
              <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-96 lg:h-full lg:min-h-[420px]">
                <ResilientImage
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  fallbackTitle={currentSlide.headline}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-medium text-blue-200">
                      Noida Sector 63 · Delhi · New Jersey
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">
                      {BRAND_INFO.domain}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Feature Highlights Strip */}
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_HIGHLIGHTS.map((item) => {
              const Icon = CAPABILITY_ICONS[item.iconName];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.targetRoute)}
                  className="group flex flex-col justify-between bg-white p-6 text-left transition-colors hover:bg-slate-50"
                >
                  <div>
                    <div className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-800 transition-colors group-hover:bg-blue-800 group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-4 font-heading text-base font-semibold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-800">
                    Explore capability
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ABOUT US ("SETTING INDUSTRY STANDARDS") */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-white lg:h-full lg:min-h-[380px]">
                <ResilientImage
                  src={ABOUT_SECTION_COPY.image}
                  alt={ABOUT_SECTION_COPY.imageAlt}
                  fallbackTitle="Apex-Tek Corporate Standards"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-blue-800">
                {ABOUT_SECTION_COPY.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {ABOUT_SECTION_COPY.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {ABOUT_SECTION_COPY.lead}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {ABOUT_SECTION_COPY.body}
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                {ABOUT_SECTION_COPY.pillars.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-blue-800" aria-hidden="true" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  onClick={() => onNavigate('/about/why-apex-tek')}
                  className="h-10 rounded-lg bg-slate-900 px-5 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Learn More
                  <ArrowRight className="ml-2 size-4" />
                </Button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/diversity-inclusion')}
                  className="text-sm font-medium text-slate-700 hover:text-blue-800 transition-colors"
                >
                  Diversity &amp; Inclusion · Sustainability &amp; CSR
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES WE OFFER + BUILD SMART / SCALE FASTER */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-blue-800">
                Services We Offer
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Integrated Engineering, QA Assurance, and Talent Solutions
              </h2>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => onNavigate('/services/enterprise-solutions')}
              className="h-10 shrink-0 border-slate-300 px-5 text-sm font-medium"
            >
              View All Practices
            </Button>
          </div>

          {/* 4 Core Service Lines */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES_OVERVIEW.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-heading text-xl font-bold text-slate-900">
                      <span className="mr-2 font-mono text-sm font-semibold text-blue-800">
                        {service.index}.
                      </span>
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="size-3.5 text-blue-800 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(service.route, service.tab)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950"
                  >
                    Learn More
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Build Smart / Scale Faster Spotlight Row */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {SPOTLIGHT_CARDS.map((card, index) => (
              <div
                key={card.id}
                className={`rounded-xl border border-slate-200 p-8 ${
                  index === 0
                    ? 'bg-slate-50 lg:col-span-7'
                    : 'bg-blue-50/60 border-blue-200 lg:col-span-5'
                }`}
              >
                <p className="text-xs font-semibold text-blue-800">{card.kicker}</p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-slate-950">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {card.description}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(card.route)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-blue-800"
                  >
                    {card.ctaLabel}
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 24/7 CALLOUT & METRICS */}
      <section ref={metricsRef} className="bg-slate-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-10 border-b border-slate-800 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-blue-300">
                CALL US 24/7 · Global Delivery Desk
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Need Urgent Engineering Support or Staffing Acceleration?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                Reach our Noida Sector 63 delivery desk ({BRAND_INFO.indiaPhone}) or Monmouth Junction, New Jersey headquarters ({BRAND_INFO.usPhone}) anytime for SLA-critical engagements.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Button
                type="button"
                onClick={() => onOpenConsultation("24/7 Let's Talk Request")}
                className="h-11 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Let&apos;s Talk
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {METRICS_STATS.map((metric) => (
              <div key={metric.id} className="space-y-2">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  active={metricsVisible}
                />
                <p className="font-heading text-base font-semibold text-white">
                  {metric.label}
                </p>
                <p className="text-xs leading-relaxed text-slate-400">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WORKING PROCESS (1-4) */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-blue-800">Working Process</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950">
                From Discovery to Predictable Delivery
              </h2>
            </div>
            <Button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="h-10 shrink-0 bg-blue-800 px-5 text-sm font-medium text-white hover:bg-blue-900"
            >
              Contact Us
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKING_PROCESS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <span className="font-mono text-2xl font-semibold text-blue-800 tabular-nums">
                    {item.step}.
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  Output: {item.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROJECTS SHOWCASE */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-blue-800">Selected Work</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950">
                Enterprise Projects &amp; Delivery Outcomes
              </h2>
            </div>

            {/* Interactive Category Filter Control */}
            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {['All', 'Interfaces', 'Engineering', 'Analytics', 'Platform'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    projectFilter === cat
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-blue-300"
              >
                <div>
                  {project.image && (
                    <div className="h-44 w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.clientSector}</span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold text-slate-900 group-hover:text-blue-800 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 text-xs font-medium text-slate-700 flex items-center justify-between gap-2">
                  <span className="truncate">{project.outcome}</span>
                  <ArrowRight className="size-3.5 shrink-0 text-blue-800" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TAILORED CONSULTING ENGAGEMENT TIERS (SILVER, GOLD, PLATINUM) */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-800">
              Consulting &amp; Delivery Models
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950">
              Structured Engagement Tiers for Every Growth Stage
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Choose an engagement framework tailored to your hiring velocity, quality assurance maturity, and modernization roadmap.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGAGEMENT_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl bg-white p-8 ${
                  tier.recommended
                    ? 'border-2 border-blue-800 shadow-sm'
                    : 'border border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium">{tier.cadence}</span>
                    {tier.recommended && (
                      <span className="font-semibold text-blue-800">Recommended</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-slate-950">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-800">
                    {tier.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-sm text-slate-700">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-blue-800" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    type="button"
                    onClick={() =>
                      onOpenConsultation(`${tier.name} Tier Engagement`, tier.id)
                    }
                    className={`h-11 w-full rounded-lg text-sm font-medium ${
                      tier.recommended
                        ? 'bg-blue-800 text-white hover:bg-blue-900'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {tier.ctaLabel}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS CAROUSEL & BLOG INSIGHTS */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          {/* Testimonials */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 lg:p-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-semibold text-blue-800">Client Testimonials</p>
                <h2 className="mt-1 font-heading text-2xl font-bold text-slate-950">
                  Verified Enterprise Delivery Impact
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIndex(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="bg-white border-slate-200"
                >
                  <ArrowLeft className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="bg-white border-slate-200"
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>

            <blockquote className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-800 sm:text-xl">
              &ldquo;{currentTestimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <div>
                <p className="font-heading text-base font-semibold text-slate-950">
                  {currentTestimonial.author}
                </p>
                <p className="text-xs text-slate-600">
                  {currentTestimonial.role} · {currentTestimonial.organization}
                </p>
              </div>
              <p className="font-mono text-xs font-medium text-blue-800">
                {currentTestimonial.outcomeTag}
              </p>
            </div>
          </div>

          {/* Blog Cards */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-blue-800">Insights &amp; Perspectives</p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950">
                  Latest from the Apex-Tek Blog
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/resources/blog')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950"
              >
                All Articles
                <ArrowRight className="size-4" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {BLOG_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div>
                    <div className="h-44 w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <ResilientImage
                        src={article.image}
                        alt={article.title}
                        fallbackTitle={article.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950"
                    >
                      Read Article
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. LET'S CONNECT & SMS OPT-IN FORM */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-blue-800">Let&apos;s Connect</p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950">
                  Start a Conversation with Apex-Tek
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Share your modernization goals, Testing CoE benchmarks, or staffing timelines. Inquiries are routed directly to our Noida Sector 63 and New Jersey leadership teams.
                </p>
              </div>

              <div className="space-y-4 border-t border-slate-200 pt-6">
                {OFFICE_LOCATIONS.map((office) => (
                  <div key={office.id} className="text-sm">
                    <p className="font-semibold text-slate-900">{office.regionLabel}</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {office.addressLines.join(', ')}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-blue-800 tabular-nums">
                      {office.phone} · {office.email}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-8">
                {connectReceipt ? (
                  <div className="py-8 text-center space-y-3">
                    <p className="font-mono text-sm font-semibold text-blue-800">
                      Confirmation #{connectReceipt}
                    </p>
                    <h3 className="font-heading text-xl font-bold text-slate-950">
                      Thank You for Reaching Out to Apex-Tek
                    </h3>
                    <p className="mx-auto max-w-md text-sm text-slate-600">
                      Your message has been logged for our consulting desk. We respond to all corporate inquiries within one business day.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setConnectReceipt(null)}
                      className="mt-4 h-10"
                    >
                      Send Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleConnectSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="connect-name" className="block text-xs font-medium text-slate-700">
                          Full Name *
                        </label>
                        <Input
                          id="connect-name"
                          value={connectName}
                          onChange={(e) => setConnectName(e.target.value)}
                          placeholder="Your full name"
                          className="h-10 border-slate-300"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="connect-email" className="block text-xs font-medium text-slate-700">
                          Work Email *
                        </label>
                        <Input
                          id="connect-email"
                          type="email"
                          value={connectEmail}
                          onChange={(e) => setConnectEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="h-10 border-slate-300"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="connect-phone" className="block text-xs font-medium text-slate-700">
                          Phone Number
                        </label>
                        <Input
                          id="connect-phone"
                          type="tel"
                          value={connectPhone}
                          onChange={(e) => setConnectPhone(e.target.value)}
                          placeholder="+91-120-4166374"
                          className="h-10 border-slate-300"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="connect-office" className="block text-xs font-medium text-slate-700">
                          Preferred Regional Desk
                        </label>
                        <select
                          id="connect-office"
                          value={connectOffice}
                          onChange={(e) => setConnectOffice(e.target.value)}
                          className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/20"
                        >
                          {OFFICE_LOCATIONS.map((office) => (
                            <option key={office.id} value={office.id}>
                              {office.regionLabel}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="connect-message" className="block text-xs font-medium text-slate-700">
                        How can we help? *
                      </label>
                      <Textarea
                        id="connect-message"
                        rows={4}
                        value={connectMessage}
                        onChange={(e) => setConnectMessage(e.target.value)}
                        placeholder="Describe your enterprise project, QA testing target, or IT staffing requirement..."
                        className="border-slate-300"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                      <Checkbox
                        checked={smsOptIn}
                        onCheckedChange={(checked) => setSmsOptIn(Boolean(checked))}
                        className="mt-0.5"
                      />
                      <span>
                        I consent to receive SMS updates and interview/consultation notifications from {BRAND_INFO.legalName} ({BRAND_INFO.domain}). Message &amp; data rates may apply. Reply STOP to opt out.
                      </span>
                    </label>

                    {connectError && (
                      <p role="alert" className="text-xs font-medium text-red-600">
                        {connectError}
                      </p>
                    )}

                    <Button
                      type="submit"
                      className="h-11 bg-blue-800 px-6 text-sm font-medium text-white hover:bg-blue-900"
                    >
                      Send Message
                      <ArrowRight className="ml-2 size-4" />
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Case Detail Dialog */}
      <Dialog open={Boolean(selectedProject)} onOpenChange={(o) => !o && setSelectedProject(null)}>
        <DialogContent className="sm:max-w-xl bg-white border border-slate-200 p-6">
          {selectedProject && (
            <>
              <DialogHeader>
                <p className="text-xs font-medium text-blue-800">
                  {selectedProject.category} · {selectedProject.clientSector}
                </p>
                <DialogTitle className="text-xl font-bold text-slate-950">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-slate-600">
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2 space-y-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">Measured Outcome</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {selectedProject.outcome}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-700">
                    Architecture &amp; Delivery Highlights
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm text-slate-600">
                    {selectedProject.architectureNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-blue-800" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onOpenConsultation(`Similar Architecture to ${title}`);
                    }}
                    className="bg-blue-800 text-white hover:bg-blue-900"
                  >
                    Request Similar Solution
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Blog Article Reader Dialog */}
      <Dialog open={Boolean(selectedArticle)} onOpenChange={(o) => !o && setSelectedArticle(null)}>
        <DialogContent className="sm:max-w-2xl bg-white border border-slate-200 p-6 max-h-[85vh] overflow-y-auto">
          {selectedArticle && (
            <>
              <DialogHeader>
                <p className="text-xs text-slate-500">
                  {selectedArticle.category} · {selectedArticle.publishedAt} · {selectedArticle.readTime}
                </p>
                <DialogTitle className="text-2xl font-bold text-slate-950">
                  {selectedArticle.title}
                </DialogTitle>
                <DialogDescription className="text-xs font-medium text-blue-800">
                  By {selectedArticle.author}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-3 space-y-4">
                <div className="h-56 w-full overflow-hidden rounded-lg border border-slate-200">
                  <ResilientImage
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {selectedArticle.content.map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed text-slate-700">
                    {para}
                  </p>
                ))}
                <div className="flex justify-end border-t border-slate-200 pt-4">
                  <Button
                    type="button"
                    onClick={() => {
                      const title = selectedArticle.title;
                      setSelectedArticle(null);
                      onOpenConsultation(`Follow-up on: ${title}`);
                    }}
                    className="bg-blue-800 text-white hover:bg-blue-900"
                  >
                    Discuss with an Advisor
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
