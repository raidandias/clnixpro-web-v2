import React, { type FC } from 'react';
import Head from 'next/head';
import { useDashboardContext } from '@/context/DashboardContext';
import { useLayoutContext } from '@/context/LayoutContext';
import {
  layoutWrapperClasses,
  layoutNotPushedClasses,
  layoutPushedClasses,
} from '@/components/layouts/styles';
import TopNavigationProvider from '@/components/layouts/top-navigation/TopNavigationProvider';
import SidebarPanelProvider from '@/components/layouts/sidebar-panel/SidebarPanelProvider';
import SidedockProvider from '@/components/layouts/sidedock/SidedockProvider';
import SidebarPanelFloatProvider from '@/components/layouts/sidebar-panel-float/SidebarPanelFloatProvider';
import SidebarCollapseProvider from '@/components/layouts/sidebar-collapse/SidebarCollapseProvider';
import SideblockProvider from '@/components/layouts/sideblock/SideblockProvider';

import Navbar from '@/components/layouts/sidedock/Navbar';

type LayoutColors = 'default' | 'muted';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  color?: LayoutColors;
  fullwidth?: boolean;
  horizontal?: boolean;
  nopush?: boolean;
}

const Layout: FC<LayoutProps> = ({
  children,
  title = 'Next.js Dashboard System',
  description = 'A delightful Next.js Dashboard System built to speed up your project, built for modern applications using Tailwind.',
  color = 'default',
  fullwidth = false,
  horizontal = false,
  nopush = false,
}) => {
  const { sidebarOpened } = useDashboardContext();

  const { activeLayout } = useLayoutContext();

  const wrapperClass = activeLayout.toLowerCase() + '-wrapper';

  return (
    <>
      <Head>
        <title>{`${title ? `${title}` : 'Página'} - ClinixPro`}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <meta property="locale" content="en_US" />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          property="og:image"
          content={`https://media.cssninja.io/embed/marketplace/product/wide.png?headline=${encodeURIComponent(description)}&url=%2Fproducts%2Fxpulse%2Flogo-swell-dark.svg&previewUrl=%2Fcontent%2Fproducts%2Fscreenshots%2Fxpulse%2F6.png`}
        />
        <meta property="og:height" content="630" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:type" content="website" />

        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link
          rel="apple-touch-icon-precomposed"
          href="/apple-touch-icon-precomposed.png"
        />
      </Head>
      <div
        className={`min-h-screen overflow-hidden transition-all duration-300 dark:bg-muted-900 ${
          color === 'muted' ? 'bg-muted-50' : 'bg-white'
        }`}
      >
        {activeLayout === 'sidebar-panel' && (
          <SidebarPanelProvider
            fullwidth={fullwidth ? fullwidth : false}
            horizontal={horizontal ? horizontal : false}
            nopush={nopush ? nopush : false}
          />
        )}
        {activeLayout === 'sidebar-panel-float' && (
          <SidebarPanelFloatProvider
            fullwidth={fullwidth ? fullwidth : false}
            horizontal={horizontal ? horizontal : false}
            nopush={nopush ? nopush : false}
          />
        )}
        {activeLayout === 'sidebar-collapse' && (
          <SidebarCollapseProvider
            fullwidth={fullwidth ? fullwidth : false}
            horizontal={horizontal ? horizontal : false}
          />
        )}
        {activeLayout === 'sideblock' && (
          <SideblockProvider
            fullwidth={fullwidth ? fullwidth : false}
            horizontal={horizontal ? horizontal : false}
          />
        )}
        {activeLayout === 'sidedock' && <SidedockProvider />}
        {activeLayout === 'top-navigation' && (
          <TopNavigationProvider
            fullwidth={fullwidth ? fullwidth : false}
            horizontal={horizontal ? horizontal : false}
          />
        )}

        <div
          className={`${wrapperClass} relative min-h-screen transition-all duration-300 dark:bg-muted-900 ${
            layoutWrapperClasses[activeLayout]
          } ${
            sidebarOpened && !nopush
              ? 'is-pushed ' + layoutPushedClasses[activeLayout]
              : layoutNotPushedClasses[activeLayout]
          } ${color === 'muted' ? 'bg-muted-50' : 'bg-white'}
            ${horizontal ? '!pb-0 !pe-0 !pt-0' : ''}
          `}
        >
          <div
            className={`${fullwidth ? 'max-w-full' : 'mx-auto max-w-7xl'} ${
              horizontal
                ? 'flex h-full min-h-screen flex-col [&>div]:h-full [&>div]:min-h-screen'
                : ''
            }`}
          >
            {activeLayout === 'sidedock' && (
              <>
                <Navbar horizontal={horizontal} fullwidth={fullwidth} />
              </>
            )}
            <div className={`${horizontal ? '' : 'pb-[100px] pt-4'}`}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
