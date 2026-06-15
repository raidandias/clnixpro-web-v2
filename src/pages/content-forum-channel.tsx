import React from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import TopicCard from '@/components/pages/forum/TopicCard';

import {
  newTopics,
  pinnedTopics,
  unreadTopics,
  viewedTopics,
} from '@/data/topics';

const ForumChannel = () => {
  return (
    <Layout title="Forum Channel" color="muted">
      <main id="forum-channel">
        <div className="mx-auto w-full">
          <div className="mb-6 flex flex-col items-center justify-between gap-y-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Link
                href="/content-forum-index"
                className="text-muted-800 underline-offset-4 transition-colors duration-300 hover:text-primary-500 hover:underline dark:text-muted-100 dark:hover:text-primary-500"
              >
                <h2 className="font-sans text-xl font-light leading-tight">
                  Home
                </h2>
              </Link>
              <span className="text-xl">/</span>
              <h2 className="font-sans text-xl font-light leading-tight text-muted-800 dark:text-muted-100">
                Announcements
              </h2>
            </div>

            <Button
              variant="solid"
              color="default"
              className="w-full md:w-auto"
            >
              <Icon icon="lucide:plus" />
              <span>New Topic</span>
            </Button>
          </div>
          <div className="mt-5 rounded-lg border border-muted-200 bg-muted-100 p-2.5 dark:border-muted-800 dark:bg-muted-950">
            <div className="relative rounded-md border border-muted-200 bg-white p-2.5 dark:border-muted-800 dark:bg-muted-900/60 md:p-5 ">
              <div className="mb-4 flex items-center">
                <h3 className="font-sans text-lg font-light text-muted-400">
                  49 Topics
                </h3>

                <DropdownAction orientation="end" className="ms-auto">
                  <ActionItem
                    icon="ph:note-duotone"
                    text="View Topic"
                    subtext="Open this topic"
                  />
                  <ActionItem
                    icon="ph:pencil-duotone"
                    text="Edit"
                    subtext="Edit this topic"
                  />
                  <ActionItem
                    icon="ph:lock-duotone"
                    text="Lock"
                    subtext="Lock this topic"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Delete"
                    subtext="Delete this topic"
                  />
                </DropdownAction>
              </div>

              <div className="channel-moderators flex items-center gap-3 py-2">
                <div className="avatars flex items-center  ">
                  <Avatar
                    overlaps
                    size="sm"
                    src="/img/avatars/25.svg"
                    alt="user photo"
                  />

                  <Avatar
                    overlaps
                    size="sm"
                    src="/img/avatars/22.svg"
                    alt="user photo"
                  />

                  <Avatar
                    overlaps
                    size="sm"
                    src="/img/avatars/10.svg"
                    alt="user photo"
                  />
                </div>
                <div className="relative font-sans">
                  <span className="block text-base text-muted-800 dark:text-muted-100">
                    <a>Melany</a> and 2 more
                  </span>
                  <span className="block text-sm text-muted-400">
                    are moderating this channel
                  </span>
                </div>
              </div>
              <div className="topic-list my-5 flex flex-col gap-2">
                {pinnedTopics.map((topic, index) => (
                  <TopicCard key={index} topic={topic} />
                ))}

                <div className="my-5">
                  <div className="flex items-center text-xs font-normal uppercase text-muted-400 before:mx-4 before:h-px before:flex-1 before:bg-muted-200 before:content-[''] after:mx-4 after:h-px after:flex-1 after:bg-muted-200 after:content-[''] dark:before:bg-muted-800 dark:after:bg-muted-800">
                    Unread
                  </div>
                </div>
                {unreadTopics.map((topic, index) => (
                  <TopicCard key={index} topic={topic} />
                ))}

                <div className="my-5 ">
                  <div className="flex items-center text-xs font-normal uppercase text-muted-400 before:mx-4 before:h-px before:flex-1 before:bg-muted-200 before:content-[''] after:mx-4 after:h-px after:flex-1 after:bg-muted-200 after:content-[''] dark:before:bg-muted-800 dark:after:bg-muted-800">
                    New ({newTopics.length})
                  </div>
                </div>
                {newTopics.map((topic, index) => (
                  <TopicCard key={index} topic={topic} />
                ))}

                <div className="my-5 ">
                  <div className="flex items-center text-xs font-normal uppercase text-muted-400 before:mx-4 before:h-px before:flex-1 before:bg-muted-200 before:content-[''] after:mx-4 after:h-px after:flex-1 after:bg-muted-200 after:content-[''] dark:before:bg-muted-800 dark:after:bg-muted-800">
                    Viewed
                  </div>
                </div>
                {viewedTopics.map((topic, index) => (
                  <TopicCard key={index} topic={topic} />
                ))}
              </div>
              <ul className="flex list-none items-center justify-center gap-2.5">
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <Icon icon="lucide:arrow-left" className="h-4 w-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-500 bg-primary-500 p-0 text-white transition-colors duration-300"
                  >
                    <span className="font-sans text-xs">1</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <span className="font-sans text-xs">2</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <span className="font-sans text-xs">...</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ForumChannel;
