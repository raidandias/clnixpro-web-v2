import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocLink from '@/components/documentation/DocLink';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import MarqueeBase from '@/documentation/elements/marquee/marquee-base';
import MarqueeBaseExample from '@/documentation/elements/marquee/marquee-base-example';
import MarqueeDirection from '@/documentation/elements/marquee/marquee-direction';
import MarqueeDirectionExample from '@/documentation/elements/marquee/marquee-direction-example';
import Props from '@/documentation/elements/marquee/marquee-props';

const Marquee = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Marquee',
      href: '#',
    },
  ];
  return (
    <Layout title="Marquee" color="muted">
      <DocContainer title="Marquee" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Velocity"
          code={MarqueeBaseExample}
          type={{
            name: 'velocity',
            values: ['number'],
            default: '30',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Marquee components display a scrolling piece of content either
              horizontally across or vertically down your webpage depending on
              the settings. This component is an implementation of the{' '}
              <DocLink href="https://github.com/mxmzb/react-marquee-slider">
                react-marquee-slider
              </DocLink>{' '}
              plugin.
            </p>
          </div>
          <MarqueeBase />
        </DocViewer>

        <DocViewer
          title="Direction"
          code={MarqueeDirectionExample}
          type={{
            name: 'direction',
            values: ['rtl', 'ltr'],
            default: 'rtl',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The marquee component scrolling direction can be set to either{' '}
              <code>rtl</code> or <code>ltr</code> depending on your needs. The
              default direction is <code>rtl</code>.
            </p>
          </div>
          <MarqueeDirection />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Most used marquee props."
          props={Props}
        >
          <p className="text-sm text-muted-400">
            All <code>react-marquee-slider</code> props and API can be found on
            the official{' '}
            <DocLink href="https://github.com/mxmzb/react-marquee-slider">
              Github repository
            </DocLink>
          </p>
        </DocProps>

        <DocNavigation
          prevHref="/documentation/toast"
          prevLabel="Toasts"
          nextHref="/documentation/player"
          nextLabel="React player"
        />
      </DocContainer>
    </Layout>
  );
};

export default Marquee;
