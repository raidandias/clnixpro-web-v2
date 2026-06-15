import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import ButtonHref from '@/documentation/elements/button-link/button-href';
import ButtonHrefExample from '@/documentation/elements/button-link/button-href-example';
import ButtonShapes from '@/documentation/elements/button-link/button-shapes';
import ButtonShapesExample from '@/documentation/elements/button-link/button-shapes-example';
import ButtonSizes from '@/documentation/elements/button-link/button-sizes';
import ButtonSizesExample from '@/documentation/elements/button-link/button-sizes-example';
import ButtonColorsVariants from '@/documentation/elements/button-link/button-colors-variants';
import ButtonColorsVariantsExample from '@/documentation/elements/button-link/button-colors-variants-example';
import ButtonColorsSolid from '@/documentation/elements/button-link/button-colors-solid';
import ButtonColorsSolidExample from '@/documentation/elements/button-link/button-colors-solid-example';
import ButtonColorsPastel from '@/documentation/elements/button-link/button-colors-pastel';
import ButtonColorsPastelExample from '@/documentation/elements/button-link/button-colors-pastel-example';
import ButtonColorsOutlined from '@/documentation/elements/button-link/button-colors-outline';
import ButtonColorsOutlinedExample from '@/documentation/elements/button-link/button-colors-outline-example';
import ButtonShadowsHover from '@/documentation/elements/button-link/button-shadows-hover';
import ButtonShadowsHoverExample from '@/documentation/elements/button-link/button-shadows-hover-example';
import ButtonStateDisabled from '@/documentation/elements/button-link/button-state-disabled';
import ButtonStateDisabledExample from '@/documentation/elements/button-link/button-state-disabled-example';
import ButtonSlotIcon from '@/documentation/elements/button-link/button-slot-icon';
import ButtonSlotIconExample from '@/documentation/elements/button-link/button-slot-icon-example';
import Props from '@/documentation/elements/button-link/button-props';
import Slots from '@/documentation/elements/button-link/button-slots';

const ButtonLink = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Button links',
      href: '#',
    },
  ];
  return (
    <Layout title="Button link" color="muted">
      <DocContainer title="Button links" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Href"
          code={ButtonHrefExample}
          type={{
            name: 'href',
            values: ['string'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Links are an essential part of every web application. You might
              need to show links that look like buttons. Button links have an{' '}
              <code>href</code> prop like regular links.You can also set the{' '}
              <code>target</code> and <code>rel</code> props.
            </p>
          </div>
          <ButtonHref />
        </DocViewer>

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
              Links are an essential part of every web application. You might
              need to show links that look like buttons. Button links can have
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
              Button links can be needed in different contexts, therefore you
              might want to be able to change their size. Buttons can have
              different sizes using the <code>size</code> prop.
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
              Xpulse button links come in different flavors that are called{' '}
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
              Setting the <code>solid</code> variant creates solid button links.
              Solid button links can have different colors using the{' '}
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
              Setting the <code>pastel</code> variant creates pastel button
              links. Pastel button links can have different colors using the{' '}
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
              Setting the <code>outlined</code> variant creates outlined button
              links. Outlined button links can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <ButtonColorsOutlined />
        </DocViewer>

        <DocViewer title="With icons" code={ButtonSlotIconExample}>
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Button links provide a single slot where you can insert content,
              but icons as well. Use the iconify <code>Icon</code> component or
              plain svg icons inside button links to display icons.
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
              Button links can have different shadow colors on hover using the{' '}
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
              Button links can be shown in a disabled state using the{' '}
              <code>disabled</code> prop. This makes links unclickable and adds
              opacity on top of it to represent the disabled state.
            </p>
          </div>
          <ButtonStateDisabled />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all button link props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all button link slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/button"
          prevLabel="Buttons"
          nextHref="/documentation/button-icon"
          nextLabel="Icon buttons"
        />
      </DocContainer>
    </Layout>
  );
};

export default ButtonLink;
