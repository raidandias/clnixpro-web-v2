import React from 'react';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

const DropdownActionToggleIconDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <DropdownAction toggleIcon="ph:bell-duotone">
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

export default DropdownActionToggleIconDocs;
