import React, { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import IconButton from '@/components/elements/base/button-icon/IconButton';

import PostsGrid from '@/components/pages/profile/PostsGrid';
import ProjectsGrid from '@/components/pages/projects/ProjectsGrid';
import FollowersGrid from '@/components/pages/profile/FollowersGrid';

const ContentProfile = () => {
  const [activeSection, setActiveSection] = useState('posts');
  return (
    <Layout title="Profile" color="muted">
      <main>
        <div className="mt-8 flex flex-col justify-center gap-10 md:flex-row">
          <div className="relative mx-auto h-24 w-24 md:mx-0 md:h-28 md:w-28">
            <Image
              className="mask mask-blob h-24 w-24 md:h-28 md:w-28"
              src="/img/avatars/3.svg"
              alt=""
              width={634}
              height={634}
            />
            <div className="absolute -bottom-0.5 -end-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <div className="flex h-9 w-9 items-center justify-center">
                <Icon icon="circle-flags:us" className="h-9 w-9" />
              </div>
            </div>
          </div>
          <div className="flex flex-col font-sans">
            <div className="flex flex-col items-center gap-2 md:flex-row">
              <span className="text-3xl font-light text-muted-800 dark:text-muted-100">
                Clark Smith
              </span>
              <div className="flex items-center gap-2">
                <ButtonLink href="#" size="sm" className="md:ms-8">
                  Edit Profile
                </ButtonLink>
                <IconButton size="sm">
                  <Icon icon="ph:gear-six-duotone" className="h-4 w-4" />
                </IconButton>
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-14 font-sans md:justify-start">
              <div className="flex flex-col items-center gap-2 md:flex-row">
                <span className="text-xl font-semibold text-muted-800 dark:text-muted-100">
                  27
                </span>
                <p className="text-xs uppercase text-muted-400">posts</p>
              </div>

              <div className="flex flex-col items-center gap-2 md:flex-row">
                <span className="text-xl font-semibold text-muted-800 dark:text-muted-100">
                  16
                </span>
                <p className="text-xs uppercase text-muted-400">projects</p>
              </div>
              <div className="flex flex-col items-center gap-2 md:flex-row">
                <span className="text-xl font-semibold text-muted-800 dark:text-muted-100">
                  3.6k
                </span>
                <p className="text-xs uppercase text-muted-400">followers</p>
              </div>
            </div>

            <div className="mt-6 space-y-1 font-sans">
              <span className="text-xs uppercase text-muted-400 dark:text-muted-500">
                Short bio
              </span>
              <p className="max-w-xs font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Expectoque quid ad id, quod quaerebam, respondeas. At enim hic
                etiam dolore.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto my-10 flex justify-center gap-x-12 border-t border-muted-200 dark:border-muted-800 md:gap-x-16 md:px-40">
          <button
            type="button"
            className={`flex cursor-pointer items-center gap-2 border-t-2 py-4
              ${
                activeSection === 'posts'
                  ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                  : 'border-transparent text-muted-400 hover:text-muted-500 dark:hover:text-muted-300'
              }
            `}
            onClick={() => {
              setActiveSection('posts');
            }}
          >
            <Icon icon="ph:note-duotone" className="h-5 w-5" />
            <span className="-mt-px text-xs font-medium uppercase">Posts</span>
          </button>
          <button
            type="button"
            className={`flex cursor-pointer items-center gap-2 border-t-2 py-4
              ${
                activeSection === 'projects'
                  ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                  : 'border-transparent text-muted-400 hover:text-muted-500 dark:hover:text-muted-300'
              }
            `}
            onClick={() => {
              setActiveSection('projects');
            }}
          >
            <Icon icon="ph:rocket-duotone" className="h-5 w-5" />
            <span className="-mt-px text-xs font-medium uppercase">
              Projects
            </span>
          </button>
          <button
            type="button"
            className={`flex cursor-pointer items-center gap-2 border-t-2 py-4
              ${
                activeSection === 'followers'
                  ? 'border-primary-500 text-muted-800 dark:text-muted-100'
                  : 'border-transparent text-muted-400 hover:text-muted-500 dark:hover:text-muted-300'
              }
            `}
            onClick={() => {
              setActiveSection('followers');
            }}
          >
            <Icon icon="ph:users-duotone" className="h-5 w-5" />
            <span className="-mt-px text-xs font-medium uppercase">
              Followers
            </span>
          </button>
        </div>

        <div className="mx-auto">
          {activeSection === 'posts' && <PostsGrid />}
          {activeSection === 'projects' && <ProjectsGrid />}
          {activeSection === 'followers' && <FollowersGrid />}
        </div>
      </main>
    </Layout>
  );
};

export default ContentProfile;
