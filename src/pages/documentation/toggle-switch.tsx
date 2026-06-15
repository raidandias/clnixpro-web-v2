import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import ToggleSwitchState from '@/documentation/elements/toggle-switch/toggle-switch-state';
import ToggleSwitchStateExample from '@/documentation/elements/toggle-switch/toggle-switch-state-example';
import ToggleSwitchDefault from '@/documentation/elements/toggle-switch/toggle-switch-default';
import ToggleSwitchDefaultExample from '@/documentation/elements/toggle-switch/toggle-switch-default-example';
import ToggleSwitchPrimary from '@/documentation/elements/toggle-switch/toggle-switch-primary';
import ToggleSwitchPrimaryExample from '@/documentation/elements/toggle-switch/toggle-switch-primary-example';
import ToggleSwitchInfo from '@/documentation/elements/toggle-switch/toggle-switch-info';
import ToggleSwitchInfoExample from '@/documentation/elements/toggle-switch/toggle-switch-info-example';
import ToggleSwitchSuccess from '@/documentation/elements/toggle-switch/toggle-switch-success';
import ToggleSwitchSuccessExample from '@/documentation/elements/toggle-switch/toggle-switch-success-example';
import ToggleSwitchWarning from '@/documentation/elements/toggle-switch/toggle-switch-warning';
import ToggleSwitchWarningExample from '@/documentation/elements/toggle-switch/toggle-switch-warning-example';
import ToggleSwitchDanger from '@/documentation/elements/toggle-switch/toggle-switch-danger';
import ToggleSwitchDangerExample from '@/documentation/elements/toggle-switch/toggle-switch-danger-example';
import ToggleSwitchSublabel from '@/documentation/elements/toggle-switch/toggle-switch-sublabel';
import ToggleSwitchSublabelExample from '@/documentation/elements/toggle-switch/toggle-switch-sublabel-example';
import Props from '@/documentation/elements/toggle-switch/toggle-switch-props';

const ToggleSwitch = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Toggle switches',
      href: '#',
    },
  ];
  return (
    <Layout title="Toggle switch" color="muted">
      <DocContainer title="Toggle switches" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={ToggleSwitchStateExample}
          type={{
            name: 'checked',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toggle switch state is managed using the <code>checked</code> prop
              and the <code>onChange</code> event handler combined with the{' '}
              <code>useState</code> React hook. Use the <code>useEffect</code>{' '}
              React hook to update the initial state of the switch. When using
              this method, you should omit the <code>name</code> prop.
            </p>
          </div>
          <ToggleSwitchState />
        </DocViewer>

        <DocViewer
          title="Default color"
          code={ToggleSwitchDefaultExample}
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
              Toggle switches act like checkboxes and allow users to select one
              or more options. Therefore, they are important elements when
              creating forms. Toggle switches can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>default</code> switches.
            </p>
          </div>
          <ToggleSwitchDefault />
        </DocViewer>

        <DocViewer
          title="Primary color"
          code={ToggleSwitchPrimaryExample}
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
              Toggle switches act like checkboxes and allow users to select one
              or more options. Therefore, they are important elements when
              creating forms. Toggle switches can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>primary</code> switches.
            </p>
          </div>
          <ToggleSwitchPrimary />
        </DocViewer>

        <DocViewer
          title="Info color"
          code={ToggleSwitchInfoExample}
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
              Toggle switches act like checkboxes and allow users to select one
              or more options. Therefore, they are important elements when
              creating forms. Toggle switches can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>info</code> switches.
            </p>
          </div>
          <ToggleSwitchInfo />
        </DocViewer>

        <DocViewer
          title="Success color"
          code={ToggleSwitchSuccessExample}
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
              Toggle switches act like checkboxes and allow users to select one
              or more options. Therefore, they are important elements when
              creating forms. Toggle switches can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>success</code> switches.
            </p>
          </div>
          <ToggleSwitchSuccess />
        </DocViewer>

        <DocViewer
          title="Warning color"
          code={ToggleSwitchWarningExample}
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
              Toggle switches act like checkboxes and allow users to select one
              or more options. Therefore, they are important elements when
              creating forms. Toggle switches can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>warning</code> switches.
            </p>
          </div>
          <ToggleSwitchWarning />
        </DocViewer>

        <DocViewer
          title="Danger color"
          code={ToggleSwitchDangerExample}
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
              Toggle switches act like checkboxes and allow users to select one
              or more options. Therefore, they are important elements when
              creating forms. Toggle switches can have different colors using
              the <code>color</code> prop. Below are examples of{' '}
              <code>danger</code> switches.
            </p>
          </div>
          <ToggleSwitchDanger />
        </DocViewer>

        <DocViewer
          title="Sublabel"
          code={ToggleSwitchSublabelExample}
          type={{
            name: 'sublabel',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toggle switches can have a different layout when using the{' '}
              <code>sublabel</code> prop. Using a sublabel will diplay it under
              the original <code>label</code>.
            </p>
          </div>
          <ToggleSwitchSublabel />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all checkbox props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/radio"
          prevLabel="Radio buttons"
          nextHref="/documentation/toggle-switch-advanced"
          nextLabel="Advanced switches"
        />
      </DocContainer>
    </Layout>
  );
};

export default ToggleSwitch;
