import React, { useState } from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Select from '@/components/elements/form/select/Select';
import Button from '@/components/elements/base/button/Button';
import Tooltip from '@/components/elements/base/tooltips/Tooltip';

import InvoicesList from '@/components/pages/invoices/InvoicesList';
import InvoicesGrid from '@/components/pages/invoices/InvoicesGrid';

const GRID = 'grid-view';
const LIST = 'list-view';

const InvoicesGridPage = () => {
  const [view, setView] = useState(GRID);

  return (
    <Layout title="Invoices Grid" color="muted">
      <main id="invoices-grid-wrapper">
        <div className="mb-6 flex flex-col items-start justify-between md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Invoices
            </h2>
          </div>
          <div className="flex w-full items-center justify-between md:w-auto md:justify-end">
            <Select
              containerClasses="hidden md:block"
              className="!rounded-none !border-0 !border-r !border-muted-200 !bg-transparent dark:!border-muted-800"
              options={[
                { label: 'Sort by', value: '5' },
                { label: 'Latest', value: '10' },
                { label: 'Oldest', value: '25' },
                { label: 'Budget', value: '50' },
                { label: 'Company', value: '100' },
              ]}
            />
            <div className="flex items-center justify-end gap-2 pe-4 md:ps-4">
              <Tooltip content="List View" position="top">
                <button
                  onClick={() => setView(LIST)}
                  className="group mask mask-blob flex h-8 w-8 items-center justify-center transition-colors duration-300 hover:bg-muted-200 dark:hover:bg-muted-800"
                >
                  <Icon
                    icon="mingcute:columns-3-fill"
                    className={`h-5 w-5 rotate-90 ${
                      view === LIST
                        ? 'text-muted-500 dark:text-muted-100'
                        : 'text-muted-300 group-hover:text-muted-500 dark:text-muted-600 dark:group-hover:text-muted-100'
                    }`}
                  />
                </button>
              </Tooltip>
              <Tooltip content="Grid View" position="top">
                <button
                  onClick={() => setView(GRID)}
                  className="group mask mask-blob flex h-8 w-8 items-center justify-center transition-colors duration-300 hover:bg-muted-200 dark:hover:bg-muted-800"
                >
                  <Icon
                    icon="mingcute:grid-fill"
                    className={`h-5 w-5 ${
                      view === GRID
                        ? 'text-muted-500 dark:text-muted-100'
                        : 'text-muted-300 group-hover:text-muted-500 dark:text-muted-600 dark:group-hover:text-muted-100'
                    }`}
                  />
                </button>
              </Tooltip>
            </div>
            <Button className="flex items-center gap-2">
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>New Invoice</span>
            </Button>
          </div>
        </div>

        {view === GRID && <InvoicesGrid />}

        {view === LIST && <InvoicesList />}
      </main>
    </Layout>
  );
};

export default InvoicesGridPage;
