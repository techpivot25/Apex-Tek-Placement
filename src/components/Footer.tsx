import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BRAND_INFO, OFFICE_LOCATIONS } from '../data/apexContent';
import type { AppRoute } from '../types/apex';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenConsultation: (topic?: string) => void;
}

export function Footer({ onNavigate, onOpenConsultation }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setEmailError('Enter a valid work email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    toast.success('Subscribed to Apex-Tek Insights', {
      description: `Monthly engineering & talent briefings will be sent to ${newsletterEmail}.`,
    });
    setNewsletterEmail('');
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="text-left font-heading text-xl font-bold tracking-tight text-white hover:text-blue-300 transition-colors"
              >
                {BRAND_INFO.name}
              </button>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {BRAND_INFO.legalName} — Delivering enterprise IT transformation, Testing CoE, and specialized staffing across India and North America since {BRAND_INFO.foundedYear}.
              </p>
            </div>

            <div className="pt-2">
              <h3 className="text-sm font-semibold text-white">
                Executive Newsletter
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Receive quarterly delivery playbooks, QA automation briefs, and hiring insights from {BRAND_INFO.domain}.
              </p>
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="you@company.com"
                  aria-label="Newsletter email address"
                  className="h-10 border-slate-700 bg-slate-900 text-white placeholder:text-slate-500"
                />
                <Button
                  type="submit"
                  className="h-10 shrink-0 bg-blue-700 px-4 text-white hover:bg-blue-600"
                >
                  Subscribe
                  <ArrowRight className="ml-1.5 size-4" />
                </Button>
              </form>
              {emailError && (
                <p className="mt-1.5 text-xs text-red-400">{emailError}</p>
              )}
              {subscribed && (
                <p className="mt-1.5 text-xs text-blue-300">
                  Subscription confirmed. Thank you for connecting with Apex-Tek.
                </p>
              )}
            </div>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8 lg:grid-cols-1 lg:gap-6">
            <div>
              <h3 className="text-sm font-semibold text-white">Important Links</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Why Apex-Tek', route: '/about/why-apex-tek' as AppRoute },
                  { label: 'Enterprise Solutions', route: '/services/enterprise-solutions' as AppRoute },
                  { label: 'Staffing Services', route: '/services/staffing-services' as AppRoute },
                  { label: 'Testing CoE', route: '/services/testing-coe' as AppRoute },
                  { label: 'Country Enablement', route: '/services/country-enablement' as AppRoute },
                  { label: 'Open Jobs', route: '/resources/open-jobs' as AppRoute },
                  { label: 'Webinars & Blog', route: '/resources/blog' as AppRoute },
                ].map((item) => (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="text-slate-400 hover:text-white transition-colors text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation('General Footer Inquiry')}
                    className="text-blue-400 hover:text-blue-300 transition-colors text-left font-medium"
                  >
                    Free Consultation
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Verified Office Locations */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold text-white">Global Offices</h3>
            <div className="mt-4 space-y-5">
              {OFFICE_LOCATIONS.map((office) => (
                <div
                  key={office.id}
                  className="border-b border-slate-800 pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-xs font-semibold text-blue-300">
                    {office.regionLabel}
                  </p>
                  <div className="mt-1.5 flex items-start gap-2 text-xs text-slate-400">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                    <span>{office.addressLines.join(', ')}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-400">
                    <a
                      href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-mono tabular-nums"
                    >
                      <Phone className="size-3 text-slate-500" aria-hidden="true" />
                      {office.phone}
                    </a>
                    <a
                      href={`mailto:${office.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Mail className="size-3 text-slate-500" aria-hidden="true" />
                      {office.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.legalName} ({BRAND_INFO.domain}). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="hover:text-white transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
