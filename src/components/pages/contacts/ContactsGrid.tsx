import React from 'react';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';

import { contacts } from '@/data/contacts';

const ContactsGrid = () => {
  return (
    <div className="relative">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact, index) => (
          <div key={index} className="relative">
            <Card
              shape="smooth"
              color="contrast"
              shadow="hover"
              className="group relative px-4 py-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar size="sm" src={contact.img} alt="user photo" />
                  <div className="font-sans">
                    <h4 className="text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                      {contact.name}
                    </h4>
                    <p className="text-xs text-muted-400">{contact.email}</p>
                  </div>
                </div>
                <div className="relative me-2 text-end text-base font-medium text-muted-800 transition-opacity duration-300 dark:text-muted-100">
                  <span className="block text-[0.65rem] uppercase leading-none text-muted-400 group-hover:opacity-0">
                    Earnings
                  </span>
                  <span className="group-hover:opacity-0">
                    ${contact.earnings.toFixed(2)}
                  </span>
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
                    className="!absolute !-end-4 !top-0.5 w-20 translate-y-1 scale-[.8] uppercase opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {contact.status}
                  </Tag>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:hover:bg-muted-800"
                  >
                    <Icon icon="lucide:edit-3" height={16} width={16} />
                  </button>
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:hover:bg-muted-800"
                  >
                    <Icon icon="lucide:message-circle" height={16} width={16} />
                  </button>
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-primary-500 dark:hover:bg-muted-800"
                  >
                    <Icon icon="lucide:mail" height={16} width={16} />
                  </button>
                </div>
                <div className="relative">
                  <ButtonLink href="/content-contact" size="sm">
                    Details
                  </ButtonLink>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactsGrid;
