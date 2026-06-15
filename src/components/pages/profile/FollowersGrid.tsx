import React from 'react';
import Image from 'next/image';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';

const ProjectsGrid = () => {
  return (
    <div id="project-grid">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-3">
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/5.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/24.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Anna Lopez
            </h4>
            <p className="text-xs font-normal text-muted-400">Web Developer</p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                23
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                31
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                1.7k
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/1.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/6.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              John Baxter
            </h4>
            <p className="text-xs font-normal text-muted-400">
              Product Manager
            </p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                17
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                7
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                434
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/4.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/10.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Kendra Wilson
            </h4>
            <p className="text-xs font-normal text-muted-400">Sales Manager</p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                15
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                4
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                2.1k
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/12.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/15.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Jason Meyers
            </h4>
            <p className="text-xs font-normal text-muted-400">UX Designer</p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                54
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                43
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                2.8k
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/13.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/25.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Melany Smith
            </h4>
            <p className="text-xs font-normal text-muted-400">
              Product Manager
            </p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                5
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                67
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                1.9k
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/2.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/20.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Howard Stern
            </h4>
            <p className="text-xs font-normal text-muted-400">
              Solution Architect
            </p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                5
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                6
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                214
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/6.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/7.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Rory Callaghan
            </h4>
            <p className="text-xs font-normal text-muted-400">
              Backend Developer
            </p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                2
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                6
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                111
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/11.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/16.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Hermann Mayer
            </h4>
            <p className="text-xs font-normal text-muted-400">Web Developer</p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                2
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                6
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                111
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/14.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/2.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Maya Piretti
            </h4>
            <p className="text-xs font-normal text-muted-400">
              Mobile Developer
            </p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                22
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                14
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                1.6k
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/15.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/14.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Shane Belcamp
            </h4>
            <p className="text-xs font-normal text-muted-400">Web Developer</p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                11
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                42
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                412
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/16.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/13.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Eduardo Praval
            </h4>
            <p className="text-xs font-normal text-muted-400">
              Product Manager
            </p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                43
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                9
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                1.1k
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
        <Card
          color="contrast"
          className="relative flex flex-col items-center p-4"
        >
          <div className="relative flex h-32 w-full justify-center rounded-xl">
            <Image
              className="max-w-full rounded-lg object-cover object-top"
              src="/img/ui/17.png"
              height={750}
              width={1260}
              alt="Card image"
            />
            <div className="absolute -bottom-12 flex items-center justify-center rounded-full border-[4px] border-white dark:border-muted-950">
              <Avatar src="/img/avatars/23.svg" size="lg" />
            </div>
          </div>
          <div className="mt-14 flex flex-col items-center font-sans">
            <h4 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Michael Allen
            </h4>
            <p className="text-xs font-normal text-muted-400">
              Project Manager
            </p>
          </div>
          <div className="mb-3 mt-6 flex gap-10">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                21
              </p>
              <p className="text-xs font-normal text-muted-400">Posts</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                18
              </p>
              <p className="text-xs font-normal text-muted-400">Projects</p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-light text-muted-800 dark:text-muted-100">
                972
              </p>
              <p className="text-xs font-normal text-muted-400">Followers</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex items-center justify-center py-16">
        <Button color="default" size="lg" className="w-48">
          Load more
        </Button>
      </div>
    </div>
  );
};

export default ProjectsGrid;
