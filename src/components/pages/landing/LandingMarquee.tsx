'use client';

import React, { type FC } from 'react';
import Image from 'next/image';
import Marquee from 'react-marquee-slider';

import { MarqueeOne, MarqueeTwo } from '@/data/landing';

const LandingMarquee: FC = () => {
  return (
    <div className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            High Quality UI
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            Outstanding demo pages
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Xpulse components and pages are designed to be responsive,
            beautiful, modern and aim to provide a unique look for your next
            app. Check out a (very) small portion of the demos that ship with
            Xpulse.
          </p>
        </div>
      </div>
      <div className="flex max-h-[320px] w-full py-3">
        <Marquee
          velocity={32}
          resetAfterTries={200}
          scatterRandomly={false}
          direction="rtl"
          onInit={() => console.log('Init')}
          onFinish={() => console.log('Finish')}
        >
          {MarqueeOne.map((item, index) => (
            <div key={index} className="w-[540px] px-3">
              <Image
                src={item.screenshotLight}
                className="block rounded-xl border border-muted-200 dark:hidden"
                alt=""
                width={800}
                height={600}
              />
              <Image
                src={item.screenshotDark}
                className="hidden rounded-xl border border-muted-800 dark:block"
                alt=""
                width={800}
                height={600}
              />
            </div>
          ))}
        </Marquee>
      </div>
      <div className="flex max-h-[320px] w-full py-3">
        <Marquee
          velocity={32}
          resetAfterTries={200}
          scatterRandomly={false}
          direction="ltr"
          onInit={() => console.log('Init')}
          onFinish={() => console.log('Finish')}
        >
          {MarqueeTwo.map((item, index) => (
            <div key={index} className="w-[540px] px-3">
              <Image
                src={item.screenshotLight}
                className="block rounded-xl border border-muted-200 dark:hidden"
                alt=""
                width={800}
                height={600}
              />
              <Image
                src={item.screenshotDark}
                className="hidden rounded-xl border border-muted-800 dark:block"
                alt=""
                width={800}
                height={600}
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default LandingMarquee;
