import React, { type FC } from 'react';
import Head from 'next/head';
import { useLayoutContext } from '@/context/LayoutContext';

type LayoutColors = 'default' | 'muted';

interface LayoutProps {
  children: React.ReactNode;
  color?: LayoutColors;
  title?: string;
  description?: string;
}

const Layout: FC<LayoutProps> = ({
  children,
  title = 'Next.js Dashboard System',
  description = 'A delightful Next.js Dashboard System built to speed up your project, built for modern applications using Tailwind.',
  color = 'default',
}) => {
  const { activeLayout } = useLayoutContext();

  return (
    <main>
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
        className={`transition-all duration-300 dark:bg-muted-900 ${color === 'muted' ? 'bg-muted-50' : 'bg-white'}`}
      >
        {children}
      </div>
    </main>
  );
};

export default Layout;
