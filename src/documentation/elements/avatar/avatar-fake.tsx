import React from 'react';
import Avatar from '@/components/elements/base/avatar/Avatar';

const AvatarFakeDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Avatar text="H" size="xxxs" color="default" />
      <Avatar text="H" size="xxs" color="primary" />
      <Avatar text="H" size="xs" color="info" />
      <Avatar text="H" size="sm" color="yellow" />
      <Avatar text="H" size="md" color="violet" />
      <Avatar text="H" size="lg" color="success" />
      <Avatar text="H" size="xl" color="danger" />
    </div>
  );
};

export default AvatarFakeDocs;
