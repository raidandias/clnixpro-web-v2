import React from 'react';
import Image from 'next/image';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import AdvancedToggleSwitch from '@/components/elements/form/toggle-switch-advanced/AdvancedToggleSwitch';

import { boards } from '@/data/segments';

const Segments = () => {
  return (
    <Layout title="Segments" color="muted">
      <main className="pt-5">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {boards.map((board, index) => (
            <Card
              key={index}
              shape="smooth"
              color="contrast"
              className="relative text-center"
            >
              <div className="p-10">
                <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                  {board.title}
                </h3>
                <div className="my-4">
                  <Image
                    height={60}
                    width={60}
                    className="mx-auto rounded-full bg-muted-100 dark:bg-muted-800"
                    src={board.icon}
                    alt="Company logo"
                  />
                </div>
                <h4 className="font-sans text-sm text-muted-400">
                  {board.summary}
                </h4>
                <div className="mt-8 flex items-center justify-between">
                  <AdvancedToggleSwitch className="mx-auto" />
                  <div className="flex w-1/2 items-center justify-center">
                    <div className="flex items-center">
                      {board.assignees.slice(0, 3).map((avatar, i) => (
                        <Avatar
                          key={index}
                          overlaps
                          size="xs"
                          src={avatar}
                          alt="user photo"
                        />
                      ))}

                      {board.assignees.length > 3 && (
                        <Avatar
                          overlaps
                          size="xs"
                          text={`+${board.assignees.length - 3}`}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 border-t border-muted-200 dark:border-muted-800">
                <div className="flex h-20 items-center justify-center border-r border-muted-200 dark:border-muted-800">
                  <div>
                    <span className="block font-sans text-base font-normal text-muted-800 before:content-['$'] dark:text-muted-100">
                      {board.deals.won}
                    </span>
                    <span className="text-sm text-muted-400">won deals</span>
                  </div>
                </div>
                <div className="flex h-20 items-center justify-center">
                  <div>
                    <span className="block font-sans text-base font-normal text-muted-800 before:content-['$'] dark:text-muted-100">
                      {board.deals.lost}
                    </span>
                    <span className="text-sm text-muted-400">lost deals</span>
                  </div>
                </div>
              </div>

              <DropdownAction
                orientation="end"
                className="!absolute !end-4 !top-4 !text-start"
              >
                <ActionItem
                  icon="ph:projector-screen-duotone"
                  text="Open Board"
                  subtext="Open this kanban board"
                />
                <ActionItem
                  icon="ph:pencil-duotone"
                  text="Edit"
                  subtext="Edit board details"
                />

                <ActionItem
                  icon="ph:bell-simple-duotone"
                  text="Notifications"
                  subtext="Manage notifications"
                />

                <ActionItem
                  icon="ph:trash-duotone"
                  text="Delete"
                  subtext="Delete this board"
                />
              </DropdownAction>
            </Card>
          ))}
        </div>
      </main>
    </Layout>
  );
};

export default Segments;
