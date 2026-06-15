import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Icon } from '@iconify/react';
import { DragDropContext, type OnDragEndResponder } from 'react-beautiful-dnd';

import Layout from '@/layouts/Default';

import { slugify } from '@/utils/strings';
import { columns } from '@/data/kanban';

const BoardColumn = dynamic(
  () => import('@/components/pages/crm/kanban/BoardColumn'),
  { ssr: false },
);

const KanbanBoards = () => {
  const [boards, setBoards] = useState(
    columns.map((col) => ({ ...col, id: slugify(col.name) })),
  );

  const addBoard = () => {
    const name = prompt('Enter name for the column');

    if (name === null) {
      return;
    }

    setBoards((prevBoards) => [
      ...prevBoards,
      { id: slugify(name), name, items: [] },
    ]);
  };

  const handleDragEnd: OnDragEndResponder = ({ destination, source }) => {
    if (!destination) return;

    if (
      source.droppableId == destination.droppableId &&
      source.index == destination.index
    ) {
      return;
    }
    setBoards((prevBoards) => {
      const newBoard = [...prevBoards];

      const sourceBoardIndex = newBoard.findIndex(
        (b) => b.id === source.droppableId,
      );
      const destinationBoardIndex = newBoard.findIndex(
        (b) => b.id === destination.droppableId,
      );

      const [removed] = newBoard[sourceBoardIndex].items.splice(
        source.index,
        1,
      );

      newBoard[destinationBoardIndex].items.splice(
        destination.index,
        0,
        removed,
      );

      return newBoard;
    });
  };
  return (
    <Layout title="Kanban Board" color="muted" fullwidth horizontal>
      <DragDropContext onDragEnd={handleDragEnd}>
        <main
          id="kanban-board"
          className="relative !h-screen w-full overflow-x-auto !pb-0 pt-16 dark:[color-scheme:dark]"
        >
          <div className="relative">
            <div className="-mx-1 flex">
              {boards.map((board, id) => (
                <BoardColumn key={id} name={board.name} items={board.items} />
              ))}

              <div className="ms-1 min-w-[320px] pe-10">
                <div className="w-full py-2 pe-2">
                  <div className="flex items-center">
                    <div className="flex items-baseline font-sans">
                      <div className="text-base font-light text-muted-800 dark:text-muted-100">
                        New Column
                      </div>
                    </div>

                    <button
                      type="button"
                      className="me-2 ms-auto flex h-6 w-6 items-center justify-center text-primary-500"
                    >
                      <Icon icon="lucide:settings" className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-4">
                    <button type="button" onClick={addBoard} className="w-full">
                      <span className="block cursor-pointer rounded-lg border-2 border-dashed border-muted-200 bg-muted-100 p-5 text-center text-base font-normal text-muted-500 transition-all duration-300 hover:border-primary-500 hover:text-primary-500 dark:border-muted-800 dark:bg-muted-900 dark:text-muted-600 dark:hover:border-primary-500 dark:hover:text-primary-500">
                        Create a column
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </DragDropContext>
    </Layout>
  );
};

export default KanbanBoards;
