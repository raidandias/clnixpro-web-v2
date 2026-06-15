import React from 'react';
import Image from 'next/image';

import Button from '@/components/elements/base/button/Button';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Textarea from '@/components/elements/form/textarea/Textarea';

const ReplyBox = () => {
  return (
    <div className="relative px-8 pb-8 pt-10">
      <div className="relative w-full rounded-md border border-muted-200 bg-white p-5 before:pointer-events-none before:absolute before:bottom-full before:start-[6%] before:-ms-[17px] before:h-0 before:w-0 before:border-[17px] before:border-muted-950/0 before:border-b-muted-200 before:content-['']  after:pointer-events-none after:absolute after:bottom-full after:start-[6%] after:-ms-4 after:h-0 after:w-0 after:border-[16px] after:border-white/0 after:border-b-white after:content-[''] dark:border-muted-800 dark:bg-muted-950 dark:before:border-b-muted-800 dark:after:border-b-muted-950">
        <div className="flex w-full items-center gap-3">
          <Image
            src="/img/avatars/3.svg"
            height={32}
            width={32}
            className="block h-8 w-8 rounded-full"
            alt="user photo"
          />
          <div className="leading-tight">
            <span className="block text-sm font-normal text-muted-800 dark:text-muted-100">
              Reply as
            </span>
            <span className="block text-xs text-muted-400">
              clarks@gmail.com
            </span>
          </div>
          <div className="ms-auto">
            <DropdownAction orientation="end">
              <ActionItem
                icon="ph:article-medium-duotone"
                text="Typography"
                subtext="Enable typography"
              />
              <ActionItem
                icon="ph:grid-four-duotone"
                text="Template"
                subtext="Use saved template"
              />
            </DropdownAction>
          </div>
        </div>
        <div className="relative mt-4">
          <Textarea
            className="!border-transparent !shadow-none"
            color="contrast"
            rows={6}
            placeholder="Type your message..."
          ></Textarea>

          <Button color="primary" className="!absolute !bottom-2 !end-2">
            Send Message
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReplyBox;
