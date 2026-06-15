import React, { type FC } from 'react';

interface HeadCellProps {
  label: string;
  sortField: string;
  sorted: { field: string; rule: 'asc' | 'desc' };
  onSort?: (field: string, rule: 'asc' | 'desc') => void;
  /** Alias for `onSort` used by some datatable pages. */
  sortFn?: (field: string, rule: 'asc' | 'desc') => void;
}

const HeadCell: FC<HeadCellProps> = ({
  label,
  onSort,
  sortFn,
  sortField,
  sorted,
}) => {
  if (!label) {
    throw new Error('label prop is required!');
  }

  const handleSort = onSort ?? sortFn;
  const isSorted = sorted.field === sortField;

  return (
    <div className="flex items-center justify-between gap-4 font-sans">
      <span className="text-xs font-medium uppercase text-muted-400 dark:text-muted-500">
        {label}
      </span>
      {handleSort && (
        <div className="flex flex-col">
          <svg
            onClick={() => handleSort(sortField, 'asc')}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                handleSort(sortField, 'asc');
              }
            }}
            fill="none"
            role="button"
            tabIndex={0}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className={`h-2.5 w-2.5 cursor-pointer fill-none ${
              sorted.rule === 'asc' && isSorted
                ? 'text-primary-500'
                : 'text-muted-400'
            }`}
          >
            <path d="M5 15l7-7 7 7"></path>
          </svg>
          <svg
            onClick={() => handleSort(sortField, 'desc')}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                handleSort(sortField, 'desc');
              }
            }}
            fill="none"
            role="button"
            tabIndex={0}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className={`h-2.5 w-2.5 cursor-pointer fill-none ${
              sorted.rule === 'desc' && isSorted
                ? 'text-primary-500'
                : 'text-muted-400'
            }`}
          >
            <path d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
      )}
    </div>
  );
};

export default HeadCell;
