import React, { type FC } from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';

interface LandingThemedCardProps {
  expanded?: boolean;
  variant?: string;
}

const LandingThemedCard: FC<LandingThemedCardProps> = ({
  expanded,
  variant,
}) => {
  //Get avatar shape base on variant prop
  const getAvatarShape = (variant: any) => {
    switch (variant) {
      case 'straight':
        return 'rounded';
      case 'relaxed':
        return 'full';
      case 'creative':
        return 'straight';
      default:
        return 'rounded';
    }
  };
  //Get button shape base on variant prop
  const getButtonShape = (variant: any) => {
    switch (variant) {
      case 'straight':
        return undefined;
      case 'relaxed':
        return 'curved';
      case 'creative':
        return 'full';
      default:
        return 'rounded';
    }
  };
  return (
    <Card
      color="contrast"
      shape="straight"
      shadow="flat"
      className={`flex w-full p-6 ${
        expanded
          ? 'flex-row divide-x divide-muted-200 dark:divide-muted-800'
          : 'flex-col'
      }`}
    >
      <div
        className={`flex w-full flex-col space-y-4
        ${expanded ? 'flex-row items-center justify-center' : ''}
      `}
      >
        <div className={`space-y-4 ${expanded ? 'w-58' : 'mx-auto w-24'}`}>
          <Avatar
            src="/img/avatars/15.svg"
            shape={getAvatarShape(variant)}
            mask={variant === 'creative' ? 'hexed' : undefined}
            size="xl"
          />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-muted-800 dark:text-muted-100">
            Josh Meyers
          </h3>
          <p className="font-sans text-xs text-muted-400">UI/UX Designer</p>
        </div>
      </div>
      <div
        className={`mt-4 space-y-6 
          ${expanded ? 'grow px-8 py-6' : 'text-center'}
        `}
      >
        <p
          className={`text-muted-500 dark:text-muted-400 
            ${
              expanded
                ? 'max-w-[260px] text-sm'
                : 'mx-auto max-w-[220px] text-xs'
            }
          `}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ego vero
          isti, inquam, permitto nullus est igitur.
        </p>
        <div className="mb-8 flex divide-x divide-muted-200 font-sans dark:divide-muted-800">
          <div
            className={`flex flex-1 flex-col text-center ${
              expanded ? 'pe-6' : 'px-3 md:px-4'
            }`}
          >
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              15
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Projects
            </span>
          </div>
          <div
            className={`flex flex-1 flex-col text-center ${
              expanded ? 'px-6' : 'px-3 md:px-4'
            }`}
          >
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              321
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Friends
            </span>
          </div>
          <div
            className={`flex flex-1 flex-col text-center ${
              expanded ? 'px-6' : 'px-3 md:px-4'
            }`}
          >
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              78
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Posts
            </span>
          </div>
        </div>
        <div
          className={`flex ${
            expanded
              ? 'flex-row items-center justify-between'
              : 'flex-col gap-6'
          }`}
        >
          <div className={`items-center gap-3 ${expanded ? 'flex' : 'hidden'}`}>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/10">
              <Avatar
                size="xxs"
                shape={getAvatarShape(variant)}
                mask={variant === 'creative' ? 'hexed' : undefined}
                src="https://vuero.cssninja.io/images/icons/stacks/sketch.svg"
              />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/10">
              <Avatar
                size="xxs"
                shape={getAvatarShape(variant)}
                mask={variant === 'creative' ? 'hexed' : undefined}
                src="https://vuero.cssninja.io/images/icons/stacks/illustrator.svg"
              />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/10">
              <Avatar
                size="xxs"
                shape={getAvatarShape(variant)}
                mask={variant === 'creative' ? 'hexed' : undefined}
                src="https://vuero.cssninja.io/images/icons/stacks/photoshop.svg"
              />
            </div>
          </div>
          <div>
            <Button
              color="primary"
              shape={getButtonShape(variant) || 'straight'}
              className={`${expanded ? 'w-32' : 'w-full'}`}
            >
              View Profile
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LandingThemedCard;
