import React from 'react';
import Avatar from '@/components/elements/base/avatar/Avatar';

const AvatarMaskDiamondDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Avatar
        src="/img/avatars/24.svg"
        size="xxxs"
        shape="straight"
        mask="diamond"
      />
      <Avatar
        src="/img/avatars/10.svg"
        size="xxs"
        shape="straight"
        mask="diamond"
      />
      <Avatar
        src="/img/avatars/15.svg"
        size="xs"
        shape="straight"
        mask="diamond"
      />
      <Avatar
        src="/img/avatars/25.svg"
        size="sm"
        shape="straight"
        mask="diamond"
      />
      <Avatar
        src="/img/avatars/20.svg"
        size="md"
        shape="straight"
        mask="diamond"
      />
      <Avatar
        src="/img/avatars/2.svg"
        size="lg"
        shape="straight"
        mask="diamond"
      />
      <Avatar
        src="/img/avatars/11.svg"
        size="xl"
        shape="straight"
        mask="diamond"
      />
    </div>
  );
};

export default AvatarMaskDiamondDocs;
