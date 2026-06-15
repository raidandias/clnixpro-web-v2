import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import ToggleBoxBase from '@/documentation/elements/toggle-box/toggle-box-base';
import ToggleBoxBaseExample from '@/documentation/elements/toggle-box/toggle-box-base-example';
import ToggleBoxColors from '@/documentation/elements/toggle-box/toggle-box-colors';
import ToggleBoxColorsExample from '@/documentation/elements/toggle-box/toggle-box-colors-example';
import ToggleBoxGrow from '@/documentation/elements/toggle-box/toggle-box-grow';
import ToggleBoxGrowExample from '@/documentation/elements/toggle-box/toggle-box-grow-example';
import ToggleBoxContent from '@/documentation/elements/toggle-box/toggle-box-content';
import ToggleBoxContentExample from '@/documentation/elements/toggle-box/toggle-box-content-example';
import Props from '@/documentation/elements/toggle-box/toggle-box-props';
import Slots from '@/documentation/elements/toggle-box/toggle-box-slots';

const ToggleBox = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Toggle Box',
      href: '#',
    },
  ];
  return (
    <Layout title="Toggle Box" color="muted">
      <DocContainer title="Toggle Box" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Shapes"
          code={ToggleBoxBaseExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The toggle box component delivers large amounts of content in a
              small space through progressive disclosure. The header title give
              the user a high level overview of the content allowing the user to
              decide which sections to read. Toggle boxes can have different
              shapes using the <code>shape</code> prop.
            </p>
          </div>
          <ToggleBoxBase />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={ToggleBoxColorsExample}
          type={{
            name: 'color',
            values: [
              'default',
              'contrast',
              'muted',
              'mutedContrast',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The toggle box component delivers large amounts of content in a
              small space through progressive disclosure. Toggle boxes can have
              different colors using the <code>color</code> prop.
            </p>
          </div>
          <ToggleBoxColors />
        </DocViewer>

        <DocViewer
          title="Grow on expand"
          code={ToggleBoxGrowExample}
          type={{
            name: 'growOnExpand',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The toggle box component delivers large amounts of content in a
              small space through progressive disclosure. Toggle boxes can grow
              when expanded using the <code>growOnExpand</code> prop.
            </p>
          </div>
          <ToggleBoxGrow />
        </DocViewer>

        <DocViewer
          title="Custom content"
          code={ToggleBoxContentExample}
          type={{
            name: 'children',
            values: ['React.ReactNode'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The toggle box component delivers large amounts of content in a
              small space through progressive disclosure. Toggle boxes can hold
              any type of content and use any external components.
            </p>
          </div>
          <ToggleBoxContent />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all toggle box props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all toggle box slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/tag"
          prevLabel="Tags"
          nextHref="/documentation/popover"
          nextLabel="Popovers"
        />
      </DocContainer>
    </Layout>
  );
};

export default ToggleBox;
