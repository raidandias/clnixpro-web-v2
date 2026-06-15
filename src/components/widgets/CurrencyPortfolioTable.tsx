import React from 'react';
import { Icon } from '@iconify/react';

import ButtonLink from '../elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Progress from '@/components/elements/base/progress/Progress';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';

import { portfolioCurrencies } from '@/data/cryptocurrency';

const CurrencyPortofolioTable = () => {
  return (
    <div className="w-full">
      <Card shape="smooth" color="contrast" className="overflow-x-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
            Portfolio
          </h3>
          <ButtonLink href="#" size="sm">
            View All
          </ButtonLink>
        </div>
        <Table className="font-sans">
          <thead>
            <tr>
              <TH className="min-w-[110px]">Currency</TH>
              <TH>Progress</TH>
              <TH>Amount</TH>
              <TH>Value</TH>
            </tr>
          </thead>
          <tbody>
            {portfolioCurrencies.slice(0, 5).map((currency, index) => (
              <tr key={index}>
                <TD className="whitespace-nowrap text-sm font-medium text-muted-800 dark:text-muted-100">
                  <div className="flex items-center gap-3">
                    <Icon icon={currency.icon} className="h-8 w-8" />
                    <div className="font-sans">
                      <p className="leading-tight text-muted-800 dark:text-muted-100">
                        {currency.name}
                      </p>
                    </div>
                  </div>
                </TD>
                <TD className="whitespace-nowrap text-sm font-medium text-muted-500 dark:text-muted-400">
                  <div className="flex items-center justify-between gap-3">
                    <span>{currency.progress}%</span>
                    <Progress value={currency.progress} size="xs" />
                  </div>
                </TD>
                <TD className="whitespace-nowrap text-sm font-medium text-muted-500 dark:text-muted-400">
                  {currency.amount.toLocaleString('en-US')}{' '}
                  {currency.abreviation}
                </TD>
                <TD className="text-sm font-semibold text-muted-800 dark:text-muted-100">
                  ${currency.balance.toLocaleString('en-US')}
                </TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default CurrencyPortofolioTable;
