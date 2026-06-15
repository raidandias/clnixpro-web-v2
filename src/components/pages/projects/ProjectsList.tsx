import React, { useState } from 'react';
import Image from 'next/image';
import FsLightbox from 'fslightbox-react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';

import { projects } from '@/data/project';

const ProjectsList = () => {
  const [projectLightbox, setProjectLightbox] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const projectImages = projects.map((project) => project.image);
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
      {projects.map((project, index) => (
        <Card
          key={index}
          shape="smooth"
          color="contrast"
          className="flex flex-col items-center p-4 lg:flex-row lg:p-3 lg:pe-8"
        >
          <div className="flex w-full flex-col items-center gap-4 lg:w-auto lg:flex-row">
            <div className="relative h-[274px] w-full md:h-[237px] lg:h-[82px] lg:w-[110px]">
              <Image
                fill
                className="block h-full w-auto cursor-pointer rounded-lg bg-white dark:bg-muted-800"
                src={project.image}
                alt="Project image"
                onClick={() => {
                  setImageIndex(index);
                  setProjectLightbox(!projectLightbox);
                }}
              />
            </div>
            <div className="max-w-[160px] text-center md:max-w-[190px] lg:text-start">
              <h4 className="line-clamp-1 font-sans text-base text-muted-800 dark:text-muted-100">
                {project.title}
              </h4>
              <p className="text-xs text-muted-400">
                {project.company} | {project.activity}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:ms-auto lg:flex-row">
            <div className="my-4 text-center lg:my-0 lg:me-8 lg:text-start">
              <span className="block text-xs uppercase leading-tight text-muted-400">
                Budget
              </span>
              <span className="block whitespace-nowrap text-xl font-semibold leading-tight text-muted-800 dark:text-muted-100">
                ~ {project.budget}
              </span>
            </div>
            <div className="status px-8">
              <Tag
                color={
                  {
                    Approved: 'success',
                    Overdue: 'danger',
                    New: 'info',
                  }[project.status] as 'success' | 'danger' | 'info'
                }
                variant="pastel"
                shape="full"
                className="w-20"
              >
                {project.status}
              </Tag>
            </div>
            <div className="my-6 flex min-w-[120px] items-center justify-center lg:my-0 lg:me-8 lg:justify-end">
              <div className="flex items-center">
                {project.users.slice(0, 3).map((userAvatar, i) => (
                  <Avatar
                    key={i}
                    size="xxs"
                    overlaps
                    src={userAvatar}
                    alt="user photo"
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
            </div>
            <div className="flex items-center">
              <ButtonLink
                href="/content-project"
                className="!min-w-[70px] !rounded-e-none"
              >
                View
              </ButtonLink>
              <Button className="!rounded-bs-none !rounded-ts-none !min-w-[70px]">
                Edit
              </Button>
            </div>
          </div>
        </Card>
      ))}
      <FsLightbox
        toggler={projectLightbox}
        sources={[projectImages[imageIndex]]}
      />
    </div>
  );
};

export default ProjectsList;
