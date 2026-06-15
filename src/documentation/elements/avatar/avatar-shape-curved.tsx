import React from 'react';
import Avatar from '@/components/elements/base/avatar/Avatar';

const AvatarShapeSmoothDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Avatar src="/img/avatars/24.svg" size="xxxs" shape="curved" />
      <Avatar src="/img/avatars/10.svg" size="xxs" shape="curved" />
      <Avatar src="/img/avatars/15.svg" size="xs" shape="curved" />
      <Avatar src="/img/avatars/25.svg" size="sm" shape="curved" />
      <Avatar src="/img/avatars/20.svg" size="md" shape="curved" />
      <Avatar src="/img/avatars/2.svg" size="lg" shape="curved" />
      <Avatar src="/img/avatars/11.svg" size="xl" shape="curved" />
    </div>
  );
};

export default AvatarShapeSmoothDocs;
