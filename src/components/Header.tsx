import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { BRAND_INFO, ENTERPRISE_PILLARS } from '../data/apexContent';
import type { AppRoute, EnterpriseTabKey } from '../types/apex';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, enterpriseTab?: EnterpriseTabKey) => void;
  onOpenConsultation: (topic?: string) => void;
}

type DropdownKey = 'about' | 'services' | 'resources' | null;

export function Header({
  currentRoute,
  onNavigate,
  onOpenConsultation,
}: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = (route: AppRoute, tab?: EnterpriseTabKey) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, tab);
  };

  const isAboutActive = currentRoute.startsWith('/about');
  const isServicesActive = currentRoute.startsWith('/services');
  const isResourcesActive = currentRoute.startsWith('/resources');

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div
        ref={navRef}
        className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6"
      >
        {/* Zone 1: Clean single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="font-heading text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-800 transition-colors cursor-pointer"
        >
          {BRAND_INFO.name}
        </button>

        {/* Zone 2: 5 concise single-line nav links with dropdowns */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors hover:text-slate-950 ${
              currentRoute === '/' ? 'text-blue-800 font-semibold' : ''
            }`}
          >
            Home
          </button>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('about')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              onClick={() =>
                setOpenDropdown(openDropdown === 'about' ? null : 'about')
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-slate-950 ${
                isAboutActive ? 'text-blue-800 font-semibold' : ''
              }`}
            >
              About
              <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
            </button>
            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full w-60 pt-1">
                <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/about/why-apex-tek')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                  >
                    Why Apex-Tek
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/about/diversity-inclusion')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                  >
                    Diversity and Inclusion
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/about/sustainability-csr')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                  >
                    Sustainability &amp; CSR
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Services Mega-Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-slate-950 ${
                isServicesActive ? 'text-blue-800 font-semibold' : ''
              }`}
            >
              Services
              <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
            </button>
            {openDropdown === 'services' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-[540px] pt-1">
                <div className="grid grid-cols-12 gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-lg">
                  <div className="col-span-7 border-r border-slate-100 pr-4">
                    <button
                      type="button"
                      onClick={() =>
                        handleLinkClick('/services/enterprise-solutions', 'delivery-capability')
                      }
                      className="mb-2 block w-full text-left text-xs font-semibold text-blue-800 hover:underline"
                    >
                      Enterprise Solutions
                    </button>
                    <div className="space-y-0.5">
                      {ENTERPRISE_PILLARS.map((pillar) => (
                        <button
                          key={pillar.key}
                          type="button"
                          onClick={() =>
                            handleLinkClick('/services/enterprise-solutions', pillar.key)
                          }
                          className="block w-full rounded-md px-2.5 py-1.5 text-left text-xs text-slate-700 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                        >
                          {pillar.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-5 flex flex-col justify-between">
                    <div className="space-y-1">
                      <p className="px-2.5 text-xs font-semibold text-slate-400">
                        Specialized Practices
                      </p>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services/staffing-services')}
                        className="block w-full rounded-md px-2.5 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                      >
                        Staffing Services
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services/testing-coe')}
                        className="block w-full rounded-md px-2.5 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                      >
                        Testing CoE
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services/country-enablement')}
                        className="block w-full rounded-md px-2.5 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                      >
                        Country Enablement
                      </button>
                    </div>
                    <div className="mt-4 rounded-md bg-slate-50 p-3 text-xs text-slate-600">
                      Need custom scope? Speak directly with an Apex-Tek architect.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('resources')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'resources'}
              onClick={() =>
                setOpenDropdown(openDropdown === 'resources' ? null : 'resources')
              }
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-slate-950 ${
                isResourcesActive ? 'text-blue-800 font-semibold' : ''
              }`}
            >
              Resources
              <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
            </button>
            {openDropdown === 'resources' && (
              <div className="absolute left-0 top-full w-48 pt-1">
                <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/resources/open-jobs')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                  >
                    Open Jobs
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/resources/webinars')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                  >
                    Webinars
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/resources/blog')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-800 transition-colors"
                  >
                    Blog
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors hover:text-slate-950 ${
              currentRoute === '/contact' ? 'text-blue-800 font-semibold' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            type="button"
            onClick={() => onOpenConsultation('Header Free Consultation')}
            className="hidden sm:inline-flex h-10 rounded-lg bg-blue-800 px-5 text-sm font-medium text-white hover:bg-blue-900 whitespace-nowrap shrink-0"
          >
            Free Consultation
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Open menu"
                  className="lg:hidden h-10 w-10 border-slate-200"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white p-6 overflow-y-auto">
              <SheetHeader className="px-0 pb-4 border-b border-slate-200 text-left">
                <SheetTitle className="font-heading text-lg font-bold text-slate-900">
                  {BRAND_INFO.name}
                </SheetTitle>
              </SheetHeader>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/')}
                  className="py-2.5 text-left text-sm font-semibold text-slate-900 border-b border-slate-100"
                >
                  Home
                </button>

                <Accordion className="w-full">
                  <AccordionItem value="about" className="border-slate-100">
                    <AccordionTrigger className="py-2.5 text-sm font-semibold text-slate-900 hover:no-underline">
                      About
                    </AccordionTrigger>
                    <AccordionContent className="pb-2 pl-3 space-y-1">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/about/why-apex-tek')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Why Apex-Tek
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/about/diversity-inclusion')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Diversity and Inclusion
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/about/sustainability-csr')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Sustainability &amp; CSR
                      </button>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="services" className="border-slate-100">
                    <AccordionTrigger className="py-2.5 text-sm font-semibold text-slate-900 hover:no-underline">
                      Services
                    </AccordionTrigger>
                    <AccordionContent className="pb-2 pl-3 space-y-1">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services/enterprise-solutions')}
                        className="block w-full py-1.5 text-left text-sm font-medium text-blue-800"
                      >
                        Enterprise Solutions
                      </button>
                      {ENTERPRISE_PILLARS.map((pillar) => (
                        <button
                          key={pillar.key}
                          type="button"
                          onClick={() =>
                            handleLinkClick('/services/enterprise-solutions', pillar.key)
                          }
                          className="block w-full py-1 pl-2 text-left text-xs text-slate-600"
                        >
                          {pillar.label}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services/staffing-services')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Staffing Services
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services/testing-coe')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Testing CoE
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/services/country-enablement')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Country Enablement
                      </button>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="resources" className="border-slate-100">
                    <AccordionTrigger className="py-2.5 text-sm font-semibold text-slate-900 hover:no-underline">
                      Resources
                    </AccordionTrigger>
                    <AccordionContent className="pb-2 pl-3 space-y-1">
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/resources/open-jobs')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Open Jobs
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/resources/webinars')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Webinars
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('/resources/blog')}
                        className="block w-full py-1.5 text-left text-sm text-slate-600"
                      >
                        Blog
                      </button>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/contact')}
                  className="py-2.5 text-left text-sm font-semibold text-slate-900 border-b border-slate-100"
                >
                  Contact
                </button>

                <div className="pt-4">
                  <Button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenConsultation('Mobile Menu Free Consultation');
                    }}
                    className="w-full h-11 bg-blue-800 text-white hover:bg-blue-900"
                  >
                    Free Consultation
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
