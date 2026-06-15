import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import ToggleSwitchAdvancedState from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-state';
import ToggleSwitchAdvancedStateExample from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-state-example';
import ToggleSwitchAdvancedStartIcon from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-start-icon';
import ToggleSwitchAdvancedStartIconExample from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-start-icon-example';
import ToggleSwitchAdvancedEndIcon from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-end-icon';
import ToggleSwitchAdvancedEndIconExample from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-end-icon-example';
import ToggleSwitchAdvancedStartColor from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-start-color';
import ToggleSwitchAdvancedStartColorExample from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-start-color-example';
import ToggleSwitchAdvancedEndColor from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-end-color';
import ToggleSwitchAdvancedEndColorExample from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-end-color-example';
import Props from '@/documentation/elements/toggle-switch-advanced/toggle-switch-advanced-props';

const ToggleSwitchAdvanced = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Advanced switches',
      href: '#',
    },
  ];
  return (
    <Layout title="Advanced switch" color="muted">
      <DocContainer title="Advanced switches" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="State Management"
          code={ToggleSwitchAdvancedStateExample}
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
          <ToggleSwitchAdvancedState />
        </DocViewer>

        <DocViewer
          title="Start icon"
          code={ToggleSwitchAdvancedStartIconExample}
          type={{
            name: 'startIcon',
            values: ['string | iconifyIcon'],
            default: 'lucide:check',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toggle switches act like checkboxes and allow users to select one
              or more options. Advanced toggle switches have a configurable
              start icon that you can define using the <code>startIcon</code>{' '}
              prop.
            </p>
          </div>
          <ToggleSwitchAdvancedStartIcon />
        </DocViewer>

        <DocViewer
          title="End icon"
          code={ToggleSwitchAdvancedEndIconExample}
          type={{
            name: 'endIcon',
            values: ['string | iconifyIcon'],
            default: 'lucide:check',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toggle switches act like checkboxes and allow users to select one
              or more options. Advanced toggle switches have a configurable end
              icon that you can define using the <code>endIcon</code> prop.
            </p>
          </div>
          <ToggleSwitchAdvancedEndIcon />
        </DocViewer>

        <DocViewer
          title="Start color"
          code={ToggleSwitchAdvancedStartColorExample}
          type={{
            name: 'startColor',
            values: [
              'default',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'primary',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toggle switches act like checkboxes and allow users to select one
              or more options. Advanced toggle switches have a configurable
              start color that you can define using the <code>startColor</code>{' '}
              prop.
            </p>
          </div>
          <ToggleSwitchAdvancedStartColor />
        </DocViewer>

        <DocViewer
          title="End color"
          code={ToggleSwitchAdvancedEndColorExample}
          type={{
            name: 'endColor',
            values: [
              'default',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'primary',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toggle switches act like checkboxes and allow users to select one
              or more options. Advanced toggle switches have a configurable end
              color that you can define using the <code>endColor</code> prop.
            </p>
          </div>
          <ToggleSwitchAdvancedEndColor />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all advanced switch props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/toggle-switch"
          prevLabel="Toggle switches"
          nextHref="/documentation/input-file"
          nextLabel="File inputs"
        />
      </DocContainer>
    </Layout>
  );
};

export default ToggleSwitchAdvanced;
