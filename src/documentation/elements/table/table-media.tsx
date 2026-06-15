import React from 'react';
import { Icon } from '@iconify/react';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Tag from '@/components/elements/base/tag/Tag';

const MediaTable = () => {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-muted-200 bg-white dark:border-muted-900 dark:bg-muted-950">
      <Table>
        <thead>
          <tr className="bg-muted-50 dark:bg-muted-900">
            <TH>Framework</TH>
            <TH>description</TH>
            <TH>Popularity</TH>
            <TH>rating</TH>
            <TH>Action</TH>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TD>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-muted-200 dark:border-muted-800">
                  <Icon icon="logos:react" className="h-6 w-6" />
                </div>
                <p className="text-sm text-muted-800 dark:text-muted-100">
                  React
                </p>
              </div>
            </TD>
            <TD>
              <p className="line-clamp-2 text-sm text-muted-500 dark:text-muted-400">
                React is a free and open-source front-end JavaScript library for
                building user interfaces based on components. It is maintained
                by Meta (formerly Facebook) and a community of individual
                developers and companies.
              </p>
            </TD>
            <TD>
              <div className="flex items-center gap-2">
                <Tag color="default" shape="full">
                  <Icon
                    icon="logos:github-icon"
                    className="h-4 w-4 dark:invert"
                  />
                  <span>214k stars</span>
                </Tag>
              </div>
            </TD>
            <TD>
              <div className="flex items-center gap-1">
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
              </div>
            </TD>
            <TD>
              <ButtonLink href="#" size="sm" shape="full">
                Details
              </ButtonLink>
            </TD>
          </tr>
          <tr>
            <TD>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-muted-200 dark:border-muted-800">
                  <Icon icon="logos:vue" className="h-5 w-5" />
                </div>
                <p className="text-sm text-muted-800 dark:text-muted-100">
                  Vue
                </p>
              </div>
            </TD>
            <TD>
              <p className="line-clamp-2 text-sm text-muted-500 dark:text-muted-400">
                Vue (pronounced /vjuː/, like view) is a JavaScript framework for
                building user interfaces. It builds on top of standard HTML,
                CSS, and JavaScript and provides a declarative and
                component-based programming model.
              </p>
            </TD>
            <TD>
              <div className="flex items-center gap-2">
                <Tag color="default" shape="full">
                  <Icon
                    icon="logos:github-icon"
                    className="h-4 w-4 dark:invert"
                  />
                  <span>40.5k stars</span>
                </Tag>
              </div>
            </TD>
            <TD>
              <div className="flex items-center gap-1">
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
              </div>
            </TD>
            <TD>
              <ButtonLink href="#" size="sm" shape="full">
                Details
              </ButtonLink>
            </TD>
          </tr>
          <tr>
            <TD>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-muted-200 dark:border-muted-800">
                  <Icon icon="logos:angular-icon" className="h-6 w-6" />
                </div>
                <p className="text-sm text-muted-800 dark:text-muted-100">
                  Angular
                </p>
              </div>
            </TD>
            <TD>
              <p className="line-clamp-2 text-sm text-muted-500 dark:text-muted-400">
                Angular is a development platform, built on TypeScript. As a
                platform, Angular includes: A component-based framework for
                building scalable web applications. A collection of
                well-integrated libraries that cover a wide variety of features,
                including routing, forms management, client-server
                communication, and more.
              </p>
            </TD>
            <TD>
              <div className="flex items-center gap-2">
                <Tag color="default" shape="full">
                  <Icon
                    icon="logos:github-icon"
                    className="h-4 w-4 dark:invert"
                  />
                  <span>90.4k stars</span>
                </Tag>
              </div>
            </TD>
            <TD>
              <div className="flex items-center gap-1">
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon
                  icon="uiw:star-on"
                  className="h-3 w-3 text-muted-300 dark:text-muted-700"
                />
              </div>
            </TD>
            <TD>
              <ButtonLink href="#" size="sm" shape="full">
                Details
              </ButtonLink>
            </TD>
          </tr>
          <tr>
            <TD>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-muted-200 dark:border-muted-800">
                  <Icon icon="logos:svelte-icon" className="h-6 w-6" />
                </div>
                <p className="text-sm text-muted-800 dark:text-muted-100">
                  Svelte
                </p>
              </div>
            </TD>
            <TD>
              <p className="line-clamp-2 text-sm text-muted-500 dark:text-muted-400">
                SvelteJS is a JavaScript-based web application framework that
                focuses on building fast and efficient web applications by
                compiling the application code during the build process, rather
                than at runtime. This approach allows Svelte to create smaller
                and faster applications that are also easier to maintain and
                update.
              </p>
            </TD>
            <TD>
              <div className="flex items-center gap-2">
                <Tag color="default" shape="full">
                  <Icon
                    icon="logos:github-icon"
                    className="h-4 w-4 dark:invert"
                  />
                  <span>72.8k stars</span>
                </Tag>
              </div>
            </TD>
            <TD>
              <div className="flex items-center gap-1">
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
                <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
              </div>
            </TD>
            <TD>
              <ButtonLink href="#" size="sm" shape="full">
                Details
              </ButtonLink>
            </TD>
          </tr>
        </tbody>
      </Table>
    </div>
  );
};

export default MediaTable;
