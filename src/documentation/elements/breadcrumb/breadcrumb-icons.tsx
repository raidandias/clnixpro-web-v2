import React from 'react';
import Breadcrumb from '@/components/elements/base/breadcrumb/Breadcrumb';

const BreadcrumbIconsDocs = () => {
  const data = [
    {
      title: 'Home',
      href: '#',
      icon: 'ph:house-duotone',
    },
    {
      title: 'Products',
      href: '#',
      icon: 'ph:storefront-duotone',
    },
    {
      title: 'Laptops',
      href: '#',
      icon: 'ph:laptop-duotone',
    },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      <Breadcrumb items={data} separator="slash" />
    </div>
  );
};

export default BreadcrumbIconsDocs;
