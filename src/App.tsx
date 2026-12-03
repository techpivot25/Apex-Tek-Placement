import { useEffect, useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { ConsultationDialog } from './components/ConsultationDialog';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SubPages } from './components/SubPages';
import type { AppRoute, EnterpriseTabKey } from './types/apex';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/about/why-apex-tek',
  '/about/diversity-inclusion',
  '/about/sustainability-csr',
  '/services/enterprise-solutions',
  '/services/staffing-services',
  '/services/testing-coe',
  '/services/country-enablement',
  '/resources/open-jobs',
  '/resources/webinars',
  '/resources/blog',
  '/contact',
  '/privacy-policy',
];

function getInitialRoute(): AppRoute {
  const hashRoute = window.location.hash.replace(/^#/, '') as AppRoute;
  if (VALID_ROUTES.includes(hashRoute)) return hashRoute;
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [enterpriseTab, setEnterpriseTab] = useState<EnterpriseTabKey>('delivery-capability');
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState('');
  const [consultTier, setConsultTier] = useState<'silver' | 'gold' | 'platinum' | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#/, '') as AppRoute;
      if (VALID_ROUTES.includes(next)) {
        setRoute(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (nextRoute: AppRoute, tab?: EnterpriseTabKey) => {
    setRoute(nextRoute);
    if (tab) {
      setEnterpriseTab(tab);
    }
    window.location.hash = nextRoute === '/' ? '' : nextRoute;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (
    topic = '',
    tier?: 'silver' | 'gold' | 'platinum'
  ) => {
    setConsultTopic(topic);
    setConsultTier(tier ?? null);
    setConsultOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        currentRoute={route}
        onNavigate={handleNavigate}
        onOpenConsultation={(topic) => handleOpenConsultation(topic)}
      />

      <main className="flex-1">
        {route === '/' ? (
          <HomeView
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        ) : (
          <SubPages
            route={route}
            enterpriseTab={enterpriseTab}
            onEnterpriseTabChange={setEnterpriseTab}
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={(topic) => handleOpenConsultation(topic)}
      />

      <ConsultationDialog
        open={consultOpen}
        onOpenChange={setConsultOpen}
        defaultTopic={consultTopic}
        defaultTier={consultTier}
      />

      <Toaster position="bottom-right" />
    </div>
  );
}
