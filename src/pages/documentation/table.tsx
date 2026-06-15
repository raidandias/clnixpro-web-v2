import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import TableBase from '@/documentation/elements/table/table-base';
import TableBaseExample from '@/documentation/elements/table/table-base-example';
import TableMedia from '@/documentation/elements/table/table-media';
import TableMediaExample from '@/documentation/elements/table/table-media-example';
import TableOrders from '@/documentation/elements/table/table-orders';
import TableOrdersExample from '@/documentation/elements/table/table-orders-example';
import TableSlots from '@/documentation/elements/table/table-slots';
import ThSlots from '@/documentation/elements/table/th-slots';
import TdSlots from '@/documentation/elements/table/td-slots';

const Table = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Tables',
      href: '#',
    },
  ];
  return (
    <Layout title="Table" color="muted">
      <DocContainer title="Tables" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Base table"
          code={TableBaseExample}
          type={{
            name: 'children',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              HTML tables are a widely used element in web applications. Tables
              allow to display structured data in a tabular format. Below is an
              example of a table with basic features.
            </p>
          </div>
          <TableBase />
        </DocViewer>

        <DocViewer
          title="Media table"
          code={TableMediaExample}
          type={{
            name: 'children',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              HTML tables are a widely used element in web applications. Tables
              allow to display structured data in a tabular format. Below is an
              example of a table with media features.
            </p>
          </div>
          <TableMedia />
        </DocViewer>

        <DocViewer
          title="Dynamic table"
          code={TableOrdersExample}
          type={{
            name: 'children',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              HTML tables are a widely used element in web applications. Tables
              allow to display structured data in a tabular format. Below is an
              example of a dynamic table that loads elements from a data list.
            </p>
          </div>
          <TableOrders />
        </DocViewer>

        <DocSlots
          title="Table slots"
          subtitle="Contains all table slots."
          slots={TableSlots}
        />
        <DocSlots
          title="Table header slots"
          subtitle="Contains all table header slots."
          slots={ThSlots}
        />
        <DocSlots
          title="Table cell slots"
          subtitle="Contains all table cell slots."
          slots={TdSlots}
        />

        <DocNavigation
          prevHref="/documentation/progress"
          prevLabel="Progress bars"
          nextHref="/documentation/pagination"
          nextLabel="Pagination"
        />
      </DocContainer>
    </Layout>
  );
};

export default Table;
