import React from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '../elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Progress from '@/components/elements/base/progress/Progress';
import Tag from '@/components/elements/base/tag/Tag';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';

import { projects } from '@/data/project';

const ProjectsTable = () => {
  const getTagColor = (
    statusText: 'Approved' | 'Overdue' | 'New',
  ): 'primary' | 'success' | 'danger' | undefined => {
    switch (statusText) {
      case 'New':
        return 'primary';
        break;
      case 'Approved':
        return 'success';
        break;
      case 'Overdue':
        return 'danger';
        break;
      default:
        return undefined;
    }
  };
  return (
    <div className="w-full">
      <Card shape="smooth" color="contrast" className="overflow-x-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
            Recent Projects
          </h3>
          <ButtonLink href="/content-projects" size="sm">
            View All
          </ButtonLink>
        </div>
        <Table>
          <thead>
            <tr>
              <TH className="min-w-[180px]">Name</TH>
              <TH className="min-w-[180px]">Progress</TH>
              <TH className="min-w-[100px]">Team</TH>
              <TH className="min-w-[130px]">Status</TH>
            </tr>
          </thead>
          <tbody>
            {projects.slice(0, 5).map((project, index) => (
              <tr key={index}>
                <TD className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  {project.title}
                </TD>
                <TD>
                  <div className="flex items-center justify-between gap-10">
                    <div>
                      <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                        {project.progress.percentage}%
                      </span>
                    </div>
                    <Progress
                      value={parseInt(project.progress.percentage)}
                      size="xs"
                    />
                  </div>
                </TD>
                <TD className="text-sm font-semibold text-muted-800 dark:text-muted-100">
                  <div className="flex items-center">
                    {project.users.slice(0, 3).map((prodImage, i) => (
                      <Avatar
                        key={i}
                        size="xxs"
                        src={prodImage}
                        alt="product image"
                        overlaps
                      />
                    ))}

                    {project.users.length > 3 && (
                      <Avatar
                        size="xxs"
                        overlaps
                        text={`+${project.users.length - 3}`}
                      />
                    )}
                  </div>
                </TD>
                <TD>
                  <Tag
                    color={getTagColor(project.status)}
                    shape="full"
                    variant="pastel"
                    className="scale-90"
                  >
                    {project.status}
                  </Tag>
                </TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default ProjectsTable;
