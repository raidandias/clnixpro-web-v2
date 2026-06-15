import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';

import ComboBoxState from '@/documentation/elements/combobox/combobox-state';
import ComboBoxStateExample from '@/documentation/elements/combobox/combobox-state-example';
import ComboBoxShapes from '@/documentation/elements/combobox/combobox-shapes';
import ComboBoxShapesExample from '@/documentation/elements/combobox/combobox-shapes-example';
import ComboBoxSizes from '@/documentation/elements/combobox/combobox-sizes';
import ComboBoxSizesExample from '@/documentation/elements/combobox/combobox-sizes-example';
import ComboBoxColors from '@/documentation/elements/combobox/combobox-colors';
import ComboBoxColorsExample from '@/documentation/elements/combobox/combobox-colors-example';
import ComboBoxDisabled from '@/documentation/elements/combobox/combobox-disabled';
import ComboBoxDisabledExample from '@/documentation/elements/combobox/combobox-disabled-example';
import ComboBoxLoading from '@/documentation/elements/combobox/combobox-loading';
import ComboBoxLoadingExample from '@/documentation/elements/combobox/combobox-loading-example';
import ComboBoxIcon from '@/documentation/elements/combobox/combobox-icon';
import ComboBoxIconExample from '@/documentation/elements/combobox/combobox-icon-example';
import ComboBoxImage from '@/documentation/elements/combobox/combobox-image';
import ComboBoxImageExample from '@/documentation/elements/combobox/combobox-image-example';
import Props from '@/documentation/elements/combobox/combobox-props';

const ComboBox = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Comboboxes',
      href: '#',
    },
  ];
  return (
    <Layout title="Combobox" color="muted">
      <DocContainer title="Comboboxes" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={ComboBoxStateExample}
          type={{
            name: 'selected',
            values: ['object'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes state is handled by the parent component. The parent
              component should pass the <code>selected</code> item and the{' '}
              <code>setSelected</code> function to the combo box. The selected
              item should be an object with a name property. The setSelected
              function should be a function that takes an object with a name
              property as an argument.
            </p>
          </div>
          <ComboBoxState />
        </DocViewer>

        <DocViewer
          title="Shapes"
          code={ComboBoxShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes create modern and engaging select boxes, greatly
              enhancing the user experience. The below example is an
              implementation of{' '}
              <DocLink href="https://headlessui.com/react/">
                Headless UI
              </DocLink>
              . These combo boxes can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <ComboBoxShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={ComboBoxSizesExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes can be used in different contexts. Therefore, you
              might need to change their size. Combo boxes can have different
              sizes using the <code>size</code> prop.
            </p>
          </div>
          <ComboBoxSizes />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={ComboBoxColorsExample}
          type={{
            name: 'color',
            values: ['default', 'contrast', 'muted', 'mutedContrast'],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes can have different color, based on the how you want
              them to look or the global contrast. Combo boxes can have
              different colors using the <code>color</code> prop.
            </p>
          </div>
          <ComboBoxColors />
        </DocViewer>

        <DocViewer
          title="Disabled"
          code={ComboBoxDisabledExample}
          type={{
            name: 'disabled',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes combo boxes unclickable and
              adds opacity on top of it to represent the disabled state.
            </p>
          </div>
          <ComboBoxDisabled />
        </DocViewer>

        <DocViewer
          title="Loading"
          code={ComboBoxLoadingExample}
          type={{
            name: 'loading',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes can be shown in a loading state using the{' '}
              <code>loading</code> prop. This makes combo boxes unclickable to
              represent the loading state.
            </p>
          </div>
          <ComboBoxLoading />
        </DocViewer>

        <DocViewer
          title="Icon"
          code={ComboBoxIconExample}
          type={{
            name: 'ComboBoxItem',
            values: ['object'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes can be enhanced using icons. Any list containing icons
              passed to the combo box will produce an icon combo box.
            </p>
          </div>
          <ComboBoxIcon />
        </DocViewer>

        <DocViewer
          title="Image"
          code={ComboBoxImageExample}
          type={{
            name: 'ComboBoxItem',
            values: ['object'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Combo boxes can be enhanced using images. Any list containing
              images passed to the combo box will produce an image combo box.
            </p>
          </div>
          <ComboBoxImage />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all combobox props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/tooltip"
          prevLabel="Tooltips"
          nextHref="/documentation/input"
          nextLabel="Inputs"
        />
      </DocContainer>
    </Layout>
  );
};

export default ComboBox;
