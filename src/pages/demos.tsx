import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useLayoutContext } from '@/context/LayoutContext';

import MinimalLayout from '@/layouts/Minimal';
import LandingNavigation from '@/components/pages/landing/LandingNavigation';
import LandingDemos from '@/components/pages/landing/LandingDemos';
import LandingBenefits from '@/components/pages/landing/LandingBenefits';
import LandingContent from '@/components/pages/landing/LandingContent';
import LandingFooter from '@/components/pages/landing/LandingFooter';

export default function Home() {
  const [clientWindowHeight, setClientWindowHeight] = useState(0);
  const [mobile, setMobile] = useState(false);

  const handleScroll = () => {
    setClientWindowHeight(window.scrollY);
  };

  const handleMobile = () => {
    setMobile((state) => !state);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  const { activeLayout } = useLayoutContext();

  return (
    <MinimalLayout>
      <div
        className={`group/landing ${
          clientWindowHeight > 60 || mobile ? 'scrolled' : ''
        }`}
      >
        <LandingNavigation />
        <div className="pt-20">
          <LandingDemos />
        </div>
        <LandingBenefits />
        <LandingContent />
        <LandingFooter />
      </div>
    </MinimalLayout>
  );
}
