import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import BreadcrumbSeparatorSlash from '@/documentation/elements/breadcrumb/breadcrumb-separator-slash';
import BreadcrumbSeparatorSlashExample from '@/documentation/elements/breadcrumb/breadcrumb-separator-slash-example';
import BreadcrumbSeparatorChevron from '@/documentation/elements/breadcrumb/breadcrumb-separator-chevron';
import BreadcrumbSeparatorChevronExample from '@/documentation/elements/breadcrumb/breadcrumb-separator-chevron-example';
import BreadcrumbSeparatorDot from '@/documentation/elements/breadcrumb/breadcrumb-separator-dot';
import BreadcrumbSeparatorDotExample from '@/documentation/elements/breadcrumb/breadcrumb-separator-dot-example';
import BreadcrumbSeparatorArrow from '@/documentation/elements/breadcrumb/breadcrumb-separator-arrow';
import BreadcrumbSeparatorArrowExample from '@/documentation/elements/breadcrumb/breadcrumb-separator-arrow-example';
import BreadcrumbIcons from '@/documentation/elements/breadcrumb/breadcrumb-icons';
import BreadcrumbIconsExample from '@/documentation/elements/breadcrumb/breadcrumb-icons-example';
import Props from '@/documentation/elements/breadcrumb/breadcrumb-props';

const Breadcrumb = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Breadcrumbs',
      href: '#',
    },
  ];
  return (
    <Layout title="Breadcrumb" color="muted">
      <DocContainer title="Breadcrumbs" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Slash separator"
          code={BreadcrumbSeparatorSlashExample}
          type={{
            name: 'separator',
            values: ['slash', 'chevron', 'arrow', 'dot'],
            default: 'slash',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Breadcrumbs are a useful way to show the user where they are in
              the application. This example shows a breadcrumb with a{' '}
              <code>slash</code> separator.
            </p>
          </div>
          <BreadcrumbSeparatorSlash />
        </DocViewer>

        <DocViewer
          title="Chevron separator"
          code={BreadcrumbSeparatorChevronExample}
          type={{
            name: 'separator',
            values: ['slash', 'chevron', 'arrow', 'dot'],
            default: 'slash',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Breadcrumbs are a useful way to show the user where they are in
              the application. This example shows a breadcrumb with a{' '}
              <code>chevron</code> separator.
            </p>
          </div>
          <BreadcrumbSeparatorChevron />
        </DocViewer>

        <DocViewer
          title="Dot separator"
          code={BreadcrumbSeparatorDotExample}
          type={{
            name: 'separator',
            values: ['slash', 'chevron', 'arrow', 'dot'],
            default: 'slash',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Breadcrumbs are a useful way to show the user where they are in
              the application. This example shows a breadcrumb with a{' '}
              <code>dot</code> separator.
            </p>
          </div>
          <BreadcrumbSeparatorDot />
        </DocViewer>

        <DocViewer
          title="Arrow separator"
          code={BreadcrumbSeparatorArrowExample}
          type={{
            name: 'separator',
            values: ['slash', 'chevron', 'arrow', 'dot'],
            default: 'slash',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Breadcrumbs are a useful way to show the user where they are in
              the application. This example shows a breadcrumb with an{' '}
              <code>arrow</code> separator.
            </p>
          </div>
          <BreadcrumbSeparatorArrow />
        </DocViewer>

        <DocViewer
          title="With icons"
          code={BreadcrumbIconsExample}
          type={{
            name: 'items',
            values: ['Array'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Breadcrumb items can have icons attached to it. Use a list
              containing icons if you want to display icons with your links.
            </p>
          </div>
          <BreadcrumbIcons />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all breadcrumb props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/button-icon"
          prevLabel="Icon buttons"
          nextHref="/documentation/card"
          nextLabel="Cards"
        />
      </DocContainer>
    </Layout>
  );
};

export default Breadcrumb;
