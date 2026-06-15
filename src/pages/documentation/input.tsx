import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import InputState from '@/documentation/elements/input/input-state';
import InputStateExample from '@/documentation/elements/input/input-state-example';
import InputShapes from '@/documentation/elements/input/input-shapes';
import InputShapesExample from '@/documentation/elements/input/input-shapes-example';
import InputSizes from '@/documentation/elements/input/input-sizes';
import InputSizesExample from '@/documentation/elements/input/input-sizes-example';
import InputColors from '@/documentation/elements/input/input-colors';
import InputColorsExample from '@/documentation/elements/input/input-colors-example';
import InputIcon from '@/documentation/elements/input/input-icon';
import InputIconExample from '@/documentation/elements/input/input-icon-example';
import InputDisabled from '@/documentation/elements/input/input-disabled';
import InputDisabledExample from '@/documentation/elements/input/input-disabled-example';
import InputLoading from '@/documentation/elements/input/input-loading';
import InputLoadingExample from '@/documentation/elements/input/input-loading-example';
import InputError from '@/documentation/elements/input/input-error';
import InputErrorExample from '@/documentation/elements/input/input-error-example';
import Props from '@/documentation/elements/input/input-props';

const Input = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Inputs',
      href: '#',
    },
  ];
  return (
    <Layout title="Input" color="muted">
      <DocContainer title="Inputs" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={InputStateExample}
          type={{
            name: 'value',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Inputs state is handled by the parent component. The parent
              component should pass the <code>value</code> prop and the{' '}
              <code>onChange</code> function to the input.
            </p>
          </div>
          <InputState />
        </DocViewer>

        <DocViewer
          title="Shapes"
          code={InputShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Inputs are one of the most used form elements across then entire
              web. They help users entering data and submitting forms. Inputs
              can have different shapes using the <code>shape</code> prop.
            </p>
          </div>
          <InputShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={InputSizesExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Inputs can be used in different contexts. Therefore, you might
              need to change their size. Inputs can have different sizes using
              the <code>size</code> prop.
            </p>
          </div>
          <InputSizes />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={InputColorsExample}
          type={{
            name: 'color',
            values: ['default', 'contrast', 'muted', 'mutedContrast'],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Inputs can have different colors, based on the how you want them
              to look or the global contrast. Inputs can have different colors
              using the <code>color</code> prop.
            </p>
          </div>
          <InputColors />
        </DocViewer>

        <DocViewer
          title="Input icon"
          code={InputIconExample}
          type={{
            name: 'icon',
            values: ['IconifyIcon | string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              If you ever need to add an icon to your input, you can use the{' '}
              <code>icon</code> prop to insert an icon inside your input.
            </p>
          </div>
          <InputIcon />
        </DocViewer>

        <DocViewer
          title="Disabled"
          code={InputDisabledExample}
          type={{
            name: 'disabled',
            values: ['disabled attribute'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Inputs can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes inputs unclickable and adds
              opacity on top of it to represent the disabled state.
            </p>
          </div>
          <InputDisabled />
        </DocViewer>

        <DocViewer
          title="Loading"
          code={InputLoadingExample}
          type={{
            name: 'loading',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-300 dark:text-muted-400">
              Inputs can be shown in a loading state using the{' '}
              <code>loading</code> prop. This makes inputs unclickable to
              represent the loading state.
            </p>
          </div>
          <InputLoading />
        </DocViewer>

        <DocViewer
          title="Error state"
          code={InputErrorExample}
          type={{
            name: 'error',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Inputs can be shown in an error state using the <code>error</code>{' '}
              prop. The string entered in the prop is displayed below the input
              as an error text.
            </p>
          </div>
          <InputError />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all input props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/combobox"
          prevLabel="Combo boxes"
          nextHref="/documentation/select"
          nextLabel="Selects"
        />
      </DocContainer>
    </Layout>
  );
};

export default Input;
