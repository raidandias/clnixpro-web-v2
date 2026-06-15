import React from 'react';
import Image from 'next/image';

import ButtonLink from '../elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';

import { bestellers } from '@/data/sales';

const BestSellersTable = () => {
  return (
    <div className="w-full">
      <Card shape="smooth" color="contrast" className="overflow-x-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
            Best Selling
          </h3>
          <ButtonLink href="/content-projects" size="sm">
            View All
          </ButtonLink>
        </div>
        <Table className="font-sans">
          <thead>
            <tr>
              <TH className="min-w-[180px]">Product</TH>
              <TH>Price</TH>
              <TH>Orders</TH>
              <TH>Stock</TH>
              <TH>Total</TH>
            </tr>
          </thead>
          <tbody>
            {bestellers.slice(0, 5).map((bestseller, index) => (
              <tr key={index}>
                <TD className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  <div className="flex items-center gap-3">
                    <Image
                      className="h-12 w-12"
                      src={bestseller.product.image}
                      width={40}
                      height={40}
                      alt=""
                    />
                    <div className="font-sans">
                      <p className="line-clamp-1 leading-tight text-muted-800 dark:text-muted-100">
                        {bestseller.product.name}
                      </p>
                      <span className="text-xs text-muted-400">
                        by {bestseller.seller}
                      </span>
                    </div>
                  </div>
                </TD>
                <TD className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  ${bestseller.product.price.toLocaleString('en-US')}
                </TD>
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
                  {bestseller.product.orders.toLocaleString('en-US')}
                </TD>
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
                  {bestseller.product.stock.toLocaleString('en-US')}
                </TD>
                <TD className="text-sm font-semibold text-muted-800 dark:text-muted-100">
                  ${bestseller.total.toLocaleString('en-US')}
                </TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default BestSellersTable;
