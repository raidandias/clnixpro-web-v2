import React from 'react';
import { Icon } from '@iconify/react';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/elements/addons/popover/Popover';

import Button from '@/components/elements/base/button/Button';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';
import Tag from '@/components/elements/base/tag/Tag';

const PopoverCustomUser = () => {
  return (
    <div className="flex w-full flex-wrap gap-2 py-3">
      <Popover placement="top-start">
        <PopoverTrigger>
          <Button>View User Info</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-[280px]">
          <div className="w-full">
            <div className="w-full rounded-lg border border-muted-200 bg-white shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
              <div className="flex items-center gap-2 border-b border-muted-200 p-4 dark:border-muted-700">
                <Avatar src="/img/avatars/15.svg" size="xs" />
                <div>
                  <h5 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                    <span className="pe-2 text-muted-800 dark:text-muted-100">
                      Josh Meyers
                    </span>
                  </h5>
                  <p className="text-xs text-muted-500 dark:text-muted-400">
                    <span>Software Engineer</span>
                  </p>
                </div>
                <div className="ms-auto">
                  <Tag color="default" className="scale-90">
                    Pro
                  </Tag>
                </div>
              </div>
              <div className="flex flex-col gap-2 gap-3 px-4 py-6">
                <div className="flex items-center gap-3">
                  <Icon
                    icon="lucide:building-2"
                    className="h-4 w-4 text-muted-400"
                  />
                  <span className="text-xs text-muted-600 dark:text-muted-400">
                    Acme Inc.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon
                    icon="lucide:smartphone"
                    className="h-4 w-4 text-muted-400"
                  />
                  <span className="text-xs text-muted-600 dark:text-muted-400">
                    (723) 245-7639
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon icon="lucide:mail" className="h-4 w-4 text-muted-400" />
                  <span className="text-xs text-muted-600 dark:text-muted-400">
                    joshmeyers@gmail.com
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-b-lg bg-muted-100 p-4 dark:bg-muted-900">
                <button
                  type="button"
                  className="flex items-center gap-1 text-muted-400"
                >
                  <Icon icon="lucide:flag" className="h-4 w-4" />
                  <span className="text-xs">Report</span>
                </button>
                <Button size="sm" color="primary">
                  <span>Follow</span>
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default PopoverCustomUser;
