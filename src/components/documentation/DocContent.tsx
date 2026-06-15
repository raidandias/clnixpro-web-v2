import React, { type FC } from 'react';
import Card from '@/components/elements/base/card/Card';

interface DocContentProps {
  title?: string;
  children?: React.ReactNode;
}

const DocContent: FC<DocContentProps> = ({ title, children }) => {
  return (
    <div className="relative flex flex-col gap-4 rounded-lg border border-muted-200 p-4 dark:border-muted-800">
      <Card color="contrast" className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3
            id={`${title?.toLowerCase().split(' ').join('-')}-docs`}
            className="font-sans text-xl font-light text-muted-800 dark:text-muted-100"
          >
            {title}
          </h3>
        </div>
        <div>{children}</div>
      </Card>
    </div>
  );
};

export default DocContent;
