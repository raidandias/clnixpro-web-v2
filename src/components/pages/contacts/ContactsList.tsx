import React from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';

import { contacts } from '@/data/contacts';

const ContactsList = () => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1">
      {contacts.map((contact, index) => (
        <Card
          key={index}
          shape="smooth"
          color="contrast"
          shadow="hover"
          className="flex flex-col items-center p-6 lg:flex-row"
        >
          <div className="contact flex w-full flex-row items-center justify-center gap-2 lg:justify-start">
            <Avatar size="sm" src={contact.img} />
            <div className="text-start font-sans">
              <h4 className="text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                {contact.name}
              </h4>
              <p className="font-sans text-xs text-muted-400">{contact.job}</p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:ms-auto lg:flex-row">
            <div className="my-4 text-center lg:my-0 lg:me-8 lg:text-start">
              <span className="block text-xs uppercase leading-snug text-muted-400">
                Earnings
              </span>
              <span className="block whitespace-nowrap text-[1.1rem] font-medium leading-snug text-muted-800 dark:text-muted-100">
                ${contact.earnings.toFixed(2)}
              </span>
            </div>
            <div className="status px-8">
              <Tag
                color={
                  {
                    Working: 'info',
                    Available: 'success',
                    Off: 'default',
                  }[contact.status] as 'info' | 'success' | 'default'
                }
                shape="full"
                variant="pastel"
                className="w-20"
              >
                {contact.status}
              </Tag>
            </div>
            <div className="my-6 flex min-w-[164px] items-center justify-center gap-3 lg:my-0 lg:me-8 lg:justify-end">
              <Avatar size="xxs" src={contact.reviewedBy.image} />
              <div className="relative font-sans">
                <span className="block text-xs font-normal text-muted-400">
                  Last reviewed by
                </span>
                <span className="block text-xs text-muted-800 dark:text-muted-100">
                  {contact.reviewedBy.name}
                </span>
              </div>
            </div>
            <div className="flex items-center">
              <Button size="sm" className="!min-w-[60px] !rounded-e-none">
                View
              </Button>
              <Button
                size="sm"
                className="!rounded-bs-none !rounded-ts-none !min-w-[60px]"
              >
                Edit
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ContactsList;
