import type { AppProps } from 'next/app';

import { DashboardContextProvider } from '@/context/DashboardContext';
import { LayoutContextProvider } from '@/context/LayoutContext';

import '@/styles/globals.css';
import 'prismjs/themes/prism-tomorrow.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={`font-sans`}>
      <LayoutContextProvider>
        <DashboardContextProvider>
          <Component {...pageProps} />
        </DashboardContextProvider>
      </LayoutContextProvider>
    </main>
  );
}
