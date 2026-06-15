import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';

import SwiperBase from '@/documentation/elements/swiper/swiper-base';
import SwiperBaseExample from '@/documentation/elements/swiper/swiper-base-example';
import SwiperMouseWheel from '@/documentation/elements/swiper/swiper-mousewheel';
import SwiperMouseWheelExample from '@/documentation/elements/swiper/swiper-mousewheel-example';
import SwiperFade from '@/documentation/elements/swiper/swiper-fade';
import SwiperFadeExample from '@/documentation/elements/swiper/swiper-fade-example';
import SwiperThumb from '@/documentation/elements/swiper/swiper-thumb';
import SwiperThumbExample from '@/documentation/elements/swiper/swiper-thumb-example';
import Props from '@/documentation/elements/swiper/swiper-props';
import Slots from '@/documentation/elements/swiper/swiper-slots';

const Swiper = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Swiper',
      href: '#',
    },
  ];
  return (
    <Layout title="Swiper" color="muted">
      <DocContainer title="Swiper" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Coverflow"
          code={SwiperBaseExample}
          type={{
            name: 'effect',
            values: ['coverflow'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://swiperjs.com/react">Swiper.js</DocLink> for
              React. The below example shows how to use the{' '}
              <code>coverflow</code> effect.
            </p>
          </div>
          <SwiperBase />
        </DocViewer>

        <DocViewer
          title="Mousewheel"
          code={SwiperMouseWheelExample}
          type={{
            name: 'effect',
            values: ['mousewheel'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://swiperjs.com/react">Swiper.js</DocLink> for
              React. The below example shows how to use the{' '}
              <code>mousewheel</code> effect.
            </p>
          </div>
          <SwiperMouseWheel />
        </DocViewer>

        <DocViewer
          title="Fade"
          code={SwiperFadeExample}
          type={{
            name: 'effect',
            values: ['fade'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://swiperjs.com/react">Swiper.js</DocLink> for
              React. The below example shows how to use the <code>fade</code>{' '}
              effect. It also adds a custom navigation component to the slider.
            </p>
          </div>
          <SwiperFade />
        </DocViewer>

        <DocViewer
          title="Thumbs"
          code={SwiperThumbExample}
          type={{
            name: 'effect',
            values: ['thumbs'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Xpulse provides an implementation of the popular{' '}
              <DocLink href="https://swiperjs.com/react">Swiper.js</DocLink> for
              React. The below example shows how to use the <code>thumbs</code>{' '}
              effect. It also adds a custom navigation component to the slider.
            </p>
          </div>
          <SwiperThumb />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Most used swiper props."
          props={Props}
        >
          <p className="text-sm text-muted-400">
            All swiper props and API can be found on the official{' '}
            <DocLink href="https://swiperjs.com/swiper-api">
              Swiper documentation
            </DocLink>
          </p>
          .
        </DocProps>
        <DocSlots
          title="Slots"
          subtitle="Contains all swiper slots."
          slots={Slots}
        >
          <p className="text-sm text-muted-400">
            All <code>swiper</code> slots and API can be found on the official{' '}
            <DocLink href="https://swiperjs.com/swiper-api">
              Swiper documentation
            </DocLink>
          </p>
        </DocSlots>

        <DocNavigation
          prevHref="/documentation/player"
          prevLabel="React player"
          nextHref="/documentation/icons"
          nextLabel="React Iconify"
        />
      </DocContainer>
    </Layout>
  );
};

export default Swiper;
