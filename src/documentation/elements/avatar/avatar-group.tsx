import React from 'react';
import AvatarGroup from '@/components/elements/base/avatar/AvatarGroup';

const AvatarGroupDocs = () => {
  const users = [
    {
      src: '/img/avatars/15.svg',
    },
    {
      src: '/img/avatars/10.svg',
    },
    {
      src: '/img/avatars/24.svg',
    },
    {
      src: '/img/avatars/25.svg',
    },
    {
      src: '/img/avatars/20.svg',
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-4">
      <AvatarGroup avatars={users} size="xxxs" limit={4} />
      <AvatarGroup avatars={users} size="xxs" limit={4} />
      <AvatarGroup avatars={users} size="xs" limit={4} />
      <AvatarGroup avatars={users} size="sm" limit={4} />
    </div>
  );
};

export default AvatarGroupDocs;
