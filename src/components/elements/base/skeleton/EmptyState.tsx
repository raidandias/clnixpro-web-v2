import React, { type FC } from 'react';
import { Icon } from '@iconify/react';
import Button from '@/components/elements/base/button/Button';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

const EmptyState: FC<EmptyStateProps> = ({
  title,
  description,
  icon = 'lucide:inbox',
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div
      role="status"
      className={`flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-muted-200 bg-muted-50 px-6 py-12 text-center dark:border-muted-700 dark:bg-muted-800/40 ${className}`}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted-100 text-muted-400 dark:bg-muted-700/60 dark:text-muted-500">
        <Icon icon={icon} className="h-8 w-8" />
      </div>

      <h3 className="font-sans text-base font-semibold text-muted-800 dark:text-muted-100">
        {title}
      </h3>

      {description ? (
        <p className="mt-1 max-w-md font-sans text-sm text-muted-400 dark:text-muted-400">
          {description}
        </p>
      ) : null}

      {actionLabel && onAction ? (
        <div className="mt-5">
          <Button
            type="button"
            color="primary"
            variant="solid"
            shape="smooth"
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
};

export default EmptyState;
