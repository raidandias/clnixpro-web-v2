import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocContent from '@/components/documentation/DocContent';
import DocLink from '@/components/documentation/DocLink';
import CodeHighlight from '@/components/documentation/CodeHighlight';
import DocNavigation from '@/components/documentation/DocNavigation';

const nodeVersionCheck = `node -v // should be at least v16.x.x`;
const enableCorepack = `corepack enable`;
const enablePnpm = `corepack prepare pnpm@latest --activate`;
const installXpulse = `pnpm install`;
const devXpulse = `pnpm dev`;
const buildXpulse = `pnpm build`;

const QuickStart = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Quick start',
      href: '#',
    },
  ];
  return (
    <Layout title="Quick start" color="muted">
      <DocContainer title="Quick start" breadcrumbItems={breadcrumbItems}>
        <DocContent title="Environment">
          <div className="mb-6 space-y-4">
            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                Xpulse is a dashboard template built with{' '}
                <DocLink href="https://tailwindcss.com">Tailwind CSS</DocLink>{' '}
                and <DocLink href="https://nextjs.org">Next.js</DocLink>. It
                features prebuilt pages as well as a set of reusable components
                that you can use to kick-start your project. This guide is
                intended to get you started as fast as possible without having
                to read a full documentation. However if you still wish to read
                the entire documentation, head to the{' '}
                <DocLink href="https://docs.cssninja.io/xpulse">
                  Xpulse online documentation
                </DocLink>
                .
              </p>
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                Xpulse being a Next.js project, you will need to have Node.js
                installed on your machine. If you don&lsquo;t have it installed
                yet, head to the{' '}
                <DocLink href="https://nodejs.org/en">official website</DocLink>{' '}
                and follow the installation instructions. After installing node
                on your machine, check that you have the minimum required
                version by running the following command on your terminal:
              </p>
            </div>
            <CodeHighlight code={nodeVersionCheck} />
            <div className="max-w-3xl space-y-4">
              <h3
                id="quickstart-package-manager"
                className="!mt-10 font-sans text-base font-light text-muted-800 dark:text-muted-100"
              >
                Package manager
              </h3>
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                You will need a package manager to install the required
                dependencies. We recommend using{' '}
                <DocLink href="https://pnpm.io/">Pnpm</DocLink> over{' '}
                <DocLink href="https://www.npmjs.com/">Npm</DocLink> or{' '}
                <DocLink href="https://yarnpkg.com/">Yarn</DocLink> as we simply
                find it is a better package manager. Since v16.13, Node.js is
                shipping Corepack for managing package managers. This is an
                experimental feature, so you need to enable it by running:
              </p>
            </div>
            <CodeHighlight code={enableCorepack} />
            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                Then you can install Pnpm by running:
              </p>
            </div>
            <CodeHighlight code={enablePnpm} />
          </div>
        </DocContent>
        <DocContent title="Installation & Dev">
          <div className="mb-6 space-y-4">
            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                You should now have everything you need to install Xpulse. To
                start the installation, copy the project files you downloaded
                from Themeforest to your project folder. Then open a terminal
                and run the following command:
              </p>
            </div>
            <CodeHighlight code={installXpulse} />
            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                This will install all the required dependencies. Once the
                installation is complete, you can start the development server
                by running:
              </p>
            </div>
            <CodeHighlight code={devXpulse} />
            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                You can now open your browser and navigate to{' '}
                <DocLink href="http://localhost:3000">
                  http://localhost:3000
                </DocLink>{' '}
                to see the project in action. Once you are done with your
                changes, you can build the project by running:
              </p>
            </div>
            <CodeHighlight code={buildXpulse} />
            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                This will create a <code>build</code> folder in your project
                root that holds a distribution version of your project. You can
                now deploy this folder to your server.
              </p>
            </div>
          </div>
        </DocContent>
        <DocContent title="Cleaning the project">
          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Like any template project, Xpulse ships with a lot of files that
              you may not need. You will therefore need to clean the project
              before starting your own development. At a high level, you will
              need to select a layout, and to remove files and components that
              are not necessary for your project. We wrote a{' '}
              <DocLink href="https://docs.cssninja.io/xpulse/cleaning-your-project">
                detailed cleaning guide
              </DocLink>{' '}
              to help you achieve that in no time. You&lsquo;ll also find
              detailed information regarding customization and Tailwind
              configuration in the{' '}
              <DocLink href="https://docs.cssninja.io/xpulse/customizing-xpulse">
                customization section
              </DocLink>{' '}
              of the documentation. Make sure to check it out!
            </p>
          </div>
        </DocContent>

        <DocNavigation
          prevHref="/documentation"
          prevLabel="Documentation hub"
          nextHref="/documentation/color-system"
          nextLabel="Color system"
        />
      </DocContainer>
    </Layout>
  );
};

export default QuickStart;
