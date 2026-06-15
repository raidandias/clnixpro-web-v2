import React, { useState } from 'react';
import Image from 'next/image';

import Button from '@/components/elements/base/button/Button';
import TimelineItem from './TimelineItem';

const ALL_TAB = 'all-tab';
const NOTES_TAB = 'notes-tab';
const FILES_TAB = 'files-tab';
const ACTIVITIES_TAB = 'activities-tab';

const TabbedTimeline = () => {
  const [activeActionTab, setActiveActionTab] = useState(ALL_TAB);

  return (
    <div className="relative">
      <div className="mb-6 flex items-stretch justify-between overflow-x-auto overflow-y-hidden whitespace-nowrap">
        <ul className="flex w-full items-center justify-center ">
          <li
            className="block cursor-pointer "
            onClick={() => setActiveActionTab(ALL_TAB)}
          >
            <button
              className={`flex items-center justify-center border-b-[3px] px-4 py-2 ${
                activeActionTab === ALL_TAB
                  ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                  : 'border-transparent text-muted-400'
              } `}
            >
              All
            </button>
          </li>
          <li
            className="block cursor-pointer "
            onClick={() => setActiveActionTab(ACTIVITIES_TAB)}
          >
            <button
              className={`flex items-center justify-center border-b-[3px] px-4 py-2 ${
                activeActionTab === ACTIVITIES_TAB
                  ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                  : 'border-transparent text-muted-400'
              } `}
            >
              Activity
            </button>
          </li>
          <li
            className="block cursor-pointer "
            onClick={() => setActiveActionTab(NOTES_TAB)}
          >
            <button
              className={`flex items-center justify-center border-b-[3px] px-4 py-2 ${
                activeActionTab === NOTES_TAB
                  ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                  : 'border-transparent text-muted-400'
              } `}
            >
              Notes
            </button>
          </li>
          <li
            className="block cursor-pointer "
            onClick={() => setActiveActionTab(FILES_TAB)}
          >
            <button
              className={`flex items-center justify-center border-b-[3px] px-4 py-2 ${
                activeActionTab === FILES_TAB
                  ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                  : 'border-transparent text-muted-400'
              } `}
            >
              Files
            </button>
          </li>
        </ul>
      </div>

      {activeActionTab === ALL_TAB && (
        <div className="relative">
          <div>
            <ul className="flex flex-col">
              <TimelineItem icon="ph-timer-duotone">
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Contact reached
                  </h3>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <span className="block text-xs text-muted-400">
                        A contact has been reached, messages exchanged
                      </span>
                    </div>
                  </div>
                  <div className="meta-list mt-3 flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/10.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        5 hours ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>

              <TimelineItem
                icon="ph:paperclip-duotone"
                attachment={{
                  image: '/img/icons/ms/pdf.svg',
                  title: 'business_contract.pdf',
                  uploadTime: 'Uploaded Yesterday',
                }}
              />
              <TimelineItem icon="ph:notepad-duotone" isHightlighted>
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Note
                  </h3>
                  <p className="block max-w-[540px] pb-3 pt-1 text-xs text-muted-400">
                    We should really consider the new products we saw. Should
                    create a meeting involving Dan and others.
                  </p>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/24.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        Yesterday
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>

              <TimelineItem
                icon="ph:paperclip-duotone"
                attachment={{
                  image: '/img/icons/ms/powerpoint.svg',
                  title: 'concept-presentation.pptx',
                  uploadTime: 'Uploaded Yesterday',
                }}
              />

              <TimelineItem
                icon="ph:paperclip-duotone"
                attachment={{
                  image: '/img/icons/ms/word.svg',
                  title: 'project-requirements.docx',
                  uploadTime: 'Uploaded Yesterday',
                }}
              />

              <TimelineItem icon="ph:notepad-duotone" isHightlighted>
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Note
                  </h3>
                  <p className="block max-w-[540px] pb-3 pt-1 text-xs text-muted-400">
                    Call the CEO back to discuss potential opportunities.
                  </p>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/11.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        2 days ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>
            </ul>
          </div>

          <div className="my-10 text-center">
            <Button color="default">Load More</Button>
          </div>
        </div>
      )}

      {activeActionTab === ACTIVITIES_TAB && (
        <div className="relative">
          <div>
            <ul className="flex flex-col ">
              <TimelineItem icon="ph:timer-duotone">
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    New event scheduled
                  </h3>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <span className="block text-xs text-muted-400">
                        A new event has been scheduled
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/25.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        4 hours ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>

              <TimelineItem icon="ph:timer-duotone">
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Contact reached
                  </h3>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <span className="block text-xs text-muted-400">
                        A contact has been reached, messages exchanged
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/10.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        5 hours ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>

              <TimelineItem icon="ph:coins-duotone">
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Amount changed
                  </h3>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <span className="block text-xs text-muted-400">
                        Amount has been changed to $8,500
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center">
                    <div className="flex items-center gap-2">
                      {' '}
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/2.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        8 hours ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>

              <TimelineItem icon="ph:pencil-duotone">
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Updated details
                  </h3>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <span className="block text-xs text-muted-400">
                        Deal details have been updated
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/16.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        1 day ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>

              <TimelineItem icon="ph:users-three-duotone">
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Prospect
                  </h3>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <span className="block text-xs text-muted-400">
                        The deal has been qualified as a prospect
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/23.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        2 days ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>
            </ul>
          </div>
        </div>
      )}

      {activeActionTab === NOTES_TAB && (
        <div className="relative">
          <div>
            <ul className="flex flex-col">
              <TimelineItem icon="ph:notepad-duotone" isHightlighted>
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Note
                  </h3>
                  <p className="block max-w-[540px] pb-3 pt-1 text-xs text-muted-400">
                    Call the CEO back to discuss potential opportunities.
                  </p>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/24.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        2 days ago
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>
              <TimelineItem icon="ph:notepad-duotone" isHightlighted>
                <div className="p-6">
                  <h3 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    Note
                  </h3>
                  <p className="block max-w-[540px] pb-3 pt-1 text-xs text-muted-400">
                    We should really consider the new products we saw. Should
                    create a meeting involving Dan and others.
                  </p>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        height={26}
                        width={26}
                        className="rounded-full"
                        src="/img/avatars/2.svg"
                        alt="user photo"
                      />
                      <span className="block text-xs text-muted-400">
                        Yesterday
                      </span>
                    </div>
                  </div>
                </div>
              </TimelineItem>
            </ul>
          </div>
        </div>
      )}

      {activeActionTab === FILES_TAB && (
        <div className="relative">
          <div>
            <ul className="flex flex-col">
              <TimelineItem
                imageIcon="/img/avatars/2.svg"
                attachment={{
                  image: '/img/icons/ms/pdf.svg',
                  title: 'business_contract.pdf',
                  uploadTime: 'Uploaded Yesterday',
                }}
              />
              <TimelineItem
                imageIcon="/img/avatars/25.svg"
                attachment={{
                  image: '/img/icons/ms/powerpoint.svg',
                  title: 'concept-presentation.pptx',
                  uploadTime: 'Uploaded 2 days ago',
                }}
              />

              <TimelineItem
                imageIcon="/img/avatars/10.svg"
                attachment={{
                  image: '/img/icons/ms/word.svg',
                  title: 'project-requirements.docx',
                  uploadTime: 'Uploaded 3 days ago',
                }}
              />

              <TimelineItem
                imageIcon="/img/avatars/24.svg"
                attachment={{
                  image: '/img/icons/ms/excel.svg',
                  title: 'project-budget.docx',
                  uploadTime: 'Uploaded 3 days ago',
                }}
              />
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default TabbedTimeline;
