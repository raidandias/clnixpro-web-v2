import React from 'react';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';

import { invoices } from '@/data/invoice';

const InvoicesGrid = () => {
  return (
    <div id="invoices-grid">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {invoices.map((invoice, index) => (
          <div key={index} className="relative">
            <Card
              shape="smooth"
              color="contrast"
              shadow="hover"
              className="group px-5 py-6"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <div className="flex shrink-0 items-center justify-center gap-2">
                    <Icon
                      className="h-6 w-6 text-primary-500"
                      icon="ph:note-duotone"
                    />
                  </div>
                  <div className="relative font-sans">
                    <h4 className="text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                      {invoice.id}
                    </h4>
                    <p className="text-xs text-muted-400">
                      Created {invoice.created}
                    </p>
                  </div>
                </div>
                <div className="relative text-end font-sans text-lg font-medium text-muted-800 transition-opacity duration-300 dark:text-muted-100">
                  <span className="block text-[0.65rem] uppercase leading-none text-muted-400 group-hover:opacity-0">
                    Amount
                  </span>
                  <span className="group-hover:opacity-0">
                    ${invoice.amount.toFixed(2)}
                  </span>

                  <Tag
                    color={
                      { Paid: 'success', Pending: 'info' }[invoice.status] as
                        | 'info'
                        | 'success'
                    }
                    variant="pastel"
                    className="!absolute !end-0 !top-0 translate-y-1 !px-[1.5em] uppercase opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {invoice.status}
                  </Tag>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar size="xxs" src={invoice.user} alt="user photo" />
                  <div className="meta">
                    <span className="block font-sans text-xs font-medium leading-tight text-muted-800 dark:text-muted-100">
                      Last updated
                    </span>
                    <span className="block font-sans text-xs leading-tight text-muted-400">
                      {invoice.lastUpdated}
                    </span>
                  </div>
                </div>
                <div className="flex">
                  <ButtonLink
                    href="/content-invoice"
                    size="sm"
                    className="!min-w-[60px] !rounded-e-none"
                  >
                    View
                  </ButtonLink>
                  <Button size="sm" className="!min-w-[60px] !rounded-s-none">
                    Edit
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvoicesGrid;
