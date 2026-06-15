import React from 'react';
import Image from 'next/image';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import Tag from '@/components/elements/base/tag/Tag';

import { bills } from '@/data/bills';

const BillsGrid = () => {
  return (
    <div id="bills-grid">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {bills.map((bill, index) => (
          <div key={index} className="relative">
            <Card shape="smooth" color="contrast" className="group px-5 py-6">
              <div className="mb-8 flex justify-between">
                <div className="flex items-center gap-4">
                  <div className="company-logo flex h-11 w-11 items-center justify-center rounded-full border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800">
                    <Image
                      src={bill.logo}
                      height={40}
                      width={40}
                      alt="company logo"
                    />
                  </div>
                  <div className="relative">
                    <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                      {bill.id}
                    </h4>
                    <p className="font-sans text-xs text-muted-400">
                      Updated {bill.updated}
                    </p>
                  </div>
                </div>
                <div className="relative text-end text-base font-medium text-muted-800 transition-opacity duration-300 dark:text-muted-100">
                  <span className="group-hover:opacity-0">
                    ${bill.amount.toFixed(2)}
                  </span>

                  <Tag
                    variant="pastel"
                    color={
                      {
                        Approved: 'info',
                        Paid: 'success',
                        Pending: 'default',
                      }[bill.status] as 'info' | 'success' | 'default'
                    }
                    className={`!absolute !end-0 !top-0 w-20 translate-y-1 !px-[1.5em] uppercase opacity-0 group-hover:translate-y-0 group-hover:opacity-100`}
                  >
                    {bill.status}
                  </Tag>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {bill.avatars.slice(0, 2).map((avatar, i) => (
                    <Avatar key={i} size="xxs" src={avatar} alt="user photo" />
                  ))}

                  {bill.avatars.length > 2 && (
                    <Avatar size="xxs" text={`+${bill.avatars.length - 2}`} />
                  )}
                </div>
                <div className="flex">
                  <Button className="!h-9 !min-w-[56px] !rounded-e-none !text-xs">
                    Edit
                  </Button>
                  <Button className="!h-9 !min-w-[56px] !rounded-s-none !text-xs">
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

export default BillsGrid;
