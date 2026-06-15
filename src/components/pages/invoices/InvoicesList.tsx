import React from 'react';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Tag from '@/components/elements/base/tag/Tag';

import { invoices } from '@/data/invoice';

const InvoicesList = () => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1 lg:gap-4">
      {invoices.map((invoice, index) => (
        <Card
          key={index}
          shape="smooth"
          color="contrast"
          className="flex flex-col items-center p-6 lg:flex-row"
        >
          <div className="flex w-full flex-row items-center justify-center gap-2 lg:w-auto lg:justify-start">
            <div className="flex shrink-0 items-center justify-center">
              <Icon
                className="h-6 w-6 text-primary-500"
                icon="ph:note-duotone"
              />
            </div>
            <div className="max-w-[160px] text-start font-sans">
              <h4 className="text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                {invoice.id}
              </h4>
              <p className="text-xs text-muted-400">
                Created {invoice.created}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:ms-auto lg:flex-row">
            <div className="my-4 text-center lg:my-0 lg:me-8 lg:text-start">
              <span className="block text-xs uppercase leading-tight text-muted-400">
                Amount
              </span>
              <span className="block whitespace-nowrap text-lg font-semibold leading-tight text-muted-800 before:relative before:-top-[5px] before:text-[70%] before:transition-opacity before:duration-300 before:content-['$'] dark:text-muted-100">
                {invoice.amount.toFixed(2)}
              </span>
            </div>
            <div className="px-8">
              <Tag
                variant="pastel"
                color={
                  { Paid: 'success', Pending: 'info' }[invoice.status] as
                    | 'info'
                    | 'success'
                }
                className={`w-20`}
              >
                {invoice.status}
              </Tag>
            </div>
            <div className="my-6 flex min-w-[140px] items-center justify-center gap-3 lg:my-0 lg:me-8 lg:justify-end">
              <Avatar size="xxs" src={invoice.user} alt="user photo" />

              <div className="relative font-sans">
                <span className="block text-xs font-medium leading-tight text-muted-800 dark:text-muted-100">
                  Last updated
                </span>
                <span className="block text-xs text-muted-400">
                  {invoice.lastUpdated}
                </span>
              </div>
            </div>
            <div className="flex items-center">
              <ButtonLink
                href="/content-invoice"
                className="!min-w-[80px] !rounded-e-none"
              >
                View
              </ButtonLink>
              <Button className="!min-w-[80px] !rounded-s-none">Edit</Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default InvoicesList;
