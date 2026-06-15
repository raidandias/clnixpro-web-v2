import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import ButtonIconShapes from '@/documentation/elements/button-icon/button-icon-shapes';
import ButtonIconShapesExample from '@/documentation/elements/button-icon/button-icon-shapes-example';
import ButtonIconSizes from '@/documentation/elements/button-icon/button-icon-sizes';
import ButtonIconSizesExample from '@/documentation/elements/button-icon/button-icon-sizes-example';
import ButtonIconVariants from '@/documentation/elements/button-icon/button-icon-variants';
import ButtonIconVariantsExample from '@/documentation/elements/button-icon/button-icon-variants-example';
import ButtonIconColorsSolid from '@/documentation/elements/button-icon/button-icon-colors-solid';
import ButtonIconColorsSolidExample from '@/documentation/elements/button-icon/button-icon-colors-solid-example';
import ButtonIconColorsPastel from '@/documentation/elements/button-icon/button-icon-colors-pastel';
import ButtonIconColorsPastelExample from '@/documentation/elements/button-icon/button-icon-colors-pastel-example';
import ButtonIconColorsOutlined from '@/documentation/elements/button-icon/button-icon-colors-outlined';
import ButtonIconColorsOutlinedExample from '@/documentation/elements/button-icon/button-icon-colors-outlined-example';
import ButtonIconShadows from '@/documentation/elements/button-icon/button-icon-shadows';
import ButtonIconShadowsExample from '@/documentation/elements/button-icon/button-icon-shadows-example';
import ButtonIconDisabled from '@/documentation/elements/button-icon/button-icon-state-disabled';
import ButtonIconDisabledExample from '@/documentation/elements/button-icon/button-icon-state-disabled-example';
import ButtonIconLoading from '@/documentation/elements/button-icon/button-icon-state-loading';
import ButtonIconLoadingExample from '@/documentation/elements/button-icon/button-icon-state-loading-example';
import Props from '@/documentation/elements/button-icon/button-icon-props';
import Slots from '@/documentation/elements/button-icon/button-icon-slots';

const Button = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Icon buttons',
      href: '#',
    },
  ];
  return (
    <Layout title="Icon button" color="muted">
      <DocContainer title="Icon buttons" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Shapes"
          code={ButtonIconShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Buttons are an essential part of every web application. They allow
              page structuration and user interaction. Icon buttons can have
              different shapes using the <code>shape</code> prop.
            </p>
          </div>
          <ButtonIconShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={ButtonIconSizesExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Buttons can be needed in different contexts, therefore you might
              want to be able to change their size. Buttons can have different
              sizes using the <code>size</code> prop.
            </p>
          </div>
          <ButtonIconSizes />
        </DocViewer>

        <DocViewer
          title="Variants"
          code={ButtonIconVariantsExample}
          type={{
            name: 'variant',
            values: ['solid', 'pastel', 'outlined'],
            default: 'solid',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse buttons come in different flavors that are called{' '}
              <code>variants</code>. Each variant represents a different style
              variation of the button. Configure variants using the{' '}
              <code>variant</code> prop.
            </p>
          </div>
          <ButtonIconVariants />
        </DocViewer>

        <DocViewer
          title="Solid colors"
          code={ButtonIconColorsSolidExample}
          type={{
            name: 'color',
            values: [
              'default',
              'contrast',
              'muted',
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
              Setting the <code>solid</code> variant creates solid buttons.
              Solid buttons can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <ButtonIconColorsSolid />
        </DocViewer>

        <DocViewer
          title="Pastel colors"
          code={ButtonIconColorsPastelExample}
          type={{
            name: 'color',
            values: [
              'default',
              'contrast',
              'muted',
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
              Setting the <code>pastel</code> variant creates pastel buttons.
              Pastel buttons can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <ButtonIconColorsPastel />
        </DocViewer>

        <DocViewer
          title="Outlined colors"
          code={ButtonIconColorsOutlinedExample}
          type={{
            name: 'color',
            values: [
              'default',
              'contrast',
              'muted',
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
              Setting the <code>outlined</code> variant creates outlined
              buttons. Outlined buttons can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <ButtonIconColorsOutlined />
        </DocViewer>

        <DocViewer
          title="Shadows"
          code={ButtonIconShadowsExample}
          type={{
            name: 'shadow',
            values: [
              'default',
              'contrast',
              'muted',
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
              Buttons can have different shadow colors on hover using the{' '}
              <code>shadow</code> prop. You can pick one of the predefined
              colors. Shadows are best suited for solid buttons.
            </p>
          </div>
          <ButtonIconShadows />
        </DocViewer>

        <DocViewer
          title="Disabled state"
          code={ButtonIconDisabledExample}
          type={{
            name: 'disabled',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Buttons can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes buttons unclickable and
              adds opacity on top of it to represent the disabled state.
            </p>
          </div>
          <ButtonIconDisabled />
        </DocViewer>

        <DocViewer
          title="Loading state"
          code={ButtonIconLoadingExample}
          type={{
            name: 'loading',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Buttons can be shown in a loading state using the{' '}
              <code>loading</code> prop. This makes buttons unclickable when
              loading. The loader color adjusts automatically based on selected
              button color and variant.
            </p>
          </div>
          <ButtonIconLoading />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all icon button props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all icon button slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/button-link"
          prevLabel="Button links"
          nextHref="/documentation/breadcrumb"
          nextLabel="Breadcrumb"
        />
      </DocContainer>
    </Layout>
  );
};

export default Button;
