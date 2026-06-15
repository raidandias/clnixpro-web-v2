import React from 'react';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Tag from '@/components/elements/base/tag/Tag';
import ToggleBox from '@/components/elements/base/toggle-box/ToggleBox';

const ToggleBoxContentDocs = () => {
  return (
    <div className="grid max-w-4xl grid-cols-2 gap-6">
      <div className="flex flex-col gap-6">
        <ToggleBox title="Top 3 best freelancers" growOnExpand>
          <div className="mt-4">
            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Icon
                  icon="ph:number-circle-one-duotone"
                  className="h-5 w-5 text-primary-500"
                />
                <Avatar size="xxs" src="/img/avatars/2.svg" />
                <div>
                  <p className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                    Josh Meyers
                  </p>
                  <span className="block text-xs text-muted-400">
                    Software Engineer
                  </span>
                </div>
                <div className="ms-auto">
                  <Tag shape="full">$125 / hour</Tag>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Icon
                  icon="ph:number-circle-two-duotone"
                  className="h-5 w-5 text-primary-500"
                />
                <Avatar size="xxs" src="/img/avatars/10.svg" />
                <div>
                  <p className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                    Kendra Wilson
                  </p>
                  <span className="block text-xs text-muted-400">
                    UI/UX Designer
                  </span>
                </div>
                <div className="ms-auto">
                  <Tag shape="full">$95 / hour</Tag>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Icon
                  icon="ph:number-circle-three-duotone"
                  className="h-5 w-5 text-primary-500"
                />
                <Avatar size="xxs" src="/img/avatars/24.svg" />
                <div>
                  <p className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                    Anna Lopez
                  </p>
                  <span className="block text-xs text-muted-400">
                    Web Developer
                  </span>
                </div>
                <div className="ms-auto">
                  <Tag shape="full">$119 / hour</Tag>
                </div>
              </li>
            </ul>
          </div>
        </ToggleBox>
      </div>
    </div>
  );
};

export default ToggleBoxContentDocs;
