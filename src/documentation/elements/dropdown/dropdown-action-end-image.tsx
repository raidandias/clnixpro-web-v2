import React from 'react';
import Image from 'next/image';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Avatar from '@/components/elements/base/avatar/Avatar';

const DropdownActionEndImageDocs = () => {
  return (
    <div className="flex justify-end gap-2">
      <DropdownAction orientation="end">
        <ActionItem
          image={
            <Avatar
              src="/img/avatars/24.svg"
              shape="straight"
              size="xs"
              mask="blob"
            />
          }
          text="Anna Lopez"
          subtext="Software Engineer"
        />
        <ActionItem
          image={
            <Avatar
              src="/img/avatars/10.svg"
              shape="straight"
              size="xs"
              mask="blob"
            />
          }
          text="Kendra Wilson"
          subtext="Sales Manager"
        />
        <ActionItem
          image={
            <Avatar
              src="/img/avatars/15.svg"
              shape="straight"
              size="xs"
              mask="blob"
            />
          }
          text="Kyle Brodnick"
          subtext="Backend Developer"
        />
        <ActionItem
          image={
            <Avatar
              src="/img/avatars/25.svg"
              shape="straight"
              size="xs"
              mask="blob"
            />
          }
          text="Melany Wright"
          subtext="UI Designer"
        />
      </DropdownAction>
    </div>
  );
};

export default DropdownActionEndImageDocs;
