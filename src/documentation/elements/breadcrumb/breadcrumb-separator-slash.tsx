import React from 'react';
import Breadcrumb from '@/components/elements/base/breadcrumb/Breadcrumb';

const BreadcrumbSeparatorSlashDocs = () => {
  const data = [
    {
      title: 'Home',
      href: '#',
    },
    {
      title: 'Products',
      href: '#',
    },
    {
      title: 'Laptops',
      href: '#',
    },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      <Breadcrumb items={data} separator="slash" />
    </div>
  );
};

export default BreadcrumbSeparatorSlashDocs;
