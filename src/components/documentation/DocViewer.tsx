import React, { type FC, useState } from 'react';
import { Icon } from '@iconify/react';
import Card from '@/components/elements/base/card/Card';
import CodeHighlight from '@/components/documentation/CodeHighlight';

interface DocViewerProps {
  title?: string;
  content?: string;
  type?: {
    name: string;
    values: string[];
    default?: string;
    required?: boolean;
  };
  code: string;
  children?: React.ReactNode;
}

const DocViewer: FC<DocViewerProps> = ({ title, type, code, children }) => {
  const [codeOpen, setCodeOpen] = useState(false);
  return (
    <div className="relative flex flex-col gap-4 rounded-lg border border-muted-200 p-4 dark:border-muted-800">
      <Card color="contrast" className="p-6">
        <div className="mb-4 flex flex-col justify-between md:flex-row md:items-center">
          <h3
            id={`${title?.toLowerCase().split(' ').join('-')}-docs`}
            className="mb-4 font-sans text-xl font-light text-muted-800 dark:text-muted-100 md:mb-0"
          >
            {title}
          </h3>
          <div className="flex max-w-[160px] rounded-lg bg-muted-200/[.5] p-1 transition hover:bg-muted-200 dark:bg-muted-800 dark:hover:bg-muted-800/[.7]">
            <nav className="flex w-full gap-2" aria-label="Tabs" role="tablist">
              <button
                type="button"
                className={`w-full md:w-auto ${
                  !codeOpen
                    ? 'bg-white text-muted-700 shadow-sm dark:bg-muted-950/80 dark:text-muted-100'
                    : 'text-muted-500 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-300'
                } w-16 rounded-md px-3 py-2 text-xs font-medium `}
                role="tab"
                onClick={() => setCodeOpen(false)}
              >
                Preview
              </button>
              <button
                type="button"
                className={`w-full md:w-auto ${
                  codeOpen
                    ? 'bg-white text-muted-700 shadow-sm dark:bg-muted-950/80 dark:text-muted-100'
                    : 'text-muted-500 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-300'
                } w-16 rounded-md px-3 py-2 text-xs font-medium `}
                role="tab"
                onClick={() => setCodeOpen(true)}
              >
                Code
              </button>
            </nav>
          </div>
        </div>
        {type ? (
          <div className="my-4">
            <div className="inline-flex w-full flex-col gap-4 rounded-lg border border-muted-200 py-2 pe-2 ps-2 text-xs text-primary-500 dark:border-muted-800 md:w-auto md:flex-row md:items-center md:pe-6">
              <span
                data-tooltip
                data-tooltip-content={`This prop is ${
                  type.required ? 'required and has to be set' : 'optional'
                }. ${
                  type.default ? `The default value is <${type.default}>.` : ''
                }`}
                className={`relative inline-flex items-center justify-center gap-1 rounded-md border border-muted-200 bg-muted-100 px-3 py-1.5 font-sans text-muted-600 transition-colors duration-300 dark:border-muted-800 dark:bg-muted-900 dark:text-muted-200 md:justify-start ${
                  type.required
                    ? 'hover:!border-danger-500 hover:!bg-danger-500 hover:!text-white'
                    : 'hover:!border-success-500 hover:!bg-success-500 hover:!text-white'
                }`}
              >
                <span className="pointer-events-none">{type.name}</span>
                <Icon icon="lucide:help-circle" className="h-3 w-3" />
              </span>
              <code>
                {type.values.map((value, index) => (
                  <span key={value}>
                    {value} {index < type.values.length - 1 ? ' | ' : ''}{' '}
                  </span>
                ))}
              </code>
            </div>
          </div>
        ) : (
          ''
        )}
        <div>{children}</div>
      </Card>

      {codeOpen && <CodeHighlight code={code} />}
    </div>
  );
};

export default DocViewer;
