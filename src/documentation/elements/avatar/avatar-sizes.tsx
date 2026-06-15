import React from 'react';
import Avatar from '@/components/elements/base/avatar/Avatar';

const AvatarSizesDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Avatar src="/img/avatars/24.svg" size="xxxs" />
      <Avatar src="/img/avatars/10.svg" size="xxs" />
      <Avatar src="/img/avatars/15.svg" size="xs" />
      <Avatar src="/img/avatars/25.svg" size="sm" />
      <Avatar src="/img/avatars/20.svg" size="md" />
      <Avatar src="/img/avatars/2.svg" size="lg" />
      <Avatar src="/img/avatars/11.svg" size="xl" />
    </div>
  );
};

export default AvatarSizesDocs;
