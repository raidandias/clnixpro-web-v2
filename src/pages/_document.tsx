import { Html, Head, Main, NextScript } from 'next/document';
import { THEME_KEY } from '@/hooks/useTheme';

// This script is used to initialize the dark mode based on the user's preference
// We need to do this in order to avoid a flash of light mode when the page loads
const darkmodeInitScript = `(function () {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const setting = localStorage.getItem('${THEME_KEY}') || 'system'
  if (setting === 'dark' || (prefersDark && setting !== 'light')) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
})()`;

export default function Document() {
  return (
    <Html lang="en" suppressHydrationWarning={true}>
      <Head>
        <script
          dangerouslySetInnerHTML={{ __html: darkmodeInitScript }}
        ></script>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
