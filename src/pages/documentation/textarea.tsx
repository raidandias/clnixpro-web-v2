import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import TextareaState from '@/documentation/elements/textarea/textarea-state';
import TextareaStateExample from '@/documentation/elements/textarea/textarea-state-example';
import TextareaShapes from '@/documentation/elements/textarea/textarea-shapes';
import TextareaShapesExample from '@/documentation/elements/textarea/textarea-shapes-example';
import TextareaColors from '@/documentation/elements/textarea/textarea-colors';
import TextareaColorsExample from '@/documentation/elements/textarea/textarea-colors-example';
import TextareaDisabled from '@/documentation/elements/textarea/textarea-disabled';
import TextareaDisabledExample from '@/documentation/elements/textarea/textarea-disabled-example';
import TextareaLoading from '@/documentation/elements/textarea/textarea-loading';
import TextareaLoadingExample from '@/documentation/elements/textarea/textarea-loading-example';
import TextareaError from '@/documentation/elements/textarea/textarea-error';
import TextareaErrorExample from '@/documentation/elements/textarea/textarea-error-example';
import Props from '@/documentation/elements/textarea/textarea-props';

const Textarea = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Textareas',
      href: '#',
    },
  ];
  return (
    <Layout title="Textarea" color="muted">
      <DocContainer title="Textareas" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={TextareaStateExample}
          type={{
            name: 'value',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Textareas state is handled by the parent component. The parent
              component should pass the <code>value</code> prop and the{' '}
              <code>onChange</code> function to the textarea.
            </p>
          </div>
          <TextareaState />
        </DocViewer>

        <DocViewer
          title="Shapes"
          code={TextareaShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Textareas are one of the most used form elements across then
              entire web. They help users entering data and submitting forms.
              Textareas can have different shapes using the <code>shape</code>{' '}
              prop.
            </p>
          </div>
          <TextareaShapes />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={TextareaColorsExample}
          type={{
            name: 'color',
            values: ['default', 'contrast', 'muted', 'mutedContrast'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Textareas can have different colors, based on the how you want
              them to look or the global contrast. Textareas can have different
              colors using the <code>color</code> prop.
            </p>
          </div>
          <TextareaColors />
        </DocViewer>

        <DocViewer
          title="Disabled"
          code={TextareaDisabledExample}
          type={{
            name: 'disabled',
            values: ['disabled attribute'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Textareas can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes textareas unclickable and
              adds opacity on top of it to represent the disabled state.
            </p>
          </div>
          <TextareaDisabled />
        </DocViewer>

        <DocViewer
          title="Loading"
          code={TextareaLoadingExample}
          type={{
            name: 'loading',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Textareas can be shown in a loading state using the{' '}
              <code>loading</code> prop. This makes textareas unclickable to
              represent the loading state.
            </p>
          </div>
          <TextareaLoading />
        </DocViewer>

        <DocViewer
          title="Error"
          code={TextareaErrorExample}
          type={{
            name: 'error',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Textareas can be shown in an error state using the{' '}
              <code>error</code> prop. The string entered in the prop is
              displayed below the textarea as an error text.
            </p>
          </div>
          <TextareaError />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all textarea props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/listbox"
          prevLabel="Listboxes"
          nextHref="/documentation/datepicker"
          nextLabel="Datepickers"
        />
      </DocContainer>
    </Layout>
  );
};

export default Textarea;
