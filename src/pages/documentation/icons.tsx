import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';

import IconsPhosphor from '@/documentation/elements/icons/icons-phosphor';
import IconsPhosphorExample from '@/documentation/elements/icons/icons-phosphor-example';
import IconsLucide from '@/documentation/elements/icons/icons-lucide';
import IconsLucideExample from '@/documentation/elements/icons/icons-lucide-example';
import IconsMingcute from '@/documentation/elements/icons/icons-mingcute';
import IconsMingcuteExample from '@/documentation/elements/icons/icons-mingcute-example';
import IconsIon from '@/documentation/elements/icons/icons-ion';
import IconsIonExample from '@/documentation/elements/icons/icons-ion-example';
import IconsMaterial from '@/documentation/elements/icons/icons-material';
import IconsMaterialExample from '@/documentation/elements/icons/icons-material-example';
import IconsCryptoCurrency from '@/documentation/elements/icons/icons-cryptocurrency';
import IconsCryptoCurrencyExample from '@/documentation/elements/icons/icons-cryptocurrency-example';
import IconsLogos from '@/documentation/elements/icons/icons-logos';
import IconsLogosExample from '@/documentation/elements/icons/icons-logos-example';
import IconsFlags from '@/documentation/elements/icons/icons-flags';
import IconsFlagsExample from '@/documentation/elements/icons/icons-flags-example';
import Props from '@/documentation/elements/icons/icons-props';

const IconsDemo = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Iconify',
      href: '#',
    },
  ];
  return (
    <Layout title="Iconify" color="muted">
      <DocContainer title="Iconify" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Phosphor Icons"
          code={IconsPhosphorExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the phosphor
              library.
            </p>
          </div>
          <IconsPhosphor />
        </DocViewer>

        <DocViewer
          title="Lucide Icons"
          code={IconsLucideExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the lucide
              library.
            </p>
          </div>
          <IconsLucide />
        </DocViewer>

        <DocViewer
          title="Mingcute Icons"
          code={IconsMingcuteExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the mingcute
              library.
            </p>
          </div>
          <IconsMingcute />
        </DocViewer>

        <DocViewer
          title="Ion Icons"
          code={IconsIonExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the ion library.
            </p>
          </div>
          <IconsIon />
        </DocViewer>

        <DocViewer
          title="Material Icons"
          code={IconsMaterialExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the material
              library.
            </p>
          </div>
          <IconsMaterial />
        </DocViewer>

        <DocViewer
          title="Crypto Icons"
          code={IconsCryptoCurrencyExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the cryptocurrency
              library.
            </p>
          </div>
          <IconsCryptoCurrency />
        </DocViewer>

        <DocViewer
          title="Logos Icons"
          code={IconsLogosExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the logos library.
            </p>
          </div>
          <IconsLogos />
        </DocViewer>

        <DocViewer
          title="Flag Icons"
          code={IconsFlagsExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://iconify.design/docs/icon-components/react/">
                Iconify React
              </DocLink>
              . It provides more than 150,000 icons from{' '}
              <DocLink href="https://icones.js.org/">100+ icon sets</DocLink>.
              Use the <code>Icon</code> component with the <code>icon</code>{' '}
              prop to display an icon. Below is an example of the flags library.
            </p>
          </div>
          <IconsFlags />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all Icon props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/swiper"
          prevLabel="React swiper"
          nextHref="/documentation"
          nextLabel="Back to Hub"
        />
      </DocContainer>
    </Layout>
  );
};

export default IconsDemo;
