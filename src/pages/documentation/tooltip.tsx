import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import TooltipsPosition from '@/documentation/elements/tooltip/tooltip-positions';
import TooltipsPositionExample from '@/documentation/elements/tooltip/tooltip-positions-example';
import Props from '@/documentation/elements/tooltip/tooltip-props';
import Slots from '@/documentation/elements/tooltip/tooltip-slots';

const Tooltips = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Tooltips',
      href: '#',
    },
  ];
  return (
    <Layout title="Tooltips" color="muted">
      <DocContainer title="Tooltips" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Position"
          code={TooltipsPositionExample}
          type={{
            name: 'position',
            values: ['top', 'bottom', 'start', 'end'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Tooltips are used to display extra information when an element is
              hovered. Xpulse tooltips are CSS based, making them very simple to
              use. Tooltip positions can be changed using the{' '}
              <code>position</code> prop.
            </p>
          </div>
          <TooltipsPosition />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all tooltip props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all tooltip slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/popover"
          prevLabel="Popovers"
          nextHref="/documentation/combobox"
          nextLabel="Combo boxes"
        />
      </DocContainer>
    </Layout>
  );
};

export default Tooltips;
