import React, { useState } from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import Select from '@/components/elements/form/select/Select';
import Tooltip from '@/components/elements/base/tooltips/Tooltip';

import ProjectsGrid from '@/components/pages/projects/ProjectsGrid';
import ProjectsList from '@/components/pages/projects/ProjectsList';

const GRID = 'grid-view';
const LIST = 'list-view';

const ProjectGridPage = () => {
  const [view, setView] = useState(GRID);
  return (
    <Layout title="Project Grid" color="muted">
      <main id="project-grid-wrapper">
        <div className="mb-6 flex flex-col items-start  justify-between md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Projects
            </h2>
          </div>
          <div className="flex w-full items-center justify-between md:w-auto md:justify-end">
            <Select
              containerClasses="hidden md:block"
              className="!rounded-none !border-0 !border-transparent !bg-transparent !shadow-none"
              options={[
                { label: 'Sort by', value: '5' },
                { label: 'Latest', value: '10' },
                { label: 'Oldest', value: '25' },
                { label: 'Budget', value: '50' },
                { label: 'Company', value: '100' },
              ]}
            />
            <div className="flex items-center justify-end gap-2 pe-4 md:ps-4">
              <Tooltip content="List View" position="top">
                <button
                  onClick={() => setView(LIST)}
                  className="group mask mask-blob flex h-8 w-8 items-center justify-center transition-colors duration-300 hover:bg-muted-200 dark:hover:bg-muted-800"
                >
                  <Icon
                    icon="mingcute:columns-3-fill"
                    className={`h-5 w-5 rotate-90 ${
                      view === LIST
                        ? 'text-muted-500 dark:text-muted-100'
                        : 'text-muted-300 group-hover:text-muted-500 dark:text-muted-600 dark:group-hover:text-muted-100'
                    }`}
                  />
                </button>
              </Tooltip>
              <Tooltip content="Grid View" position="top">
                <button
                  onClick={() => setView(GRID)}
                  className="group mask mask-blob flex h-8 w-8 items-center justify-center transition-colors duration-300 hover:bg-muted-200 dark:hover:bg-muted-800"
                >
                  <Icon
                    icon="mingcute:grid-fill"
                    className={`h-5 w-5 ${
                      view === GRID
                        ? 'text-muted-500 dark:text-muted-100'
                        : 'text-muted-300 group-hover:text-muted-500 dark:text-muted-600 dark:group-hover:text-muted-100'
                    }`}
                  />
                </button>
              </Tooltip>
            </div>
            <Button color="default" className="flex items-center gap-2">
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>New Project</span>
            </Button>
          </div>
        </div>

        {view === GRID && <ProjectsGrid />}

        {view === LIST && <ProjectsList />}
      </main>
    </Layout>
  );
};

export default ProjectGridPage;
