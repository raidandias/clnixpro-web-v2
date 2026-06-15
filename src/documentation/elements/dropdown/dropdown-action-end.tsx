import React from 'react';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

const DropdownActionEndDocs = () => {
  return (
    <div className="flex justify-end gap-2">
      <DropdownAction orientation="end">
        <ActionItem text="Forward" subtext="Forward this message" />
        <ActionItem text="Transfer" subtext="Transfer this message" />
        <ActionItem text="Bookmark" subtext="Bookmark this message" />
        <ActionItem text="Delete" subtext="Remove this message" />
      </DropdownAction>
    </div>
  );
};

export default DropdownActionEndDocs;
