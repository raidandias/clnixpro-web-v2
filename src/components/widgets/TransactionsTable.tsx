import React from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';
import { transactions } from '@/data/transactions';
import ButtonLink from '../elements/base/button-link/ButtonLink';

const TransactionsTable = () => {
  const getTagColor = (
    statusText: 'In progress' | 'Complete' | 'Has issues' | 'Cancelled',
  ): 'primary' | 'success' | 'danger' | undefined => {
    switch (statusText) {
      case 'In progress':
        return 'primary';
        break;
      case 'Complete':
        return 'success';
        break;
      case 'Has issues':
        return 'danger';
        break;
      default:
        return undefined;
    }
  };
  return (
    <div className="w-full">
      <Card shape="smooth" color="contrast" className="overflow-x-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
            Recent Transactions
          </h3>
          <ButtonLink href="#" size="sm">
            View All
          </ButtonLink>
        </div>
        <Table>
          <thead>
            <tr>
              <TH className="min-w-[180px]">Customer</TH>
              <TH className="min-w-[100px]">Amount</TH>
              <TH className="min-w-[130px]">Date</TH>
              <TH>Method</TH>
              <TH>Status</TH>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, index) => (
              <tr key={index}>
                <TD>
                  <a className="flex items-center gap-2">
                    <Avatar
                      size="xxs"
                      src={transaction.customer.avatar}
                      alt="customer image"
                    />
                    <div className="font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                      <span>{transaction.customer.name}</span>
                    </div>
                  </a>
                </TD>
                <TD className="text-sm font-semibold text-muted-800 dark:text-muted-100">
                  ${transaction.amount.toFixed(2)}
                </TD>
                <TD className="text-sm font-medium text-muted-400 dark:text-muted-500">
                  {transaction.date}
                </TD>
                <TD className="text-sm font-medium text-muted-400 dark:text-muted-500">
                  {transaction.paymentMethod}
                </TD>
                <TD>
                  <Tag
                    color={getTagColor(transaction.progress.statusText)}
                    shape="full"
                    variant="pastel"
                    className="scale-90"
                  >
                    {transaction.progress.statusText}
                  </Tag>
                </TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default TransactionsTable;
