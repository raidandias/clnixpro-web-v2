import React from 'react';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/elements/addons/popover/Popover';

import Button from '@/components/elements/base/button/Button';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';

const PopoverCustomPermissions = () => {
  return (
    <div className="flex w-full flex-wrap gap-2 py-3">
      <Popover placement="top-start">
        <PopoverTrigger>
          <Button>Manage Permissions</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-[320px] shadow-2xl shadow-muted-300/30 dark:shadow-muted-800/20">
          <div className="w-full">
            <div className="w-full rounded-lg border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800">
              <div className="relative rounded-t bg-muted-100 px-4 py-4 dark:bg-muted-900 xl:px-8">
                <Input
                  color="contrast"
                  icon="lucide:search"
                  placeholder="Search users..."
                />
              </div>
              <div className="h-full w-full space-y-6 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar src="/img/avatars/15.svg" size="xxs" />
                    <div>
                      <h5 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                        Josh Meyers
                      </h5>
                      <p className="text-xs text-muted-500 dark:text-muted-400">
                        Software Engineer
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <Select
                      color="contrast"
                      size="sm"
                      options={['Can view', 'Can edit']}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar src="/img/avatars/24.svg" size="xxs" />
                    <div>
                      <h5 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                        Anna Lopez
                      </h5>
                      <p className="text-xs text-muted-500 dark:text-muted-400">
                        UI/UX Designer
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <Select
                      color="contrast"
                      size="sm"
                      options={['Can view', 'Can edit']}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar src="/img/avatars/25.svg" size="xxs" />
                    <div>
                      <h5 className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
                        Melany Smith
                      </h5>
                      <p className="text-xs text-muted-500 dark:text-muted-400">
                        Product manager
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <Select
                      color="contrast"
                      size="sm"
                      options={['Can view', 'Can edit']}
                    />
                  </div>
                </div>
                <hr className="my-4 border-t border-muted-200 dark:border-muted-700" />
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="link"
                    className="mb-0.5 text-xs font-normal text-muted-400"
                  >
                    Anyone with the link can view
                  </label>
                  <Input
                    color="mutedContrast"
                    icon="lucide:link"
                    value="https://alphad.co/Q4XY3HWXN95"
                    placeholder="Copy link..."
                  />
                  <Button size="sm" color="primary" className="w-full">
                    Copy Link
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default PopoverCustomPermissions;
