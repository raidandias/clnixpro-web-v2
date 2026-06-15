import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';

import ListboxState from '@/documentation/elements/listbox/listbox-state';
import ListboxStateExample from '@/documentation/elements/listbox/listbox-state-example';
import ListboxShapes from '@/documentation/elements/listbox/listbox-shapes';
import ListboxShapesExample from '@/documentation/elements/listbox/listbox-shapes-example';
import ListboxSizes from '@/documentation/elements/listbox/listbox-sizes';
import ListboxSizesExample from '@/documentation/elements/listbox/listbox-sizes-example';
import ListboxColors from '@/documentation/elements/listbox/listbox-colors';
import ListboxColorsExample from '@/documentation/elements/listbox/listbox-colors-example';
import ListboxDisabled from '@/documentation/elements/listbox/listbox-disabled';
import ListboxDisabledExample from '@/documentation/elements/listbox/listbox-disabled-example';
import ListboxLoading from '@/documentation/elements/listbox/listbox-loading';
import ListboxLoadingExample from '@/documentation/elements/listbox/listbox-loading-example';
import ListboxIcon from '@/documentation/elements/listbox/listbox-icon';
import ListboxIconExample from '@/documentation/elements/listbox/listbox-icon-example';
import ListboxImage from '@/documentation/elements/listbox/listbox-image';
import ListboxImageExample from '@/documentation/elements/listbox/listbox-image-example';
import Props from '@/documentation/elements/listbox/listbox-props';

const Listbox = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Listboxes',
      href: '#',
    },
  ];
  return (
    <Layout title="Listbox" color="muted">
      <DocContainer title="Listboxes" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={ListboxStateExample}
          type={{
            name: 'selected',
            values: ['object'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes state is handled by the parent component. The parent
              component should pass the <code>selected</code> item and the{' '}
              <code>setSelected</code> function to the Listbox. The selected
              item should be an object with a name property. The setSelected
              function should be a function that takes an object with a name
              property as an argument.
            </p>
          </div>
          <ListboxState />
        </DocViewer>

        <DocViewer
          title="Shapes"
          code={ListboxShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes create modern and engaging searchable select boxes,
              greatly enhancing the user experience. The below example is an
              implementation of{' '}
              <DocLink href="https://headlessui.com/react/">
                Headless UI
              </DocLink>
              . These listboxes can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <ListboxShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={ListboxSizesExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes can be used in different contexts. Therefore, you might
              need to change their size. Listboxes can have different sizes
              using the <code>size</code> prop.
            </p>
          </div>
          <ListboxSizes />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={ListboxColorsExample}
          type={{
            name: 'color',
            values: ['default', 'contrast', 'muted', 'mutedContrast'],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes can have different color, based on the how you want them
              to look or the global contrast. Listboxes can have different
              colors using the <code>color</code> prop.
            </p>
          </div>
          <ListboxColors />
        </DocViewer>

        <DocViewer
          title="Disabled"
          code={ListboxDisabledExample}
          type={{
            name: 'disabled',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes listboxes unclickable and
              adds opacity on top of it to represent the disabled state.
            </p>
          </div>
          <ListboxDisabled />
        </DocViewer>

        <DocViewer
          title="Loading"
          code={ListboxLoadingExample}
          type={{
            name: 'loading',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes can be shown in a loading state using the{' '}
              <code>loading</code> prop. This makes listboxes unclickable to
              represent the loading state.
            </p>
          </div>
          <ListboxLoading />
        </DocViewer>

        <DocViewer
          title="Icon"
          code={ListboxIconExample}
          type={{
            name: 'ListboxItem',
            values: ['object'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes can be enhanced using icons. Any list containing icons
              passed to the listbox will produce an icon listbox.
            </p>
          </div>
          <ListboxIcon />
        </DocViewer>

        <DocViewer
          title="Image"
          code={ListboxImageExample}
          type={{
            name: 'ListboxItem',
            values: ['object'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Listboxes can be enhanced using images. Any list containing images
              passed to the listbox will produce an image listbox.
            </p>
          </div>
          <ListboxImage />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all listbox props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/select"
          prevLabel="Selects"
          nextHref="/documentation/textarea"
          nextLabel="Textareas"
        />
      </DocContainer>
    </Layout>
  );
};

export default Listbox;
