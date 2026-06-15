import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import ProgressSizes from '@/documentation/elements/progress/progress-sizes';
import ProgressSizesExample from '@/documentation/elements/progress/progress-sizes-example';
import ProgressColors from '@/documentation/elements/progress/progress-colors';
import ProgressColorsExample from '@/documentation/elements/progress/progress-colors-example';
import ProgressIndeterminate from '@/documentation/elements/progress/progress-indeterminate';
import ProgressIndeterminateExample from '@/documentation/elements/progress/progress-indeterminate-example';
import ProgressCircleSizes from '@/documentation/elements/progress/progress-circle-sizes';
import ProgressCircleSizesExample from '@/documentation/elements/progress/progress-circle-sizes-example';
import ProgressCircleThickness from '@/documentation/elements/progress/progress-circle-thickness';
import ProgressCircleThicknessExample from '@/documentation/elements/progress/progress-circle-thickness-example';
import ProgressCircleColors from '@/documentation/elements/progress/progress-circle-colors';
import ProgressCircleColorsExample from '@/documentation/elements/progress/progress-circle-colors-example';
import BarProps from '@/documentation/elements/progress/progress-props';
import CircleProps from '@/documentation/elements/progress/progress-circle-props';

const Progress = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Progress',
      href: '#',
    },
  ];
  return (
    <Layout title="Progress" color="muted">
      <DocContainer title="Progress" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Bar sizes"
          code={ProgressSizesExample}
          type={{
            name: 'size',
            values: ['xs', 'sm', 'md', 'lg', 'xl'],
            default: 'sm',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Progress bars are an important element in web applications as they
              allow to display the progress of a task or a process. Progress
              bars can have different sizes using the <code>size</code> prop.
            </p>
          </div>
          <ProgressSizes />
        </DocViewer>

        <DocViewer
          title="Bar colors"
          code={ProgressColorsExample}
          type={{
            name: 'color',
            values: ['primary', 'info', 'success', 'warning', 'danger'],
            default: 'primary',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Progress bars are an important element in web applications as they
              allow to display the progress of a task or a process. Progress
              bars can have different colors using the <code>color</code> prop.
            </p>
          </div>
          <ProgressColors />
        </DocViewer>

        <DocViewer
          title="Bar indeterminate"
          code={ProgressIndeterminateExample}
          type={{
            name: 'value',
            values: ['number'],
            default: 'null',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Progress bars can be shown in an indeterminate state by omitting
              the <code>value</code> prop. This will make them play an animation
              to indicate that the progress status is unknown.
            </p>
          </div>
          <ProgressIndeterminate />
        </DocViewer>

        <DocViewer
          title="Circle sizes"
          code={ProgressCircleSizesExample}
          type={{
            name: 'size',
            values: ['number'],
            default: '60',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Progress bars can also have the shape of a circle. Circle progress
              bars size can be controlled using the <code>size</code> prop.
            </p>
          </div>
          <ProgressCircleSizes />
        </DocViewer>

        <DocViewer
          title="Circle thickness"
          code={ProgressCircleThicknessExample}
          type={{
            name: 'thickness',
            values: ['number'],
            default: '4',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Being an svg interactive element, progresss circles thickness can
              be controlled using the <code>thickness</code> prop. This prop
              leverages the native svg stroke width property.
            </p>
          </div>
          <ProgressCircleThickness />
        </DocViewer>

        <DocViewer
          title="Circle colors"
          code={ProgressCircleColorsExample}
          type={{
            name: 'colors',
            values: ['none', 'primary', 'info', 'success', 'warning', 'danger'],
            default: 'none',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Progress circles inherit the color that has been set on their
              container. You can use any Tailwind CSS color on a progress
              circle.
            </p>
          </div>
          <ProgressCircleColors />
        </DocViewer>

        <DocProps
          title="Bar props"
          subtitle="Contains all progress bar props."
          props={BarProps}
        />
        <DocProps
          title="Circle props"
          subtitle="Contains all progress circle props."
          props={CircleProps}
        />

        <DocNavigation
          prevHref="/documentation/modal"
          prevLabel="Modal dialogs"
          nextHref="/documentation/table"
          nextLabel="Tables"
        />
      </DocContainer>
    </Layout>
  );
};

export default Progress;
