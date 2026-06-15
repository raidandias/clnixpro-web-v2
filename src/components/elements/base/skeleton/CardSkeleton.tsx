import React, { type FC } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface CardSkeletonProps {
  lines?: number;
  hasMedia?: boolean;
  className?: string;
}

const CardSkeleton: FC<CardSkeletonProps> = ({
  lines = 3,
  hasMedia = true,
  className = '',
}) => {
  const lineKeys = Array.from({ length: lines }, (_, index) => index);

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Carregando card"
      className={`w-full overflow-hidden rounded-xl border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800 ${className}`}
    >
      {/* Media */}
      {hasMedia ? (
        <Skeleton height={160} borderRadius={0} className="!block" />
      ) : null}

      <div className="space-y-4 p-5">
        {/* Header: avatar + title */}
        <div className="flex items-center gap-3">
          <Skeleton circle height={44} width={44} />
          <div className="flex-1 space-y-2">
            <Skeleton height={14} width="55%" />
            <Skeleton height={10} width="35%" />
          </div>
        </div>

        {/* Body lines */}
        <div className="space-y-2">
          {lineKeys.map((line) => (
            <Skeleton
              key={`line-${line}`}
              height={10}
              width={line === lines - 1 ? '70%' : '100%'}
            />
          ))}
        </div>

        {/* Footer action */}
        <div className="pt-1">
          <Skeleton height={36} width={120} borderRadius={8} />
        </div>
      </div>
    </div>
  );
};

export default CardSkeleton;
