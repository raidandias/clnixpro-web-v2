import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';

import LightboxSingle from '@/documentation/elements/lightbox/lightbox-single';
import LightboxSingleExample from '@/documentation/elements/lightbox/lightbox-single-example';
import LightboxGallery from '@/documentation/elements/lightbox/lightbox-gallery';
import LightboxGalleryExample from '@/documentation/elements/lightbox/lightbox-gallery-example';
import LightboxLoop from '@/documentation/elements/lightbox/lightbox-loop';
import LightboxLoopExample from '@/documentation/elements/lightbox/lightbox-loop-example';
import Props from '@/documentation/elements/lightbox/lightbox-props';

const LightboxDemo = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Lightbox',
      href: '#',
    },
  ];
  return (
    <Layout title="Lightbox" color="muted">
      <DocContainer title="Lightbox" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Single lightbox"
          code={LightboxSingleExample}
          type={{
            name: 'setLightbox',
            values: ['true', 'false'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://fslightbox.com/react">
                fslightbox.js
              </DocLink>{' '}
              for React. The below example shows how to use single lightboxes.
            </p>
          </div>
          <LightboxSingle />
        </DocViewer>

        <DocViewer
          title="Gallery lightbox"
          code={LightboxGalleryExample}
          type={{
            name: 'setLightbox',
            values: ['true', 'false'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://fslightbox.com/react">
                fslightbox.js
              </DocLink>{' '}
              for React. The below example shows how to use a gallery lightbox.
              All images are shown when the lightbox is opened.
            </p>
          </div>
          <LightboxGallery />
        </DocViewer>

        <DocViewer
          title="Loop lightbox"
          code={LightboxLoopExample}
          type={{
            name: 'setLightbox',
            values: ['true', 'false'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://fslightbox.com/react">
                fslightbox.js
              </DocLink>{' '}
              for React. The below example shows how to use a loop lightbox.
              When clicked, the correct image is retrieved with its index.
            </p>
          </div>
          <LightboxLoop />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all lightbox props."
          props={Props}
        />

        <DocNavigation
          prevHref="/documentation/popover"
          prevLabel="Popovers"
          nextHref="/documentation/toast"
          nextLabel="Toasts"
        />
      </DocContainer>
    </Layout>
  );
};

export default LightboxDemo;
