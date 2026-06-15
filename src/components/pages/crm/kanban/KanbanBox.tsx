import React, { type FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Draggable } from 'react-beautiful-dnd';

import Avatar from '@/components/elements/base/avatar/Avatar';
import type { KanbanItem } from '@/types';

interface KanbanBoxProps {
  item: KanbanItem;
  index: number;
}

const KanbanBox: FC<KanbanBoxProps> = ({ item, index }) => {
  return (
    <Draggable key={item.id} index={index} draggableId={item.id}>
      {(provided, snapshot) => (
        <div
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          ref={provided.innerRef}
          className="relative me-4 cursor-grab rounded-lg border border-muted-200 bg-white p-4 transition-all duration-300 hover:shadow-lg hover:shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:hover:shadow-muted-800/20"
        >
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/content-crm-deal"
              className="font-sans leading-tight text-muted-800 transition-colors duration-300 hover:text-primary-500 dark:text-muted-100 dark:hover:text-primary-500"
            >
              <div className="line-clamp-1 max-w-[180px] whitespace-nowrap text-sm font-normal">
                {item.title}
              </div>
              <div className="time text-xs text-muted-400">{item.time}</div>
            </Link>
            <Image
              height={40}
              width={40}
              src={item.logo}
              alt="Company logo"
              className="rounded-full bg-muted-100 dark:bg-muted-800"
            />
          </div>

          <div className="flex items-center">
            <div className="flex items-center">
              {item.avatars.slice(0, 3).map((avatar, index) => (
                <Avatar
                  key={index}
                  overlaps
                  size="xxs"
                  src={avatar}
                  alt="user photo"
                />
              ))}

              {item.avatars.length > 3 && (
                <Avatar
                  overlaps
                  size="xxs"
                  text={`+${item.avatars.length - 3}`}
                />
              )}
            </div>
            <div className="ms-auto text-base font-medium text-muted-800 dark:text-muted-100">
              {item.dealValue}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default KanbanBox;
