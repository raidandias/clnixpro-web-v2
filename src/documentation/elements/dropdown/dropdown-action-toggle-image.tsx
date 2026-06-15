import React from 'react';
import Image from 'next/image';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

const DropdownActionToggleImageDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <DropdownAction
        toggleImage={
          <Image
            src="/img/avatars/24.svg"
            className="rounded-full"
            height={350}
            width={350}
            alt=""
          />
        }
      >
        <ActionItem
          icon="ph:arrow-arc-left-duotone"
          text="Forward"
          subtext="Forward this message"
        />
        <ActionItem
          icon="ph:arrow-bend-left-down-duotone"
          text="Transfer"
          subtext="Transfer this message"
        />
        <ActionItem
          icon="ph:bookmark-simple-duotone"
          text="Bookmark"
          subtext="Bookmark this message"
        />
        <ActionItem
          icon="ph:trash-duotone"
          text="Delete"
          subtext="Remove this message"
        />
      </DropdownAction>
    </div>
  );
};

export default DropdownActionToggleImageDocs;
