import React from 'react';
import { Icon } from '@iconify/react';

const IconsPhosphor = () => {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <Icon
        icon="ph:storefront-duotone"
        className="h-5 w-5 text-muted-500 dark:text-muted-400"
      />
      <Icon
        icon="ph:storefront-duotone"
        className="h-8 w-8 text-muted-500 dark:text-muted-400"
      />
      <Icon
        icon="ph:storefront-duotone"
        className="h-10 w-10 text-muted-500 dark:text-muted-400"
      />
      <Icon
        icon="ph:storefront-duotone"
        className="h-12 w-12 text-muted-500 dark:text-muted-400"
      />
      <Icon
        icon="ph:storefront-duotone"
        className="h-14 w-14 text-primary-500"
      />
    </div>
  );
};

export default IconsPhosphor;
