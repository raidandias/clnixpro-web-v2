import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { useMailboxContext } from '@/context/MailboxContext';

import Button from '@/components/elements/base/button/Button';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import { contacts } from '@/data/mailInbox';

const MailSidebar = () => {
  const { isMobileActive, toggleMobileSidebar } = useMailboxContext();
  return (
    <div
      className={`absolute top-0 z-10 h-full w-full border-r border-muted-200 bg-white transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 sm:w-[300px] md:start-0 md:-translate-x-full lg:w-1/4 lg:translate-x-0 ltablet:w-[32%] ltablet:translate-x-0 ${
        isMobileActive ? '!translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex h-[60px] w-full items-center justify-between border-b border-muted-200 px-5 dark:border-muted-800">
        <h2 className="ps-8 font-sans text-lg font-normal text-muted-800 dark:text-muted-100">
          Inbox
        </h2>
        <DropdownAction orientation="end" className="hidden lg:block">
          <ActionItem
            icon="ph:toggle-left-duotone"
            text="Switch Account"
            subtext="Change inbox account"
          />
          <ActionItem
            icon="ph:paperclip-duotone"
            text="Attachments"
            subtext="View all attachments"
          />
          <ActionItem
            icon="ph:users-three-duotone"
            text="Contacts"
            subtext="View all contacts"
          />
        </DropdownAction>
        <button
          onClick={toggleMobileSidebar}
          className="flex h-9 w-9 items-center justify-center text-muted-400 transition-all duration-300 lg:hidden"
        >
          <Icon icon="lucide:x" className="h-4 w-4" />
        </button>
      </div>
      <div className="sidebar-inner relative h-[calc(100%-60px)] w-full">
        <div className="inner-menu absolute start-0 top-0 w-full p-5 !ps-12">
          <Button
            variant="solid"
            color="primary"
            shadow="primary"
            className="compose-button !h-12 w-full !text-base !leading-snug hover:!opacity-80"
          >
            Compose
          </Button>
          <div className="inbox-menu py-5">
            <ul>
              <li>
                <Link
                  href="#"
                  className="flex cursor-pointer items-center rounded-lg bg-primary-500/10 px-3 py-2 text-primary-500 transition-all duration-300"
                >
                  <Icon icon="ph:envelope-duotone" className="h-5 w-5" />
                  <span className="px-5 font-normal">Inbox</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="dark:hover:bg-mute-800 flex cursor-pointer items-center rounded-lg px-3 py-2 text-muted-400 transition-all duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:note-duotone" className="h-5 w-5" />
                  <span className="px-5 font-normal">Drafts</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="dark:hover:bg-mute-800 flex cursor-pointer items-center rounded-lg px-3 py-2 text-muted-400 transition-all duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:text-muted-100"
                >
                  <Icon
                    icon="ph:paper-plane-right-duotone"
                    className="h-5 w-5"
                  />
                  <span className="px-5 font-normal">Sent</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="dark:hover:bg-mute-800 flex cursor-pointer items-center rounded-lg px-3 py-2 text-muted-400 transition-all duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:trash-duotone" className="h-5 w-5" />
                  <span className="px-5 font-normal">Trash</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="dark:hover:bg-mute-800 flex cursor-pointer items-center rounded-lg px-3 py-2 text-muted-400 transition-all duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:warning-circle-duotone" className="h-5 w-5" />
                  <span className="px-5 font-normal">Spam</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="absolute bottom-0 start-0 h-[calc(100%-304px)] w-full overflow-y-auto border-t border-muted-200 !ps-10 dark:border-muted-800">
          <div className="flex h-[60px] items-center justify-between px-5">
            <h3 className="font-sans font-medium text-muted-800 dark:text-muted-100">
              Contacts
            </h3>
            <button
              type="button"
              className="search-button flex h-9 w-9 items-center justify-center text-lg"
            >
              <Icon
                icon="lucide:search"
                className="h-5 w-5 text-muted-300 transition-colors duration-300 hover:text-primary-500"
              />
            </button>
          </div>
          <div className="slimscroll relative top-0 -ms-3 flex h-[calc(100%-60px)] w-full flex-col gap-1 overflow-y-auto px-5">
            {contacts.map((contact, id) => (
              <div
                key={id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 leading-tight transition-all duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
              >
                <Image
                  height={32}
                  width={32}
                  className="h-8 w-8 rounded-full"
                  src={contact.avatar}
                  alt="user photo"
                />
                <div className="relative">
                  <span className="block text-sm font-medium text-muted-800 dark:text-muted-100">
                    {contact.name}
                  </span>
                  <span className="block text-xs text-muted-400">
                    {contact.email}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MailSidebar;
