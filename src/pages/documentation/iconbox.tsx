import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import IconBoxShapes from '@/documentation/elements/iconbox/iconbox-shapes';
import IconBoxShapesExample from '@/documentation/elements/iconbox/iconbox-shapes-example';
import IconBoxSizes from '@/documentation/elements/iconbox/iconbox-sizes';
import IconBoxSizesExample from '@/documentation/elements/iconbox/iconbox-sizes-example';
import IconBoxVariants from '@/documentation/elements/iconbox/iconbox-variants';
import IconBoxVariantsExample from '@/documentation/elements/iconbox/iconbox-variants-example';
import IconBoxColorsSolid from '@/documentation/elements/iconbox/iconbox-colors-solid';
import IconBoxColorsSolidExample from '@/documentation/elements/iconbox/iconbox-colors-solid-example';
import IconBoxColorsPastel from '@/documentation/elements/iconbox/iconbox-colors-pastel';
import IconBoxColorsPastelExample from '@/documentation/elements/iconbox/iconbox-colors-pastel-example';
import IconBoxColorsOutlined from '@/documentation/elements/iconbox/iconbox-colors-outlined';
import IconBoxColorsOutlinedExample from '@/documentation/elements/iconbox/iconbox-colors-outlined-example';
import IconBoxShadows from '@/documentation/elements/iconbox/iconbox-shadows';
import IconBoxShadowsExample from '@/documentation/elements/iconbox/iconbox-shadows-example';
import IconBoxMasks from '@/documentation/elements/iconbox/iconbox-masks';
import IconBoxMasksExample from '@/documentation/elements/iconbox/iconbox-masks-example';
import Props from '@/documentation/elements/iconbox/iconbox-props';

const IconBox = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Icon boxes',
      href: '#',
    },
  ];
  return (
    <Layout title="Icon boxe" color="muted">
      <DocContainer title="Icon boxes" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Shapes"
          code={IconBoxShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'full',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Icon boxes are a nice and visual way to display icons inside your
              application. Icon boxes can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <IconBoxShapes />
        </DocViewer>

        <DocViewer
          title="Sizes"
          code={IconBoxSizesExample}
          type={{
            name: 'size',
            values: ['xs', 'sm', 'md', 'lg', 'xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Icon boxes can be needed in different contexts, therefore you
              might want to be able to change their size. Icon boxes can have
              different sizes using the <code>size</code> prop.
            </p>
          </div>
          <IconBoxSizes />
        </DocViewer>

        <DocViewer
          title="Variants"
          code={IconBoxVariantsExample}
          type={{
            name: 'variant',
            values: ['solid', 'pastel', 'outlined'],
            default: 'solid',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse icon boxes come in different flavors that are called{' '}
              <code>variants</code>. Each variant represents a different style
              variation of the icon box. Configure variants using the{' '}
              <code>variant</code> prop.
            </p>
          </div>
          <IconBoxVariants />
        </DocViewer>

        <DocViewer
          title="Solid colors"
          code={IconBoxColorsSolidExample}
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
              Setting the <code>solid</code> variant creates solid icon boxes.
              Solid icon boxes can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <IconBoxColorsSolid />
        </DocViewer>

        <DocViewer
          title="Pastel colors"
          code={IconBoxColorsPastelExample}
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
              Setting the <code>pastel</code> variant creates pastel icon boxes.
              Pastel icon boxes can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <IconBoxColorsPastel />
        </DocViewer>

        <DocViewer
          title="Outlined colors"
          code={IconBoxColorsOutlinedExample}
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
              Setting the <code>outlined</code> variant creates outlined icon
              boxes. Solid icon boxes can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <IconBoxColorsOutlined />
        </DocViewer>

        <DocViewer
          title="Shadows"
          code={IconBoxShadowsExample}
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
              Icon boxes can have different shadow colors on hover using the{' '}
              <code>shadow</code> prop. You can pick one of the predefined
              colors. Shadows are best suited for solid icon boxes.
            </p>
          </div>
          <IconBoxShadows />
        </DocViewer>

        <DocViewer
          title="Svg masks"
          code={IconBoxMasksExample}
          type={{
            name: 'mask',
            values: ['hex', 'hexed', 'blob', 'deca', 'diamond'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Icon boxes can have different svg masks using the{' '}
              <code>mask</code> prop. Please note that the mask prop is only
              available for the <code>straight</code> shape.
            </p>
          </div>
          <IconBoxMasks />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all iconbox props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/dropdown"
          prevLabel="Dropdowns"
          nextHref="/documentation/loader"
          nextLabel="Loaders"
        />
      </DocContainer>
    </Layout>
  );
};

export default IconBox;
