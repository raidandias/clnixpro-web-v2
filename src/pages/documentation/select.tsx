import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import SelectState from '@/documentation/elements/select/select-state';
import SelectStateExample from '@/documentation/elements/select/select-state-example';
import SelectShapes from '@/documentation/elements/select/select-shapes';
import SelectShapesExample from '@/documentation/elements/select/select-shapes-example';
import SelectSizes from '@/documentation/elements/select/select-sizes';
import SelectSizesExample from '@/documentation/elements/select/select-sizes-example';
import SelectColors from '@/documentation/elements/select/select-colors';
import SelectColorsExample from '@/documentation/elements/select/select-colors-example';
import SelectIcon from '@/documentation/elements/select/select-icon';
import SelectIconExample from '@/documentation/elements/select/select-icon-example';
import SelectDisabled from '@/documentation/elements/select/select-disabled';
import SelectDisabledExample from '@/documentation/elements/select/select-disabled-example';
import SelectLoading from '@/documentation/elements/select/select-loading';
import SelectLoadingExample from '@/documentation/elements/select/select-loading-example';
import SelectError from '@/documentation/elements/select/select-error';
import SelectErrorExample from '@/documentation/elements/select/select-error-example';
import Props from '@/documentation/elements/select/select-props';

const Select = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Selects',
      href: '#',
    },
  ];
  return (
    <Layout title="Select" color="muted">
      <DocContainer title="Selects" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={SelectStateExample}
          type={{
            name: 'value',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Selects state is handled by the parent component. The parent
              component should pass the <code>value</code> prop and the{' '}
              <code>onChange</code> function to the select. Select options are
              passed as an array of strings or objects with a <code>label</code>{' '}
              and <code>value</code> property.
            </p>
          </div>
          <SelectState />
        </DocViewer>

        <DocViewer
          title="Shapes"
          code={SelectShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Selects are one of the most used form elements across then entire
              web. They help users entering data and submitting forms. Selects
              can have different shapes using the <code>shape</code> prop.
            </p>
          </div>
          <SelectShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={SelectSizesExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Selects can be used in different contexts. Therefore, you might
              need to change their size. Selects can have different sizes using
              the <code>size</code> prop.
            </p>
          </div>
          <SelectSizes />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={SelectColorsExample}
          type={{
            name: 'color',
            values: ['default', 'defaultContrast', 'muted', 'mutedContrast'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Selects can have different colors, based on the how you want them
              to look or the global contrast. Selects can have different colors
              using the <code>color</code> prop.
            </p>
          </div>
          <SelectColors />
        </DocViewer>

        <DocViewer
          title="Icon"
          code={SelectIconExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              If you ever need to add an icon to your select, you can use the{' '}
              <code>icon</code> prop to insert an icon inside your select.
            </p>
          </div>
          <SelectIcon />
        </DocViewer>

        <DocViewer
          title="Disabled"
          code={SelectDisabledExample}
          type={{
            name: 'disabled',
            values: ['disabled attribute'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Selects can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes selects unclickable and
              adds opacity on top of it to represent the disabled state.
            </p>
          </div>
          <SelectDisabled />
        </DocViewer>

        <DocViewer
          title="Loading"
          code={SelectLoadingExample}
          type={{
            name: 'loading',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Selects can be shown in a loading state using the{' '}
              <code>loading</code> prop. This makes selects unclickable to
              represent the loading state.
            </p>
          </div>
          <SelectLoading />
        </DocViewer>

        <DocViewer
          title="Error"
          code={SelectErrorExample}
          type={{
            name: 'error',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Selects can be shown in an error state using the{' '}
              <code>error</code> prop. The string entered in the prop is
              displayed below the input as an error text.
            </p>
          </div>
          <SelectError />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all select props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/input"
          prevLabel="Inputs"
          nextHref="/documentation/listbox"
          nextLabel="Listboxes"
        />
      </DocContainer>
    </Layout>
  );
};

export default Select;
