export type AppRoute =
  | '/'
  | '/about/why-apex-tek'
  | '/about/diversity-inclusion'
  | '/about/sustainability-csr'
  | '/services/enterprise-solutions'
  | '/services/staffing-services'
  | '/services/testing-coe'
  | '/services/country-enablement'
  | '/resources/open-jobs'
  | '/resources/webinars'
  | '/resources/blog'
  | '/contact'
  | '/privacy-policy';

export type EnterpriseTabKey =
  | 'delivery-capability'
  | 'solution-areas'
  | 'industry-focus'
  | 'certified-consultants'
  | 'apex-tek-academy'
  | 'managed-services'
  | 'implementation-approach';

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  secondaryLabel: string;
  secondaryRoute: AppRoute;
  image: string;
  imageAlt: string;
}

export interface FeatureHighlight {
  id: string;
  title: string;
  description: string;
  iconName: 'Server' | 'Cloud' | 'ShieldCheck' | 'Cpu';
  targetRoute: AppRoute;
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  route: AppRoute;
  tab?: EnterpriseTabKey;
}

export interface EnterprisePillar {
  key: EnterpriseTabKey;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
  outcomeMetric: string;
}

export interface MetricStat {
  id: string;
  label: string;
  target: number;
  suffix: string;
  context: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  category: 'Interfaces' | 'Engineering' | 'Analytics' | 'Platform';
  clientSector: string;
  outcome: string;
  summary: string;
  architectureNotes: string[];
  image?: string;
}

export interface EngagementTier {
  id: 'silver' | 'gold' | 'platinum';
  name: string;
  subtitle: string;
  cadence: string;
  rateLabel: string;
  recommended?: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcomeTag: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  content: string[];
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  workModel: string;
  experience: string;
  summary: string;
  requirements: string[];
}

export interface WebinarSession {
  id: string;
  title: string;
  dateLabel: string;
  duration: string;
  format: 'Upcoming Live' | 'On-Demand';
  speaker: string;
  summary: string;
  topics: string[];
}

export interface OfficeLocation {
  id: string;
  regionLabel: string;
  entityName: string;
  addressLines: string[];
  phone: string;
  email: string;
  hours: string;
}
