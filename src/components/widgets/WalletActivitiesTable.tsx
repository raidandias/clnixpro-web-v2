import React from 'react';

import ButtonLink from '../elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';

import { walletActivities } from '@/data/cryptocurrency';

const WalletActivitiesTable = () => {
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
              <TH className="min-w-[110px]">Activity</TH>
              <TH>Amount</TH>
              <TH>Date</TH>
            </tr>
          </thead>
          <tbody>
            {walletActivities.slice(0, 5).map((activity, index) => (
              <tr key={index}>
                <TD className="whitespace-nowrap text-sm font-medium text-muted-800 dark:text-muted-100">
                  <div className="flex items-center gap-3">
                    <IconBox icon={activity.icon} size="xs" />
                    <div className="font-sans">
                      <p className="leading-tight text-muted-800 dark:text-muted-100">
                        {activity.name}
                      </p>
                      <p className="text-xs leading-tight text-muted-400">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                </TD>
                <TD className="whitespace-nowrap text-sm font-medium text-muted-500 dark:text-muted-400">
                  {activity.amount.toFixed(6)} {activity.currency}
                </TD>
                <TD className="whitespace-nowrap text-xs text-muted-500 dark:text-muted-400">
                  {activity.date}
                </TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default WalletActivitiesTable;
