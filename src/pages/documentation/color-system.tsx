import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocContent from '@/components/documentation/DocContent';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';
import CodeHighlight from '@/components/documentation/CodeHighlight';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';

const tailwindConfig = `
const colors = require("tailwindcss/colors");

module.exports = {
  theme: {
    colors: {
      muted: {
        ...colors.slate,
      },
      primary: colors.indigo,
      info: colors.sky,
      success: colors.teal,
      warning: colors.amber,
      danger: colors.rose,
    }
  }
}
`;

const ColorSystem = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Color system',
      href: '#',
    },
  ];
  return (
    <Layout title="Color system" color="muted">
      <DocContainer title="Color system" breadcrumbItems={breadcrumbItems}>
        <DocContent title="Xpulse colors">
          <div className="mb-6 space-y-4">
            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                Xpulse is built with{' '}
                <DocLink href="https://tailwindcss.com">Tailwind CSS</DocLink>{' '}
                and uses its color system. You can use any of the colors defined
                in your Tailwind config file, or reference any of the colors in
                the{' '}
                <DocLink href="https://tailwindcss.com/docs/customizing-colors">
                  Tailwind color palette
                </DocLink>
                .You&lsquo;ll also find detailed information regarding
                customization and Tailwind configuration in the{' '}
                <DocLink href="https://docs.cssninja.io/xpulse/customizing-xpulse">
                  customization section
                </DocLink>{' '}
                of the online documentation. Make sure to check it out!
              </p>
              <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
                Xpulse colors are defined using <code>tailwind.config.js</code>{' '}
                file, extending the base theme. Here is the default xpulse color
                configuration:
              </p>
            </div>
            <CodeHighlight code={tailwindConfig} />
          </div>
        </DocContent>
        <DocContent title="Muted color">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Xpulse uses a <code>muted</code> color that refers to the shade of
              gray used by the entire template. You can select any of the
              tailwind gray shades like <code>slate</code>, <code>stone</code>,{' '}
              <code>neutral</code>, <code>zinc</code> or <code>gray</code>.
              Xpulse default theme is set to <code>slate</code>. It also impacts
              how the dark mode looks.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToolTip content="muted-50">
              <div className="h-10 w-10 rounded-full bg-muted-50"></div>
            </ToolTip>
            <ToolTip content="muted-100">
              <div className="h-10 w-10 rounded-full bg-muted-100"></div>
            </ToolTip>
            <ToolTip content="muted-200">
              <div className="h-10 w-10 rounded-full bg-muted-200"></div>
            </ToolTip>
            <ToolTip content="muted-300">
              <div className="h-10 w-10 rounded-full bg-muted-300"></div>
            </ToolTip>
            <ToolTip content="muted-400">
              <div className="h-10 w-10 rounded-full bg-muted-400"></div>
            </ToolTip>
            <ToolTip content="muted-500">
              <div className="h-10 w-10 rounded-full bg-muted-500"></div>
            </ToolTip>
            <ToolTip content="muted-600">
              <div className="h-10 w-10 rounded-full bg-muted-600"></div>
            </ToolTip>
            <ToolTip content="muted-700">
              <div className="h-10 w-10 rounded-full bg-muted-700"></div>
            </ToolTip>
            <ToolTip content="muted-800">
              <div className="h-10 w-10 rounded-full bg-muted-800"></div>
            </ToolTip>
            <ToolTip content="muted-900">
              <div className="h-10 w-10 rounded-full bg-muted-900"></div>
            </ToolTip>
            <ToolTip content="muted-950">
              <div className="h-10 w-10 rounded-full bg-muted-950"></div>
            </ToolTip>
          </div>
        </DocContent>
        <DocContent title="Primary color">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Xpulse uses a <code>primary</code> color that refers to the main
              brand color. You can select any of the tailwind base colors like{' '}
              <code>green</code>, <code>sky</code>, <code>rose</code>, or{' '}
              <code>violet</code>. Xpulse default primary is set to{' '}
              <code>indigo</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToolTip content="primary-50">
              <div className="h-10 w-10 rounded-full bg-primary-50"></div>
            </ToolTip>
            <ToolTip content="primary-100">
              <div className="h-10 w-10 rounded-full bg-primary-100"></div>
            </ToolTip>
            <ToolTip content="primary-200">
              <div className="h-10 w-10 rounded-full bg-primary-200"></div>
            </ToolTip>
            <ToolTip content="primary-300">
              <div className="h-10 w-10 rounded-full bg-primary-300"></div>
            </ToolTip>
            <ToolTip content="primary-400">
              <div className="h-10 w-10 rounded-full bg-primary-400"></div>
            </ToolTip>
            <ToolTip content="primary-500">
              <div className="h-10 w-10 rounded-full bg-primary-500"></div>
            </ToolTip>
            <ToolTip content="primary-600">
              <div className="h-10 w-10 rounded-full bg-primary-600"></div>
            </ToolTip>
            <ToolTip content="primary-700">
              <div className="h-10 w-10 rounded-full bg-primary-700"></div>
            </ToolTip>
            <ToolTip content="primary-800">
              <div className="h-10 w-10 rounded-full bg-primary-800"></div>
            </ToolTip>
            <ToolTip content="primary-900">
              <div className="h-10 w-10 rounded-full bg-primary-900"></div>
            </ToolTip>
            <ToolTip content="primary-950">
              <div className="h-10 w-10 rounded-full bg-primary-950"></div>
            </ToolTip>
          </div>
        </DocContent>
        <DocContent title="Info color">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Xpulse uses an <code>info</code> color that refers to
              informational or positive states. You can select any tailwind
              color as long as it is consistent with your branding scheme.
              Xpulse default info color is set to <code>sky</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToolTip content="info-50">
              <div className="h-10 w-10 rounded-full bg-info-50"></div>
            </ToolTip>
            <ToolTip content="info-100">
              <div className="h-10 w-10 rounded-full bg-info-100"></div>
            </ToolTip>
            <ToolTip content="info-200">
              <div className="h-10 w-10 rounded-full bg-info-200"></div>
            </ToolTip>
            <ToolTip content="info-300">
              <div className="h-10 w-10 rounded-full bg-info-300"></div>
            </ToolTip>
            <ToolTip content="info-400">
              <div className="h-10 w-10 rounded-full bg-info-400"></div>
            </ToolTip>
            <ToolTip content="info-500">
              <div className="h-10 w-10 rounded-full bg-info-500"></div>
            </ToolTip>
            <ToolTip content="info-600">
              <div className="h-10 w-10 rounded-full bg-info-600"></div>
            </ToolTip>
            <ToolTip content="info-700">
              <div className="h-10 w-10 rounded-full bg-info-700"></div>
            </ToolTip>
            <ToolTip content="info-800">
              <div className="h-10 w-10 rounded-full bg-info-800"></div>
            </ToolTip>
            <ToolTip content="info-900">
              <div className="h-10 w-10 rounded-full bg-info-900"></div>
            </ToolTip>
            <ToolTip content="info-950">
              <div className="h-10 w-10 rounded-full bg-info-950"></div>
            </ToolTip>
          </div>
        </DocContent>
        <DocContent title="Success color">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Xpulse uses an <code>success</code> color that refers to success
              or positive states. You can select any tailwind color as long as
              it is consistent with your branding scheme. Xpulse default success
              color is set to <code>teal</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToolTip content="success-50">
              <div className="h-10 w-10 rounded-full bg-success-50"></div>
            </ToolTip>
            <ToolTip content="success-100">
              <div className="h-10 w-10 rounded-full bg-success-100"></div>
            </ToolTip>
            <ToolTip content="success-200">
              <div className="h-10 w-10 rounded-full bg-success-200"></div>
            </ToolTip>
            <ToolTip content="success-300">
              <div className="h-10 w-10 rounded-full bg-success-300"></div>
            </ToolTip>
            <ToolTip content="success-400">
              <div className="h-10 w-10 rounded-full bg-success-400"></div>
            </ToolTip>
            <ToolTip content="success-500">
              <div className="h-10 w-10 rounded-full bg-success-500"></div>
            </ToolTip>
            <ToolTip content="success-600">
              <div className="h-10 w-10 rounded-full bg-success-600"></div>
            </ToolTip>
            <ToolTip content="success-700">
              <div className="h-10 w-10 rounded-full bg-success-700"></div>
            </ToolTip>
            <ToolTip content="success-800">
              <div className="h-10 w-10 rounded-full bg-success-800"></div>
            </ToolTip>
            <ToolTip content="success-900">
              <div className="h-10 w-10 rounded-full bg-success-900"></div>
            </ToolTip>
            <ToolTip content="success-950">
              <div className="h-10 w-10 rounded-full bg-success-950"></div>
            </ToolTip>
          </div>
        </DocContent>
        <DocContent title="Warning color">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Xpulse uses an <code>warning</code> color that refers to warning
              or alert states. You can select any tailwind color as long as it
              is consistent with your branding scheme. Xpulse default warning
              color is set to <code>amber</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToolTip content="warning-50">
              <div className="h-10 w-10 rounded-full bg-warning-50"></div>
            </ToolTip>
            <ToolTip content="warning-100">
              <div className="h-10 w-10 rounded-full bg-warning-100"></div>
            </ToolTip>
            <ToolTip content="warning-200">
              <div className="h-10 w-10 rounded-full bg-warning-200"></div>
            </ToolTip>
            <ToolTip content="warning-300">
              <div className="h-10 w-10 rounded-full bg-warning-300"></div>
            </ToolTip>
            <ToolTip content="warning-400">
              <div className="h-10 w-10 rounded-full bg-warning-400"></div>
            </ToolTip>
            <ToolTip content="warning-500">
              <div className="h-10 w-10 rounded-full bg-warning-500"></div>
            </ToolTip>
            <ToolTip content="warning-600">
              <div className="h-10 w-10 rounded-full bg-warning-600"></div>
            </ToolTip>
            <ToolTip content="warning-700">
              <div className="h-10 w-10 rounded-full bg-warning-700"></div>
            </ToolTip>
            <ToolTip content="warning-800">
              <div className="h-10 w-10 rounded-full bg-warning-800"></div>
            </ToolTip>
            <ToolTip content="warning-900">
              <div className="h-10 w-10 rounded-full bg-warning-900"></div>
            </ToolTip>
            <ToolTip content="warning-950">
              <div className="h-10 w-10 rounded-full bg-warning-950"></div>
            </ToolTip>
          </div>
        </DocContent>
        <DocContent title="Danger color">
          <div className="mb-6 max-w-3xl space-y-4">
            <p className="font-sans text-sm leading-normal text-muted-500 dark:text-muted-400">
              Xpulse uses an <code>danger</code> color that refers to danger or
              critical states. You can select any tailwind color as long as it
              is consistent with your branding scheme. Xpulse default danger
              color is set to <code>rose</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToolTip content="danger-50">
              <div className="h-10 w-10 rounded-full bg-danger-50"></div>
            </ToolTip>
            <ToolTip content="danger-100">
              <div className="h-10 w-10 rounded-full bg-danger-100"></div>
            </ToolTip>
            <ToolTip content="danger-200">
              <div className="h-10 w-10 rounded-full bg-danger-200"></div>
            </ToolTip>
            <ToolTip content="danger-300">
              <div className="h-10 w-10 rounded-full bg-danger-300"></div>
            </ToolTip>
            <ToolTip content="danger-400">
              <div className="h-10 w-10 rounded-full bg-danger-400"></div>
            </ToolTip>
            <ToolTip content="danger-500">
              <div className="h-10 w-10 rounded-full bg-danger-500"></div>
            </ToolTip>
            <ToolTip content="danger-600">
              <div className="h-10 w-10 rounded-full bg-danger-600"></div>
            </ToolTip>
            <ToolTip content="danger-700">
              <div className="h-10 w-10 rounded-full bg-danger-700"></div>
            </ToolTip>
            <ToolTip content="danger-800">
              <div className="h-10 w-10 rounded-full bg-danger-800"></div>
            </ToolTip>
            <ToolTip content="danger-900">
              <div className="h-10 w-10 rounded-full bg-danger-900"></div>
            </ToolTip>
            <ToolTip content="danger-950">
              <div className="h-10 w-10 rounded-full bg-danger-950"></div>
            </ToolTip>
          </div>
        </DocContent>

        <DocNavigation
          prevHref="/documentation/quick-start"
          prevLabel="Quick start"
          nextHref="/documentation/master-layouts"
          nextLabel="Master layouts"
        />
      </DocContainer>
    </Layout>
  );
};

export default ColorSystem;
