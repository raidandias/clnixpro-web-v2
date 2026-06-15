import React from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';

import { topSellers } from '@/data/sales';

const TopSellersTable = () => {
  return (
    <div className="w-full">
      <Card shape="smooth" color="contrast" className="overflow-x-auto p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
            Top Sellers
          </h3>
          <ButtonLink href="/content-projects" size="sm">
            View All
          </ButtonLink>
        </div>
        <p className="mb-5 font-sans text-sm text-muted-500 dark:text-muted-400">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ipse Epicurus
          fortasse redderet, ut Sextus Peducaeus, Sex.
        </p>
        <Table className="font-sans">
          <thead>
            <tr>
              <TH className="min-w-[180px]">Company</TH>
              <TH>Orders</TH>
              <TH>Growth</TH>
              <TH>Total</TH>
            </tr>
          </thead>
          <tbody>
            {topSellers.slice(0, 5).map((topSeller, index) => (
              <tr key={index}>
                <TD className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  <div className="flex items-center gap-3">
                    <Avatar src={topSeller.company.logo} size="xxs" />
                    <div className="font-sans">
                      <p className="leading-tight text-muted-800 dark:text-muted-100">
                        {topSeller.company.name}
                      </p>
                      <span className="text-xs text-muted-400">
                        {topSeller.company.purpose}
                      </span>
                    </div>
                  </div>
                </TD>
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
                  {topSeller.company.orders.toLocaleString('en-US')}
                </TD>
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
                  <Tag>
                    {topSeller.growth < 0 ? '+' : '-'}
                    {topSeller.growth}
                  </Tag>
                </TD>
                <TD className="text-sm font-semibold text-muted-800 dark:text-muted-100">
                  ${topSeller.total.toLocaleString('en-US')}
                </TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default TopSellersTable;
