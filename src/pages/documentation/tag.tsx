import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import TagShapes from '@/documentation/elements/tag/tag-shapes';
import TagShapesExample from '@/documentation/elements/tag/tag-shapes-example';
import TagVariants from '@/documentation/elements/tag/tag-variants';
import TagVariantsExample from '@/documentation/elements/tag/tag-variants-example';
import TagColorsSolid from '@/documentation/elements/tag/tag-colors-solid';
import TagColorsSolidExample from '@/documentation/elements/tag/tag-colors-solid-example';
import TagColorsPastel from '@/documentation/elements/tag/tag-colors-pastel';
import TagColorsPastelExample from '@/documentation/elements/tag/tag-colors-pastel-example';
import TagColorsOutlined from '@/documentation/elements/tag/tag-colors-outlined';
import TagColorsOutlinedExample from '@/documentation/elements/tag/tag-colors-outlined-example';
import TagShadows from '@/documentation/elements/tag/tag-shadows';
import TagShadowsExample from '@/documentation/elements/tag/tag-shadows-example';
import Props from '@/documentation/elements/tag/tag-props';
import Slots from '@/documentation/elements/tag/tag-slots';

const Tag = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Tags',
      href: '#',
    },
  ];
  return (
    <Layout title="Tag" color="muted">
      <DocContainer title="Tags" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Shapes"
          code={TagShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Tags are a useful way to display small pieces of information for
              end users. Tags can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <TagShapes />
        </DocViewer>

        <DocViewer
          title="Variants"
          code={TagVariantsExample}
          type={{
            name: 'variant',
            values: ['solid', 'pastel', 'outlined'],
            default: 'solid',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse tags come in different flavors that are called{' '}
              <code>variants</code>. Each variant represents a different style
              variation of the tag. Configure variants using the{' '}
              <code>variant</code> prop.
            </p>
          </div>
          <TagVariants />
        </DocViewer>

        <DocViewer
          title="Solid colors"
          code={TagColorsSolidExample}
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
              Setting the <code>solid</code> variant creates solid tags. Solid
              tags can have different colors using the <code>color</code> prop.
              You can use any color from the predefined ones.
            </p>
          </div>
          <TagColorsSolid />
        </DocViewer>

        <DocViewer
          title="Pastel colors"
          code={TagColorsPastelExample}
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
              Setting the <code>pastel</code> variant creates pastel tags.
              Pastel tags can have different colors using the <code>color</code>{' '}
              prop. You can use any color from the predefined ones.
            </p>
          </div>
          <TagColorsPastel />
        </DocViewer>

        <DocViewer
          title="Outlined colors"
          code={TagColorsOutlinedExample}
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
              Setting the <code>outlined</code> variant creates outlined tags.
              Outlined tags can have different colors using the{' '}
              <code>color</code> prop. You can use any color from the predefined
              ones.
            </p>
          </div>
          <TagColorsOutlined />
        </DocViewer>

        <DocViewer
          title="Shadows"
          code={TagShadowsExample}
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
              Tags can have different shadow colors using the{' '}
              <code>shadow</code> prop. You can pick one of the predefined
              colors. Shadows are best suited for solid tags.
            </p>
          </div>
          <TagShadows />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all tag props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all tag slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/tabs"
          prevLabel="Tabs"
          nextHref="/documentation/toggle-box"
          nextLabel="Toggle box"
        />
      </DocContainer>
    </Layout>
  );
};

export default Tag;
