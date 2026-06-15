import React from 'react';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverDescription,
  PopoverHeading,
  PopoverClose,
} from '@/components/elements/addons/popover/Popover';

import Button from '@/components/elements/base/button/Button';

const PopoverBase = () => {
  return (
    <div className="flex w-full flex-wrap gap-2 py-3">
      <Popover placement="top">
        <PopoverTrigger>
          <Button size="sm">Top popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:hand-waving-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="yellow"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Hey there!
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="top-start">
        <PopoverTrigger>
          <Button size="sm">Top-start popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:factory-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="warning"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Industry
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="top-end">
        <PopoverTrigger>
          <Button size="sm">Top-end popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:discord-logo-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="info"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Discord server
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="bottom">
        <PopoverTrigger>
          <Button size="sm">Bottom popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:leaf-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="success"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Ecology
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="bottom-start">
        <PopoverTrigger>
          <Button size="sm">Bottom-start popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:skull-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="danger"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Danger, keep out!
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="bottom-end">
        <PopoverTrigger>
          <Button size="sm">Bottom-end popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:flag-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="warning"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Report content
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="left">
        <PopoverTrigger>
          <Button size="sm">Left popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:rocket-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="info"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Spaceships
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="left-start">
        <PopoverTrigger>
          <Button size="sm">Left-start popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:money-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="success"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Grab some cash
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="left-end">
        <PopoverTrigger>
          <Button size="sm">Left-end popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:microphone-stage-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="primary"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Record your voice
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="right">
        <PopoverTrigger>
          <Button size="sm">Right popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:traffic-cone-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="danger"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Maintenance
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="right-start">
        <PopoverTrigger>
          <Button size="sm">Right-start popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:thumbs-up-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="yellow"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              You did well!
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>

      <Popover placement="right-end">
        <PopoverTrigger>
          <Button size="sm">Right-end popover</Button>
        </PopoverTrigger>
        <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
          <IconBox
            icon="ph:storefront-duotone"
            shape="straight"
            mask="blob"
            size="sm"
            color="primary"
            variant="pastel"
          />
          <div className="pe-3">
            <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
              Your storefront
            </PopoverHeading>
            <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
              est munus.
            </PopoverDescription>
          </div>
          <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default PopoverBase;
