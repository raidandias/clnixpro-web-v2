import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';

import TrackTabsStraight from '@/documentation/elements/tabs/track-tabs-straight';
import TrackTabsStraightExample from '@/documentation/elements/tabs/track-tabs-straight-example';
import TrackTabsRounded from '@/documentation/elements/tabs/track-tabs-rounded';
import TrackTabsRoundedExample from '@/documentation/elements/tabs/track-tabs-rounded-example';
import TrackTabsSmooth from '@/documentation/elements/tabs/track-tabs-smooth';
import TrackTabsSmoothExample from '@/documentation/elements/tabs/track-tabs-smooth-example';
import TrackTabsCurved from '@/documentation/elements/tabs/track-tabs-curved';
import TrackTabsCurvedExample from '@/documentation/elements/tabs/track-tabs-curved-example';
import TrackTabsFull from '@/documentation/elements/tabs/track-tabs-full';
import TrackTabsFullExample from '@/documentation/elements/tabs/track-tabs-full-example';
import Props from '@/documentation/elements/tabs/track-tabs-props';

const Tabs = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Tabs',
      href: '#',
    },
  ];
  return (
    <Layout title="Tabs" color="muted">
      <DocContainer title="Tabs" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Straight"
          code={TrackTabsStraightExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Tabs allow you to split data into different categories, enhancing
              the user experience. The below example is an implementation of{' '}
              <DocLink href="https://headlessui.com/react/">
                Headless UI
              </DocLink>
              . These tabs can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <TrackTabsStraight />
        </DocViewer>

        <DocViewer
          title="Rounded"
          code={TrackTabsRoundedExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Tabs allow you to split data into different categories, enhancing
              the user experience. The below example is an implementation of{' '}
              <DocLink href="https://headlessui.com/react/">
                Headless UI
              </DocLink>
              . These tabs can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <TrackTabsRounded />
        </DocViewer>

        <DocViewer
          title="Smooth"
          code={TrackTabsSmoothExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Tabs allow you to split data into different categories, enhancing
              the user experience. The below example is an implementation of{' '}
              <DocLink href="https://headlessui.com/react/">
                Headless UI
              </DocLink>
              . These tabs can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <TrackTabsSmooth />
        </DocViewer>

        <DocViewer
          title="Curved"
          code={TrackTabsCurvedExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Tabs allow you to split data into different categories, enhancing
              the user experience. The below example is an implementation of{' '}
              <DocLink href="https://headlessui.com/react/">
                Headless UI
              </DocLink>
              . These tabs can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <TrackTabsCurved />
        </DocViewer>

        <DocViewer
          title="Full"
          code={TrackTabsFullExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Tabs allow you to split data into different categories, enhancing
              the user experience. The below example is an implementation of{' '}
              <DocLink href="https://headlessui.com/react/">
                Headless UI
              </DocLink>
              . These tabs can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <TrackTabsFull />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all tabs props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/pagination"
          prevLabel="Pagination"
          nextHref="/documentation/tag"
          nextLabel="Tags"
        />
      </DocContainer>
    </Layout>
  );
};

export default Tabs;
