import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import LoaderSizes from '@/documentation/elements/loader/loader-sizes';
import LoaderSizesExample from '@/documentation/elements/loader/loader-sizes-example';
import LoaderThickness from '@/documentation/elements/loader/loader-thickness';
import LoaderThicknessExample from '@/documentation/elements/loader/loader-thickness-example';
import LoaderColors from '@/documentation/elements/loader/loader-colors';
import LoaderColorsExample from '@/documentation/elements/loader/loader-colors-example';
import Props from '@/documentation/elements/loader/loader-props';

const Loader = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Loader',
      href: '#',
    },
  ];
  return (
    <Layout title="Loader" color="muted">
      <DocContainer title="Loader" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Sizes"
          code={LoaderSizesExample}
          type={{
            name: 'height / width',
            values: ['number'],
            default: '50',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Loading spinners are used when retrieving data or performing slow
              computations. They notify to the user that their request is being
              processed. Although they do not provide details about what is
              occurring on the back-end, they reassure the user that their
              action is being processed.
            </p>
          </div>
          <LoaderSizes />
        </DocViewer>

        <DocViewer
          title="Thickness"
          code={LoaderThicknessExample}
          type={{
            name: 'thickness',
            values: ['number'],
            default: '5',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Loaders are a stroke based SVG element. You can make them thicker
              or thinner by using the <code>thickness</code> prop.
            </p>
          </div>
          <LoaderThickness />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={LoaderColorsExample}
          type={{
            name: 'classNames',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Loaders are an animated native SVG element, their stroke inherits
              the color set on their main wrapper element. To change a loader
              color, simply use the <code>classNames</code> prop and add any of
              the Tailwind CSS color utilities (<code>text-*</code>).
            </p>
          </div>
          <LoaderColors />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all loader props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/iconbox"
          prevLabel="Icon boxes"
          nextHref="/documentation/message"
          nextLabel="Messages"
        />
      </DocContainer>
    </Layout>
  );
};

export default Loader;
