import React, { type FC } from 'react';
import { Icon } from '@iconify/react';
import Card from '@/components/elements/base/card/Card';

interface Slot {
  name: string;
  description?: string;
  required: boolean;
}

interface DocSlotsProps {
  title?: string;
  subtitle?: string;
  slots?: Slot[];
  children?: React.ReactNode;
}

const DocSlots: FC<DocSlotsProps> = ({ title, subtitle, slots, children }) => {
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
                  Slot
                </th>
                <th className="bg-muted-50 px-4 py-3 text-start font-sans text-sm font-medium text-muted-800 dark:bg-muted-900 dark:text-muted-100">
                  Required
                </th>
              </tr>
            </thead>
            <tbody>
              {slots?.map((slot, index) => (
                <tr
                  key={index}
                  className="border-t border-muted-200 dark:border-muted-800"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <code className="bg-primary-500/10 p-1 font-mono text-sm text-primary-500 dark:bg-primary-500/20">
                        {slot.name}
                      </code>
                      {slot.description && (
                        <span
                          data-tooltip
                          data-tooltip-content={slot.description}
                          className="relative flex h-6 w-6 items-center justify-center font-sans text-sm text-muted-500 hover:bg-muted-100"
                        >
                          <Icon icon="lucide:help-circle" className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <span
                        className={`inline-flex items-center justify-center rounded-full px-3 py-1.5 font-sans text-xs ${
                          slot.required
                            ? 'bg-danger-500/10 text-danger-500'
                            : 'bg-muted-100 text-muted-500'
                        }`}
                      >
                        {slot.required ? 'Required' : 'Optional'}
                      </span>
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

export default DocSlots;
