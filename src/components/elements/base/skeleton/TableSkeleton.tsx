import React, { type FC } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface TableSkeletonProps {
  rows?: number;
  cols?: number;
  className?: string;
}

const TableSkeleton: FC<TableSkeletonProps> = ({
  rows = 5,
  cols = 4,
  className = '',
}) => {
  const rowKeys = Array.from({ length: rows }, (_, index) => index);
  const colKeys = Array.from({ length: cols }, (_, index) => index);

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Carregando tabela"
      className={`w-full overflow-hidden rounded-lg border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800 ${className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-muted-200 bg-muted-50 px-4 py-3 dark:border-muted-700 dark:bg-muted-900/40">
        {colKeys.map((col) => (
          <div key={`head-${col}`} className="flex-1">
            <Skeleton height={14} width="60%" />
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="divide-y divide-muted-200 dark:divide-muted-700">
        {rowKeys.map((row) => (
          <div
            key={`row-${row}`}
            className="flex items-center gap-4 px-4 py-4"
          >
            {colKeys.map((col) => (
              <div key={`cell-${row}-${col}`} className="flex-1">
                <Skeleton height={12} width={col === 0 ? '80%' : '90%'} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableSkeleton;
