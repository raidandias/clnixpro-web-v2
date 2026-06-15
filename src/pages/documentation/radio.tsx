import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import RadioState from '@/documentation/elements/radio/radio-state';
import RadioStateExample from '@/documentation/elements/radio/radio-state-example';
import RadioDefault from '@/documentation/elements/radio/radio-default';
import RadioDefaultExample from '@/documentation/elements/radio/radio-default-example';
import RadioPrimary from '@/documentation/elements/radio/radio-primary';
import RadioPrimaryExample from '@/documentation/elements/radio/radio-primary-example';
import RadioInfo from '@/documentation/elements/radio/radio-info';
import RadioInfoExample from '@/documentation/elements/radio/radio-info-example';
import RadioSuccess from '@/documentation/elements/radio/radio-success';
import RadioSuccessExample from '@/documentation/elements/radio/radio-success-example';
import RadioWarning from '@/documentation/elements/radio/radio-warning';
import RadioWarningExample from '@/documentation/elements/radio/radio-warning-example';
import RadioDanger from '@/documentation/elements/radio/radio-danger';
import RadioDangerExample from '@/documentation/elements/radio/radio-danger-example';
import RadioHeadless from '@/documentation/elements/radio/radio-headless';
import RadioHeadlessExample from '@/documentation/elements/radio/radio-headless-example';
import Props from '@/documentation/elements/radio/radio-props';
import HeadlessProps from '@/documentation/elements/radio/radio-headless-props';

const Radio = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Radios',
      href: '#',
    },
  ];
  return (
    <Layout title="Radio" color="muted">
      <DocContainer title="Radios" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State management"
          code={RadioStateExample}
          type={{
            name: 'checked',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Radio button state is managed using the <code>checked</code> prop
              and the <code>onChange</code> event handler combined with the{' '}
              <code>useState</code> React hook. Use the <code>useEffect</code>{' '}
              React hook to update the initial state of the radio. When using
              this method, you should omit the <code>name</code> prop.
            </p>
          </div>
          <RadioState />
        </DocViewer>

        <DocViewer
          title="Default color"
          code={RadioDefaultExample}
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
              Radio buttons are an important form control that allows users to
              select one or more options. Therefore, they are important elements
              when creating forms. Radio buttons can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>default</code> radio buttons.
            </p>
          </div>
          <RadioDefault />
        </DocViewer>

        <DocViewer
          title="Primary color"
          code={RadioPrimaryExample}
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
              Radio buttons are an important form control that allows user to
              select one or more options. Therefore, they are important elements
              when creating forms. Radio buttons can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>primary</code> radio buttons.
            </p>
          </div>
          <RadioPrimary />
        </DocViewer>

        <DocViewer
          title="Info color"
          code={RadioInfoExample}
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
              Radio buttons are an important form control that allows user to
              select one or more options. Therefore, they are important elements
              when creating forms. Radio buttons can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>info</code> radio buttons.
            </p>
          </div>
          <RadioInfo />
        </DocViewer>

        <DocViewer
          title="Success color"
          code={RadioSuccessExample}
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
              Radio buttons are an important form control that allows user to
              select one or more options. Therefore, they are important elements
              when creating forms. Radio buttons can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>success</code> radio buttons.
            </p>
          </div>
          <RadioSuccess />
        </DocViewer>

        <DocViewer
          title="Warning color"
          code={RadioWarningExample}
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
              Radio buttons are an important form control that allows user to
              select one or more options. Therefore, they are important elements
              when creating forms. Radio buttons can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>warning</code> radio buttons.
            </p>
          </div>
          <RadioWarning />
        </DocViewer>

        <DocViewer
          title="Danger color"
          code={RadioDangerExample}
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
              Radio buttons are an important form control that allows user to
              select one or more options. Therefore, they are important elements
              when creating forms. Radio buttons can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>danger</code> radio buttons.
            </p>
          </div>
          <RadioDanger />
        </DocViewer>

        <DocViewer
          title="Headless"
          code={RadioHeadlessExample}
          type={{
            name: 'value',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Create stunning custom checkboxes using the headless radio button
              element and designing yourself the exterior look of it.
            </p>
          </div>
          <RadioHeadless />
        </DocViewer>

        <DocProps
          title="Radio props"
          subtitle="Contains all radio props."
          props={Props}
        />

        <DocProps
          title="Headless props"
          subtitle="Contains all radio headless props."
          props={HeadlessProps}
        />

        <DocNavigation
          prevHref="/documentation/checkbox"
          prevLabel="Checkboxes"
          nextHref="/documentation/toggle-switch"
          nextLabel="Toggle switches"
        />
      </DocContainer>
    </Layout>
  );
};

export default Radio;
