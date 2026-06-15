import React from 'react';
import Avatar from '@/components/elements/base/avatar/Avatar';

const AvatarShapeRoundedDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Avatar src="/img/avatars/24.svg" size="xxxs" shape="rounded" />
      <Avatar src="/img/avatars/10.svg" size="xxs" shape="rounded" />
      <Avatar src="/img/avatars/15.svg" size="xs" shape="rounded" />
      <Avatar src="/img/avatars/25.svg" size="sm" shape="rounded" />
      <Avatar src="/img/avatars/20.svg" size="md" shape="rounded" />
      <Avatar src="/img/avatars/2.svg" size="lg" shape="rounded" />
      <Avatar src="/img/avatars/11.svg" size="xl" shape="rounded" />
    </div>
  );
};

export default AvatarShapeRoundedDocs;
