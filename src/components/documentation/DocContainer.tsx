import React, { type FC } from 'react';
import Breadcrumb from '@/components/elements/base/breadcrumb/Breadcrumb';
import DocToc from '@/components/documentation/DocToc';

interface BreadcrumbItem {
  title: string;
  href?: string;
}

interface DocContainerProps {
  title?: string;
  breadcrumbItems: BreadcrumbItem[];
  children?: React.ReactNode;
}

const DocContainer: FC<DocContainerProps> = ({
  title,
  breadcrumbItems,
  children,
}) => {
  return (
    <main id="documentation-wrapper" className="pb-60">
      <div className="mb-8">
        <h2 className="mb-4 font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
          {title}
        </h2>
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-9 ltablet:col-span-9">
          <div id="documentation-content" className="flex flex-col gap-10">
            {children}
          </div>
        </div>
        <div className="col-span-12 hidden lg:col-span-3 lg:block xl:ps-24 ltablet:col-span-3 ltablet:block">
          <DocToc />
        </div>
      </div>
    </main>
  );
};

export default DocContainer;
