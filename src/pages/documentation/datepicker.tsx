import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import DatepickerState from '@/documentation/elements/datepicker/datepicker-state';
import DatepickerStateExample from '@/documentation/elements/datepicker/datepicker-state-example';
import DatepickerShapes from '@/documentation/elements/datepicker/datepicker-shapes';
import DatepickerShapesExample from '@/documentation/elements/datepicker/datepicker-shapes-example';
import DatepickerSizes from '@/documentation/elements/datepicker/datepicker-sizes';
import DatepickerSizesExample from '@/documentation/elements/datepicker/datepicker-sizes-example';
import DatepickerIcon from '@/documentation/elements/datepicker/datepicker-icon';
import DatepickerIconExample from '@/documentation/elements/datepicker/datepicker-icon-example';
import DatepickerColors from '@/documentation/elements/datepicker/datepicker-colors';
import DatepickerColorsExample from '@/documentation/elements/datepicker/datepicker-colors-example';
import DatepickerDisabled from '@/documentation/elements/datepicker/datepicker-disabled';
import DatepickerDisabledExample from '@/documentation/elements/datepicker/datepicker-disabled-example';
import DatepickerLoading from '@/documentation/elements/datepicker/datepicker-loading';
import DatepickerLoadingExample from '@/documentation/elements/datepicker/datepicker-loading-example';
import Props from '@/documentation/elements/datepicker/datepicker-props';

const Datepicker = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Datepicker',
      href: '#',
    },
  ];
  return (
    <Layout title="Datepicker" color="muted">
      <DocContainer title="Datepicker" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={DatepickerStateExample}
          type={{
            name: 'onChange',
            values: ['() => void'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Datepickers state is handled by the parent component. The parent
              component should pass the <code>value</code> prop and the{' '}
              <code>onChange</code> function to the datepicker.
            </p>
          </div>
          <DatepickerState />
        </DocViewer>

        <DocViewer
          title="Shapes"
          code={DatepickerShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Datepickers are an important form control that allows user to
              select a date. Therefore, they help users entering data and
              submitting forms. Datepickers can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <DatepickerShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={DatepickerSizesExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Datepickers can be used in different contexts. Therefore, you
              might need to change their size. Datepickers can have different
              sizes using the <code>size</code> prop.
            </p>
          </div>
          <DatepickerSizes />
        </DocViewer>

        <DocViewer
          title="With icon"
          code={DatepickerIconExample}
          type={{
            name: 'icon',
            values: ['string | iconifyIcon'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              If you ever need to add an icon to your datepicker, you can use
              the <code>icon</code> prop to insert an icon inside your
              datepicker input.
            </p>
          </div>
          <DatepickerIcon />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={DatepickerColorsExample}
          type={{
            name: 'color',
            values: ['default', 'contrast', 'muted', 'mutedContrast'],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Datepickers can have different colors, based on the how you want
              them to look or the global contrast. Datepickers can have
              different colors using the <code>color</code> prop.
            </p>
          </div>
          <DatepickerColors />
        </DocViewer>

        <DocViewer
          title="Disabled state"
          code={DatepickerDisabledExample}
          type={{
            name: 'disabled',
            values: ['disabled attribute'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Datepicker can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes datepicker inputs
              unclickable and adds opacity on top of it to represent the
              disabled state.
            </p>
          </div>
          <DatepickerDisabled />
        </DocViewer>

        <DocViewer
          title="Loading state"
          code={DatepickerLoadingExample}
          type={{
            name: 'loading',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Datepicker can be shown in a loading state using the{' '}
              <code>loading</code> prop. This makes datepicker inputs
              unclickable to represent the loading state.
            </p>
          </div>
          <DatepickerLoading />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all datepicker props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/textarea"
          prevLabel="Textareas"
          nextHref="/documentation/checkbox"
          nextLabel="Checboxes"
        />
      </DocContainer>
    </Layout>
  );
};

export default Datepicker;
