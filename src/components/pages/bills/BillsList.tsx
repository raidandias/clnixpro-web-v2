import React from 'react';
import Image from 'next/image';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import Tag from '@/components/elements/base/tag/Tag';

import { bills } from '@/data/bills';

const BillsList = () => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
      {bills.map((bill, index) => (
        <Card
          key={index}
          shape="smooth"
          color="contrast"
          className="flex flex-col items-center p-6 lg:flex-row"
        >
          <div className="flex w-full flex-col items-center justify-center gap-4 lg:w-auto lg:flex-row lg:justify-start">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800">
              <Image
                src={bill.logo}
                height={64}
                width={64}
                alt="company logo"
              />
            </div>
            <div className="text-center lg:text-start">
              <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                {bill.id}
              </h4>
              <p className="font-sans text-xs text-muted-400">
                {bill.company} | Updated {bill.updated}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:ms-auto lg:flex-row">
            <div className="my-4 text-center lg:my-0 lg:me-8 lg:text-start">
              <span className="block text-xs uppercase leading-snug text-muted-400">
                Amount
              </span>
              <span className="block whitespace-nowrap text-lg font-medium leading-snug text-muted-800 dark:text-muted-100">
                ${bill.amount.toFixed(2)}
              </span>
            </div>
            <div className="px-8">
              <Tag
                variant="pastel"
                color={
                  {
                    Approved: 'info',
                    Paid: 'success',
                    Pending: 'default',
                  }[bill.status] as 'info' | 'success' | 'default'
                }
                shape="full"
                className="w-20"
              >
                {bill.status}
              </Tag>
            </div>
            <div className="my-6 flex min-w-[120px] items-center justify-center gap-3 lg:my-0 lg:me-8 lg:justify-end">
              <div className="flex items-center">
                {bill.avatars.slice(0, 3).map((userAvatar, i) => (
                  <Avatar
                    key={i}
                    size="xs"
                    src={userAvatar}
                    overlaps
                    alt="user photo"
                  />
                ))}

                {bill.avatars.length > 3 && (
                  <Avatar
                    size="xs"
                    overlaps
                    text={`+${bill.avatars.length - 3}`}
                  />
                )}
              </div>
            </div>
            <div className="flex items-center">
              <Button className="!min-w-[80px] !rounded-e-none">View</Button>
              <Button className="!rounded-bs-none !min-w-[80px] !rounded-s-none">
                Edit
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default BillsList;
