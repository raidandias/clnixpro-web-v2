import React from 'react';
import Breadcrumb from '@/components/elements/base/breadcrumb/Breadcrumb';

const BreadcrumbSeparatorDotDocs = () => {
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
      <Breadcrumb items={data} separator="dot" />
    </div>
  );
};

export default BreadcrumbSeparatorDotDocs;
