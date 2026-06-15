import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import CardShapes from '@/documentation/elements/card/card-shapes';
import CardShapesExample from '@/documentation/elements/card/card-shapes-example';
import CardColors from '@/documentation/elements/card/card-colors';
import CardColorsExample from '@/documentation/elements/card/card-colors-example';
import CardShadowsFlat from '@/documentation/elements/card/card-shadows-flat';
import CardShadowsFlatExample from '@/documentation/elements/card/card-shadows-flat-example';
import CardShadowsHover from '@/documentation/elements/card/card-shadows-hover';
import CardShadowsHoverExample from '@/documentation/elements/card/card-shadows-hover-example';
import Props from '@/documentation/elements/card/card-props';
import Slots from '@/documentation/elements/card/card-slots';

const Card = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Cards',
      href: '#',
    },
  ];
  return (
    <Layout title="Card" color="muted">
      <DocContainer title="Cards" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Shapes"
          code={CardShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Cards are an essential element in web application as they are
              almost used everywhere. Cards can have different shapes using the{' '}
              <code>shape</code> prop.
            </p>
          </div>
          <CardShapes />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={CardColorsExample}
          type={{
            name: 'color',
            values: [
              'default',
              'contrast',
              'muted',
              'mutedContrast',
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
              Cards can have different colors using the <code>color</code> prop.
              The starting color is <code>default</code>. Contrast colors make
              cards darker when using dark mode.
            </p>
          </div>
          <CardColors />
        </DocViewer>

        <DocViewer
          title="Flat shadow"
          code={CardShadowsFlatExample}
          type={{
            name: 'shadow',
            values: ['flat', 'hover', 'none'],
            default: 'none',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Cards can have a flat shadow using the <code>shadow</code> prop
              and assigning it a value of <code>flat</code>. Flat shadows are
              always visible.
            </p>
          </div>
          <CardShadowsFlat />
        </DocViewer>

        <DocViewer
          title="Hover shadow"
          code={CardShadowsHoverExample}
          type={{
            name: 'shadow',
            values: ['flat', 'hover', 'none'],
            default: 'none',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Cards can have a hover shadow using the <code>shadow</code> prop
              and assigning it a value of <code>hover</code>. Hover shadows are
              only visible on hover.
            </p>
          </div>
          <CardShadowsHover />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all card props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all card slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/breadcrumb"
          prevLabel="Breadcrumb"
          nextHref="/documentation/dropdown"
          nextLabel="Dropdowns"
        />
      </DocContainer>
    </Layout>
  );
};

export default Card;
