import React, { type FC } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { Droppable } from 'react-beautiful-dnd';
import { slugify } from '@/utils/strings';

import KanbanBox from './KanbanBox';
import type { KanbanItem } from '@/types';

interface BoardColumnProps {
  name: string;
  items: KanbanItem[];
}
const BoardColumn: FC<BoardColumnProps> = ({ name, items }) => {
  return (
    <div className="mx-1 min-w-[320px]">
      <div className="w-full py-2 pe-2">
        <div className="flex items-center">
          <div className="flex items-baseline font-sans">
            <div className="text-base font-medium text-muted-800 dark:text-muted-100">
              {name}
            </div>
            <div className="px-1.5">
              <span className="block text-base font-normal text-primary-500">
                {items.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="me-4 ms-auto flex h-6 w-6 items-center justify-center rounded-full bg-primary-500/20 text-primary-500 transition-colors duration-300 hover:bg-primary-500 hover:text-white"
          >
            <Icon icon="lucide:plus" className="h-3 w-3" />
          </button>
        </div>
        <Droppable droppableId={slugify(name)}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="slimscroll flex max-h-[calc(100vh_-_125px)] flex-col gap-4 overflow-y-auto overflow-x-hidden pb-2 pt-4"
            >
              {items.length === 0 ? (
                <div className="pointer-events-none select-none py-5">
                  <Image
                    className="mx-auto block max-w-[200px]"
                    src="/img/illustrations/kanban-placeholder.svg"
                    width={200}
                    height={156}
                    alt=""
                  />
                  <div className="py-2.5">
                    <h3 className="text-center font-sans text-base font-normal text-muted-800 dark:text-muted-100">
                      No Deals
                    </h3>
                    <p className="mx-auto max-w-[250px] text-center text-sm text-muted-400">
                      Nothing in here yet. Create a deal or drag an exiting one
                      in here.
                    </p>
                  </div>
                </div>
              ) : (
                items.map((kanbanItem, index) => (
                  <KanbanBox key={index} item={kanbanItem} index={index} />
                ))
              )}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  );
};

export default BoardColumn;
