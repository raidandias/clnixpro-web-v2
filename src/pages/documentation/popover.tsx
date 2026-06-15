import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import PopoverBase from '@/documentation/elements/popover/popover-base';
import PopoverBaseExample from '@/documentation/elements/popover/popover-base-example';
import PopoverCustomPermissions from '@/documentation/elements/popover/popover-custom-permissions';
import PopoverCustomPermissionsExample from '@/documentation/elements/popover/popover-custom-permissions-example';
import PopoverCustomUser from '@/documentation/elements/popover/popover-custom-user';
import PopoverCustomUserExample from '@/documentation/elements/popover/popover-custom-user-example';
import Props from '@/documentation/elements/popover/popover-props';
import DocLink from '@/components/documentation/DocLink';

const Popover = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Popovers',
      href: '#',
    },
  ];
  return (
    <Layout title="Popovers" color="muted">
      <DocContainer title="Popovers" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Placement"
          code={PopoverBaseExample}
          type={{
            name: 'placement',
            values: [
              'top',
              'top-start',
              'top-end',
              'bottom',
              'bottom-start',
              'bottom-end',
              'left',
              'left-start',
              'left-end',
              'right',
              'right-start',
              'right-end',
            ],
            default: 'bottom',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Popovers are used to display extra information when an element is
              clicked. Xpulse popovers use{' '}
              <DocLink href="https://floating-ui.com/">Floating UI</DocLink>.
              Popover positions can be changed using the <code>placement</code>{' '}
              prop.
            </p>
          </div>
          <PopoverBase />
        </DocViewer>

        <DocViewer
          title="Interactive"
          code={PopoverCustomPermissionsExample}
          type={{
            name: 'content',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Popovers are used to display extra information when an element is
              clicked. Popovers can have custom content inserted inside the{' '}
              <code>PopoverContent</code> component.
            </p>
          </div>
          <PopoverCustomPermissions />
        </DocViewer>

        <DocViewer
          title="Informative"
          code={PopoverCustomUserExample}
          type={{
            name: 'content',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Popovers are used to display extra information when an element is
              clicked. Popovers can have custom content inserted inside the{' '}
              <code>PopoverContent</code> component.
            </p>
          </div>
          <PopoverCustomUser />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all popover props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/tag"
          prevLabel="Tags"
          nextHref="/documentation/tooltip"
          nextLabel="Tooltips"
        />
      </DocContainer>
    </Layout>
  );
};

export default Popover;
