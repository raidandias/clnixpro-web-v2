import React, { type FC } from 'react';
import { Icon } from '@iconify/react';
import Card from '@/components/elements/base/card/Card';

interface Prop {
  name: string;
  description?: string;
  type: string;
  values?: string[];
  default: string;
  required: boolean;
}

interface DocPropsProps {
  title?: string;
  subtitle?: string;
  props?: Prop[];
  children?: React.ReactNode;
}

const DocProps: FC<DocPropsProps> = ({ title, subtitle, props, children }) => {
  return (
    <div className="relative flex flex-col gap-4 rounded-lg border border-muted-200 p-4 dark:border-muted-800">
      <Card color="contrast" className="p-6">
        <div className="mb-4">
          <h3
            id={`${title?.toLowerCase().split(' ').join('-')}-docs`}
            className="font-sans text-xl font-light text-muted-800 dark:text-muted-100"
          >
            {title}
          </h3>
          <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
            {subtitle}
          </p>
        </div>
        <div className="overflow-x-auto rounded-md border border-muted-200 dark:border-muted-800">
          <table className="w-full">
            <thead>
              <tr>
                <th className="bg-muted-50 px-4 py-3 text-start font-sans text-sm font-medium text-muted-800 dark:bg-muted-900 dark:text-muted-100">
                  Prop
                </th>
                <th className="bg-muted-50 px-4 py-3 text-start font-sans text-sm font-medium text-muted-800 dark:bg-muted-900 dark:text-muted-100">
                  Type
                </th>
                <th className="bg-muted-50 px-4 py-3 text-start font-sans text-sm font-medium text-muted-800 dark:bg-muted-900 dark:text-muted-100">
                  Default
                </th>
              </tr>
            </thead>
            <tbody>
              {props?.map((prop, index) => (
                <tr
                  key={index}
                  className="border-t border-muted-200 dark:border-muted-800"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <code
                        className={`p-1 font-mono text-sm ${
                          prop.required
                            ? 'bg-danger-500/10 text-danger-500 dark:bg-danger-500/20'
                            : 'bg-primary-500/10 text-primary-500 dark:bg-primary-500/20'
                        }`}
                      >
                        {prop.name}
                      </code>
                      {prop.description && (
                        <span
                          data-tooltip
                          data-tooltip-content={prop.description}
                          className="relative flex h-6 w-6 items-center justify-center font-sans text-sm text-muted-500 hover:bg-muted-100"
                        >
                          <Icon icon="lucide:help-circle" className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <code className="bg-muted-100 p-1 font-mono text-sm text-muted-500 dark:bg-muted-800 dark:text-muted-400">
                        {prop.type}
                      </code>
                      {prop.values && (
                        <span
                          data-tooltip
                          data-tooltip-content={`${prop.values.join(' | ')}`}
                          className="relative flex h-6 w-6 items-center justify-center font-sans text-sm text-muted-500 hover:bg-muted-100"
                        >
                          <Icon icon="lucide:help-circle" className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <code className="bg-muted-100 p-1 font-mono text-sm text-muted-500 dark:bg-muted-800 dark:text-muted-400">
                        {prop.default}
                      </code>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {children ? <div className="mt-4">{children}</div> : ''}
      </Card>
    </div>
  );
};

export default DocProps;
