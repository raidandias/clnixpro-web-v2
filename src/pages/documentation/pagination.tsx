import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import PaginationState from '@/documentation/elements/pagination/pagination-state';
import PaginationStateExample from '@/documentation/elements/pagination/pagination-state-example';
import PaginationShapeStraight from '@/documentation/elements/pagination/pagination-shape-straight';
import PaginationShapeStraightExample from '@/documentation/elements/pagination/pagination-shape-straight-example';
import PaginationShapeRounded from '@/documentation/elements/pagination/pagination-shape-rounded';
import PaginationShapeRoundedExample from '@/documentation/elements/pagination/pagination-shape-rounded-example';
import PaginationShapeCurved from '@/documentation/elements/pagination/pagination-shape-curved';
import PaginationShapeCurvedExample from '@/documentation/elements/pagination/pagination-shape-curved-example';
import PaginationShapeFull from '@/documentation/elements/pagination/pagination-shape-full';
import PaginationShapeFullExample from '@/documentation/elements/pagination/pagination-shape-full-example';
import Props from '@/documentation/elements/pagination/pagination-props';

const pagination = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Pagination',
      href: '#',
    },
  ];
  return (
    <Layout title="Pagination" color="muted">
      <DocContainer title="Pagination" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={PaginationStateExample}
          type={{
            name: 'currentPage',
            values: ['number'],
            default: '1',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The pagination component is used in applications, websites, or
              software that presents a large set of data or content, which
              cannot be displayed all at once on a single page. Its primary role
              is to break down this large dataset into smaller, more manageable
              sections or pages
            </p>
          </div>
          <PaginationState />
        </DocViewer>

        <DocViewer
          title="Straight shape"
          code={PaginationShapeStraightExample}
          type={{
            name: 'buttonShape',
            values: ['straight', 'rounded', 'smooth', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The pagination component is used in applications, websites, or
              software that presents a large set of data or content, which
              cannot be displayed all at once on a single page. Its primary role
              is to break down this large dataset into smaller, more manageable
              sections or pages
            </p>
          </div>
          <PaginationShapeStraight />
        </DocViewer>

        <DocViewer
          title="Rounded shape"
          code={PaginationShapeRoundedExample}
          type={{
            name: 'buttonShape',
            values: ['straight', 'rounded', 'smooth', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The pagination component is used in applications, websites, or
              software that presents a large set of data or content, which
              cannot be displayed all at once on a single page. Its primary role
              is to break down this large dataset into smaller, more manageable
              sections or pages
            </p>
          </div>
          <PaginationShapeRounded />
        </DocViewer>

        <DocViewer
          title="Curved shape"
          code={PaginationShapeCurvedExample}
          type={{
            name: 'buttonShape',
            values: ['straight', 'rounded', 'smooth', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The pagination component is used in applications, websites, or
              software that presents a large set of data or content, which
              cannot be displayed all at once on a single page. Its primary role
              is to break down this large dataset into smaller, more manageable
              sections or pages
            </p>
          </div>
          <PaginationShapeCurved />
        </DocViewer>

        <DocViewer
          title="Full shape"
          code={PaginationShapeFullExample}
          type={{
            name: 'buttonShape',
            values: ['straight', 'rounded', 'smooth', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The pagination component is used in applications, websites, or
              software that presents a large set of data or content, which
              cannot be displayed all at once on a single page. Its primary role
              is to break down this large dataset into smaller, more manageable
              sections or pages
            </p>
          </div>
          <PaginationShapeFull />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all pagination props."
          props={Props}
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

export default pagination;
