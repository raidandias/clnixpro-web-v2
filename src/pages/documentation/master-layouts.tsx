import React from 'react';
import Image from 'next/image';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocContent from '@/components/documentation/DocContent';
import DocNavigation from '@/components/documentation/DocNavigation';
import DocLink from '@/components/documentation/DocLink';
import CodeHighlight from '@/components/documentation/CodeHighlight';

const MasterLayouts = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Master layouts',
      href: '#',
    },
  ];
  return (
    <Layout title="Master layouts" color="muted">
      <DocContainer title="Master layouts" breadcrumbItems={breadcrumbItems}>
        <DocContent title="Sidebar panel">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              The sidebar panel layout is a dual sidebar layout that features an
              icon sidebar that acts as a category selector, and a subsidebar
              that holds menu links and submenu links. It is a great choice for
              larger applications with many sections and pages.
            </p>
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Sidebar layout files can be found in{' '}
              <code>src/components/layouts/sidebar-panel</code>
            </p>
          </div>
          <div className="relative block overflow-hidden rounded-xl border border-muted-200 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hidden">
            <Image
              src="/img/apps/sidebar-panel-layout.png"
              width={1440}
              height={1024}
              alt="Sidebar panel layout"
            />
          </div>
          <div className="relative hidden overflow-hidden rounded-xl border border-muted-800 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-800/30 dark:block">
            <Image
              src="/img/apps/sidebar-panel-layout-dark.png"
              width={1440}
              height={1024}
              alt="Sidebar panel layout dark"
            />
          </div>
        </DocContent>
        <DocContent title="Sidebar panel float">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              The sidebar panel float layout is a dual sidebar layout that
              features an icon sidebar that acts as a category selector, and a
              subsidebar that holds menu links and submenu links. Similar to the
              previous one, it features a floating icon sidebar.
            </p>
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Sidebar layout files can be found in{' '}
              <code>src/components/layouts/sidebar-panel-float</code>
            </p>
          </div>
          <div className="relative block overflow-hidden rounded-xl border border-muted-200 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hidden">
            <Image
              src="/img/apps/sidebar-panel-float-layout.png"
              width={1440}
              height={1024}
              alt="Sidebar panelfloat layout"
            />
          </div>
          <div className="relative hidden overflow-hidden rounded-xl border border-muted-800 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-800/30 dark:block">
            <Image
              src="/img/apps/sidebar-panel-float-layout-dark.png"
              width={1440}
              height={1024}
              alt="Sidebar panel float layout dark"
            />
          </div>
        </DocContent>
        <DocContent title="Sidebar collapse">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              The sidebar collapse layout is a single sidebar layout that can be
              expanded or folded to a collapsed state. It remains a solid choice
              for larger applications with many sections and pages.
            </p>
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Sidebar layout files can be found in{' '}
              <code>src/components/layouts/sidebar-collapse</code>
            </p>
          </div>
          <div className="relative block overflow-hidden rounded-xl border border-muted-200 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hidden">
            <Image
              src="/img/apps/sidebar-collapse-layout.png"
              width={1440}
              height={1024}
              alt="Sidebar collapse layout"
            />
          </div>
          <div className="relative hidden overflow-hidden rounded-xl border border-muted-800 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-800/30 dark:block">
            <Image
              src="/img/apps/sidebar-collapse-layout-dark.png"
              width={1440}
              height={1024}
              alt="Sidebar collapse layout dark"
            />
          </div>
        </DocContent>
        <DocContent title="Sideblock">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              The sideblock layout is a single sidebar layout that can be shown
              or hidden. It remains a solid choice for larger applications with
              many sections and pages.
            </p>
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Sidebar layout files can be found in{' '}
              <code>src/components/layouts/sideblock</code>
            </p>
          </div>
          <div className="relative block overflow-hidden rounded-xl border border-muted-200 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hidden">
            <Image
              src="/img/apps/sidebar-sideblock-layout.png"
              width={1440}
              height={1024}
              alt="Sideblock layout"
            />
          </div>
          <div className="relative hidden overflow-hidden rounded-xl border border-muted-800 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-800/30 dark:block">
            <Image
              src="/img/apps/sidebar-sideblock-layout-dark.png"
              width={1440}
              height={1024}
              alt="Sideblock layout dark"
            />
          </div>
        </DocContent>
        <DocContent title="Sidedock">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              The sidedock layout is a single sidebar layout that can be
              expanded or folded to a collapsed state. It is a good choice for
              smaller applications with a limited number of links.
            </p>
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Sidebar layout files can be found in{' '}
              <code>src/components/layouts/sidedock</code>
            </p>
          </div>
          <div className="relative block overflow-hidden rounded-xl border border-muted-200 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hidden">
            <Image
              src="/img/apps/sidedock-layout.png"
              width={1440}
              height={1024}
              alt="Sidedock layout"
            />
          </div>
          <div className="relative hidden overflow-hidden rounded-xl border border-muted-800 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-800/30 dark:block">
            <Image
              src="/img/apps/sidedock-layout-dark.png"
              width={1440}
              height={1024}
              alt="Sidedock layout dark"
            />
          </div>
        </DocContent>
        <DocContent title="Top navigation">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              The top navigation layout is a vertical navbar based layout
              featuring dropdown menus. It is a good choice for smaller
              applications with a limited number of links.
            </p>
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Top navigation layout files can be found in{' '}
              <code>src/components/layouts/top-navigation</code>
            </p>
          </div>
          <div className="relative block overflow-hidden rounded-xl border border-muted-200 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 dark:hidden">
            <Image
              src="/img/apps/top-navigation-layout.png"
              width={1440}
              height={1024}
              alt="Top navigation layout"
            />
          </div>
          <div className="relative hidden overflow-hidden rounded-xl border border-muted-800 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-800/30 dark:block">
            <Image
              src="/img/apps/top-navigation-layout-dark.png"
              width={1440}
              height={1024}
              alt="Top navigation layout dark"
            />
          </div>
        </DocContent>

        <DocNavigation
          prevHref="/documentation/color-system"
          prevLabel="Color system"
          nextHref="/documentation/avatar"
          nextLabel="Avatars"
        />
      </DocContainer>
    </Layout>
  );
};

export default MasterLayouts;
