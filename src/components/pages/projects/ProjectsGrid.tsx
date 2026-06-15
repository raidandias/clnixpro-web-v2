import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import Progress from '@/components/elements/base/progress/Progress';
import Tag from '@/components/elements/base/tag/Tag';

import { projects } from '@/data/project';

const ProjectsGrid = () => {
  return (
    <div id="project-grid">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div key={index} className="relative">
            <Link href="/content-project" className="group block">
              <Card
                shape="smooth"
                color="contrast"
                className="flex flex-col p-4 transition-shadow duration-300 hover:!border-primary-500"
              >
                <div className="relative">
                  <Image
                    height={248}
                    width={330}
                    className="w-full rounded-lg bg-white dark:bg-muted-800"
                    src={project.image}
                    alt="Project image"
                  />
                  <Tag
                    color={
                      {
                        Approved: 'success',
                        Overdue: 'danger',
                        New: 'info',
                      }[project.status] as 'success' | 'danger' | 'info'
                    }
                    className={`!absolute end-2 top-2 w-20 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100`}
                  >
                    {project.status}
                  </Tag>
                </div>
                <div className="py-3">
                  <h4 className="font-sans text-base text-muted-800 dark:text-muted-100">
                    {project.title}
                  </h4>
                  <p className="flex items-center gap-1 text-xs text-muted-400">
                    <Icon icon="ion:calendar-outline" className="h-4 w-4" />
                    <span>{project.activity}</span>
                  </p>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <div className="project-progress max-w-[170px] flex-grow-[2]">
                    <p className="mb-1 text-xs text-muted-400">
                      {project.progress.stage}
                    </p>
                    <Progress
                      size="xs"
                      value={parseInt(project.progress.percentage)}
                    />
                  </div>
                  <div className="project-users ">
                    <div className="avatars flex items-center">
                      {project.users.map((userAvatar, i) => (
                        <Avatar
                          key={i}
                          overlaps
                          size="xs"
                          src={userAvatar}
                          alt="user photo"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsGrid;
