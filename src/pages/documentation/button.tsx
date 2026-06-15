import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import ButtonShapes from '@/documentation/elements/button/button-shapes';
import ButtonShapesExample from '@/documentation/elements/button/button-shapes-example';
import ButtonSizes from '@/documentation/elements/button/button-sizes';
import ButtonSizesExample from '@/documentation/elements/button/button-sizes-example';
import ButtonColorsVariants from '@/documentation/elements/button/button-colors-variants';
import ButtonColorsVariantsExample from '@/documentation/elements/button/button-colors-variants-example';
import ButtonColorsSolid from '@/documentation/elements/button/button-colors-solid';
import ButtonColorsSolidExample from '@/documentation/elements/button/button-colors-solid-example';
import ButtonColorsPastel from '@/documentation/elements/button/button-colors-pastel';
import ButtonColorsPastelExample from '@/documentation/elements/button/button-colors-pastel-example';
import ButtonColorsOutlined from '@/documentation/elements/button/button-colors-outline';
import ButtonColorsOutlinedExample from '@/documentation/elements/button/button-colors-outline-example';
import ButtonShadowsHover from '@/documentation/elements/button/button-shadows-hover';
import ButtonShadowsHoverExample from '@/documentation/elements/button/button-shadows-hover-example';
import ButtonStateDisabled from '@/documentation/elements/button/button-state-disabled';
import ButtonStateDisabledExample from '@/documentation/elements/button/button-state-disabled-example';
import ButtonStateLoading from '@/documentation/elements/button/button-state-loading';
import ButtonStateLoadingExample from '@/documentation/elements/button/button-state-loading-example';
import ButtonSlotIcon from '@/documentation/elements/button/button-slot-icon';
import ButtonSlotIconExample from '@/documentation/elements/button/button-slot-icon-example';
import Props from '@/documentation/elements/button/button-props';
import Slots from '@/documentation/elements/button/button-slots';

const Button = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Buttons',
      href: '#',
    },
  ];
  return (
    <Layout title="Button" color="muted">
      <DocContainer title="Buttons" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Shapes"
          code={ButtonShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Buttons are an essential part of every web application. They allow
              page structuration and user interaction. Buttons can have
              different shapes using the <code>shape</code> prop.
            </p>
          </div>
          <ButtonShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={ButtonSizesExample}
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
          <ButtonSizes />
        </DocViewer>

        <DocViewer
          title="Color variants"
          code={ButtonColorsVariantsExample}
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
          <ButtonColorsVariants />
        </DocViewer>

        <DocViewer
          title="Solid colors"
          code={ButtonColorsSolidExample}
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
          <ButtonColorsSolid />
        </DocViewer>

        <DocViewer
          title="Pastel colors"
          code={ButtonColorsPastelExample}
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
          <ButtonColorsPastel />
        </DocViewer>

        <DocViewer
          title="Outlined colors"
          code={ButtonColorsOutlinedExample}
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
          <ButtonColorsOutlined />
        </DocViewer>

        <DocViewer title="With icons" code={ButtonSlotIconExample}>
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Buttons provide a single slot where you can insert content, but
              icons as well. Use the iconify <code>Icon</code> component or
              plain svg icons inside buttons to display icons.
            </p>
          </div>
          <ButtonSlotIcon />
        </DocViewer>

        <DocViewer
          title="Shadow colors"
          code={ButtonShadowsHoverExample}
          type={{
            name: 'shadow',
            values: [
              'none',
              'default',
              'contrast',
              'muted',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'none',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Buttons can have different shadow colors on hover using the{' '}
              <code>shadow</code> prop. You can pick one of the predefined
              colors. Shadows are best suited for solid buttons.
            </p>
          </div>
          <ButtonShadowsHover />
        </DocViewer>

        <DocViewer
          title="Disabled state"
          code={ButtonStateDisabledExample}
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
          <ButtonStateDisabled />
        </DocViewer>

        <DocViewer
          title="Loading state"
          code={ButtonStateLoadingExample}
          type={{
            name: 'disabled',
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
          <ButtonStateLoading />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all button props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all button slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/avatar"
          prevLabel="Avatars"
          nextHref="/documentation/button-link"
          nextLabel="Button links"
        />
      </DocContainer>
    </Layout>
  );
};

export default Button;
