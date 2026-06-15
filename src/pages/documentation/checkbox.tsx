import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import CheckboxState from '@/documentation/elements/checkbox/checkbox-state';
import CheckboxStateExample from '@/documentation/elements/checkbox/checkbox-state-example';
import CheckboxShapes from '@/documentation/elements/checkbox/checkbox-shapes';
import CheckboxShapesExample from '@/documentation/elements/checkbox/checkbox-shapes-example';
import CheckboxPrimary from '@/documentation/elements/checkbox/checkbox-primary';
import CheckboxPrimaryExample from '@/documentation/elements/checkbox/checkbox-primary-example';
import CheckboxInfo from '@/documentation/elements/checkbox/checkbox-info';
import CheckboxInfoExample from '@/documentation/elements/checkbox/checkbox-info-example';
import CheckboxSuccess from '@/documentation/elements/checkbox/checkbox-success';
import CheckboxSuccessExample from '@/documentation/elements/checkbox/checkbox-success-example';
import CheckboxWarning from '@/documentation/elements/checkbox/checkbox-warning';
import CheckboxWarningExample from '@/documentation/elements/checkbox/checkbox-warning-example';
import CheckboxDanger from '@/documentation/elements/checkbox/checkbox-danger';
import CheckboxDangerExample from '@/documentation/elements/checkbox/checkbox-danger-example';
import CheckboxHeadless from '@/documentation/elements/checkbox/checkbox-headless';
import CheckboxHeadlessExample from '@/documentation/elements/checkbox/checkbox-headless-example';
import Props from '@/documentation/elements/checkbox/checkbox-props';
import HeadlessProps from '@/documentation/elements/checkbox/checkbox-headless-props';

const Checkbox = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Checkboxes',
      href: '#',
    },
  ];
  return (
    <Layout title="Checkbox" color="muted">
      <DocContainer title="Checkboxes" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={CheckboxStateExample}
          type={{
            name: 'checked',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Checboxes state is managed using the <code>checked</code> prop and
              the <code>onChange</code> event handler combined with the{' '}
              <code>useState</code> React hook. Use the <code>useEffect</code>{' '}
              React hook to update the initial state of the checkbox. When using
              this method, you should omit the <code>name</code> prop.
            </p>
          </div>
          <CheckboxState />
        </DocViewer>

        <DocViewer
          title="Shapes"
          code={CheckboxShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Checkboxes are an important form control that allows users to
              select one or more options. Therefore, they are important elements
              when creating forms. Checkboxes can have different shapes using
              the <code>shape</code> prop.
            </p>
          </div>
          <CheckboxShapes />
        </DocViewer>

        <DocViewer
          title="Primary color"
          code={CheckboxPrimaryExample}
          type={{
            name: 'color',
            values: [
              'default',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Checkboxes can have different colors. You can pick a color within
              the predefined ones. To change a checkbox color, use the{' '}
              <code>color</code> prop. Below are examples of{' '}
              <code>primary</code> checkboxes.
            </p>
          </div>
          <CheckboxPrimary />
        </DocViewer>

        <DocViewer
          title="Info color"
          code={CheckboxInfoExample}
          type={{
            name: 'color',
            values: [
              'default',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Checkboxes can have different colors. You can pick a color within
              the predefined ones. To change a checkbox color, use the{' '}
              <code>color</code> prop. Below are examples of <code>info</code>{' '}
              checkboxes.
            </p>
          </div>
          <CheckboxInfo />
        </DocViewer>

        <DocViewer
          title="Success color"
          code={CheckboxSuccessExample}
          type={{
            name: 'color',
            values: [
              'default',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Checkboxes can have different colors. You can pick a color within
              the predefined ones. To change a checkbox color, use the{' '}
              <code>color</code> prop. Below are examples of{' '}
              <code>success</code> checkboxes.
            </p>
          </div>
          <CheckboxSuccess />
        </DocViewer>

        <DocViewer
          title="Warning color"
          code={CheckboxWarningExample}
          type={{
            name: 'color',
            values: [
              'default',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Checkboxes can have different colors. You can pick a color within
              the predefined ones. To change a checkbox color, use the{' '}
              <code>color</code> prop. Below are examples of{' '}
              <code>warning</code> checkboxes.
            </p>
          </div>
          <CheckboxWarning />
        </DocViewer>

        <DocViewer
          title="Danger color"
          code={CheckboxDangerExample}
          type={{
            name: 'color',
            values: [
              'default',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Checkboxes can have different colors. You can pick a color within
              the predefined ones. To change a checkbox color, use the{' '}
              <code>color</code> prop. Below are examples of <code>danger</code>{' '}
              checkboxes.
            </p>
          </div>
          <CheckboxDanger />
        </DocViewer>

        <DocViewer
          title="Headless"
          code={CheckboxHeadlessExample}
          type={{
            name: 'value',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Create stunning custom checkboxes using the headless checkbox
              element and designing yourself the exterior look of it.
            </p>
          </div>
          <CheckboxHeadless />
        </DocViewer>

        <DocProps
          title="Checkbox props"
          subtitle="Contains all checkbox props."
          props={Props}
        />
        <DocProps
          title="Headless props"
          subtitle="Contains all headless checkbox props."
          props={HeadlessProps}
        />

        <DocNavigation
          prevHref="/documentation/datepicker"
          prevLabel="Datepickers"
          nextHref="/documentation/radio"
          nextLabel="Radio buttons"
        />
      </DocContainer>
    </Layout>
  );
};

export default Checkbox;
