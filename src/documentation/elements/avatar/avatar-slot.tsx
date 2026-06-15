import React from 'react';
import { Icon } from '@iconify/react';
import Avatar from '@/components/elements/base/avatar/Avatar';

const AvatarSlotDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Avatar src="/img/avatars/24.svg" size="xxxs">
        <div className="absolute bottom-0 end-0 flex h-3 w-3 items-center justify-center rounded-full bg-white">
          <div className="flex h-3 w-3 items-center justify-center">
            <Icon icon="circle-flags:au" className="h-2.5 w-2.5" />
          </div>
        </div>
      </Avatar>
      <Avatar src="/img/avatars/10.svg" size="xxs">
        <div className="absolute bottom-0 end-0 flex h-3 w-3 items-center justify-center rounded-full bg-white">
          <div className="flex h-3 w-3 items-center justify-center">
            <Icon icon="circle-flags:ar" className="h-2.5 w-2.5" />
          </div>
        </div>
      </Avatar>
      <Avatar src="/img/avatars/15.svg" size="xs">
        <div className="absolute bottom-0 end-0 flex h-4 w-4 items-center justify-center rounded-full bg-white">
          <div className="flex h-3 w-3 items-center justify-center">
            <Icon icon="circle-flags:es" className="h-3 w-3" />
          </div>
        </div>
      </Avatar>
      <Avatar src="/img/avatars/25.svg" size="sm">
        <div className="absolute bottom-0 end-0 flex h-5 w-5 items-center justify-center rounded-full bg-white">
          <div className="flex h-4 w-4 items-center justify-center">
            <Icon icon="circle-flags:fr" className="h-4 w-4" />
          </div>
        </div>
      </Avatar>
      <Avatar src="/img/avatars/20.svg" size="md">
        <div className="absolute bottom-0 end-0 flex h-6 w-6 items-center justify-center rounded-full bg-white">
          <div className="flex h-5 w-5 items-center justify-center">
            <Icon icon="circle-flags:br" className="h-5 w-5" />
          </div>
        </div>
      </Avatar>
      <Avatar src="/img/avatars/2.svg" size="lg">
        <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
          <div className="flex h-7 w-7 items-center justify-center">
            <Icon icon="circle-flags:it" className="h-7 w-7" />
          </div>
        </div>
      </Avatar>
      <Avatar src="/img/avatars/11.svg" size="xl">
        <div className="absolute bottom-0 end-0 flex h-9 w-9 items-center justify-center rounded-full bg-white">
          <div className="flex h-8 w-8 items-center justify-center">
            <Icon icon="circle-flags:us" className="h-8 w-8" />
          </div>
        </div>
      </Avatar>
    </div>
  );
};

export default AvatarSlotDocs;
