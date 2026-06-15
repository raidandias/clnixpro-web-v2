import React, { type FC } from 'react';
import { Icon } from '@iconify/react';
import useSearch from '@/hooks/useSearch';
import Image from 'next/image';

interface SearchResultsProps {
  id: string;
  searchTerm: string;
}

const SearchResults: FC<SearchResultsProps> = ({ searchTerm, id }) => {
  const { data: searchResults } = useSearch(searchTerm);

  return (
    <div
      id={`${id}-static-results`}
      className={`slimscroll absolute start-0 top-12 z-[5] max-h-[285px] w-full overflow-y-auto rounded-lg border border-muted-200 bg-white p-2 shadow-lg shadow-muted-300/30 transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30 ${
        searchTerm.length > 0
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : ' pointer-events-none translate-y-[5px]  opacity-0 '
      }`}
    >
      {searchResults.length > 0 ? (
        <>
          {searchResults.map((result, i) => (
            <a
              key={i}
              href={result.href}
              className="group flex items-center gap-2 rounded-lg p-2 transition-all duration-300 hover:bg-muted-100"
            >
              {result.photoUrl && !result.icon && (
                <Image
                  className={`${
                    result.type === 'user' ? 'mask mask-blob' : 'mask mask-hex'
                  }`}
                  height={38}
                  width={38}
                  src={result.photoUrl as string}
                  alt=""
                />
              )}
              {result.icon && !result.photoUrl && (
                <div className="mask mask-blob flex h-9 w-9 items-center justify-center bg-primary-500/10 text-xs font-bold text-primary-500 dark:bg-primary-500/20">
                  <Icon icon={result.icon} className="h-4 w-4" />
                </div>
              )}
              {!result.icon && !result.photoUrl && (
                <div className="mask mask-blob flex h-9 w-9 items-center justify-center bg-primary-500/10 text-xs font-bold text-primary-500 dark:bg-primary-500/20">
                  <span>{result.title.charAt(0)}</span>
                </div>
              )}
              <div className="font-sans">
                <span className="block text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                  {result.title}
                </span>
                <span className=" block text-xs leading-tight text-muted-400">
                  {result.content}
                </span>
              </div>
              <div className="me-2 ms-auto">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Icon
                    icon="lucide:arrow-right"
                    className="h-3 w-3 -translate-x-1 text-primary-500 transition-transform duration-300 group-hover:translate-x-0"
                  />
                </div>
              </div>
            </a>
          ))}
        </>
      ) : (
        <div className="flex min-h-[255px] items-center justify-center px-8">
          <div className="text-center font-sans">
            <Icon
              icon="ph:robot-duotone"
              className="mx-auto mb-2 h-12 w-12 text-muted-400"
            />
            <h3 className="font-medium text-muted-800 dark:text-muted-100">
              No Matching Results
            </h3>
            <p className="mx-auto max-w-[420px] text-sm text-muted-400">
              Sorry, we couldn&lsquo;t find any matching records. Please try
              different search terms.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
