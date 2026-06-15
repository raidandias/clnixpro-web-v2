import React, { type FC, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Radio from '@/components/elements/form/radio/Radio';

import { demos } from '@/data/screenshots';

interface LandingDemosProps {
  limit?: number;
}

const LandingDemos: FC<LandingDemosProps> = ({ limit = undefined }) => {
  //Get all categories from demos and flatten them in a single array and merge duplicates
  const cats = demos.map((demo) => demo.categories).flat();
  const categories = Array.from(new Set(cats));

  //Process demos
  const processedDemos = limit ? demos.slice(0, limit) : demos;
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredDemos, setFilteredDemos] = useState(processedDemos);

  //Handle category change
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredDemos(processedDemos);
    } else {
      const filtered = processedDemos.filter((demo) =>
        demo.categories?.includes(category),
      );
      setFilteredDemos(filtered);
    }
  };

  return (
    <div className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Prebuilt pages
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            {demos.length}+ High quality demos
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Xpulse ships with {demos.length}+ prebuilt pages, including
            dashboard and app examples, as well as collections like lists,
            grids, profile and personal pages and many other authentication and
            utility pages.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="relative col-span-12 hidden lg:col-span-2 lg:block ltablet:col-span-2 ltablet:block">
            <ul className="space-y-3 lg:sticky lg:top-28">
              <li className="capitalize">
                <Radio
                  color="primary"
                  label="All Pages"
                  checked={activeCategory === 'all'}
                  onChange={() => handleCategoryChange('all')}
                />
              </li>
              {categories.map((category, index) => (
                <li key={index} className="capitalize">
                  <Radio
                    color="primary"
                    label={category ? category : ''}
                    checked={activeCategory === category}
                    onChange={() =>
                      handleCategoryChange(category ? category : '')
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-10 ltablet:col-span-10">
            <div className="grid gap-8 sm:grid-cols-2">
              {filteredDemos.map((screenshot, index) => (
                <Link
                  href={screenshot.link}
                  key={index}
                  className="group relative block"
                >
                  <div className="pb-4">
                    <Image
                      width={487}
                      height={271}
                      className="block rounded-lg border border-muted-200 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:group-hover:opacity-75 dark:hidden"
                      src={screenshot.screenshotLight}
                      alt="screenshot light image"
                      priority={index < 3 ? true : false}
                    />
                    <Image
                      width={487}
                      height={271}
                      className="hidden rounded-lg border border-muted-800 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:group-hover:opacity-75 dark:block"
                      src={screenshot.screenshotDark}
                      alt="screenshot dark image"
                      priority={index < 3 ? true : false}
                    />
                    <div className="absolute inset-x-0 -bottom-2 mx-auto max-w-[85%]">
                      <div className="relative flex items-center rounded-xl border border-muted-200 bg-white p-4 shadow-lg shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/20">
                        <div>
                          <h3 className="mx-auto font-sans text-sm font-medium leading-none text-muted-800 dark:text-white">
                            {screenshot.name}
                          </h3>
                          <span className="font-sans text-xs text-muted-500 dark:text-muted-400">
                            {screenshot.description}
                          </span>
                        </div>
                        <div className="me-2 ms-auto flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/10 text-primary-500 motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:duration-300 motion-safe:group-hover:opacity-100">
                          <Icon
                            icon="lucide:arrow-right"
                            className="h-4 w-4 motion-safe:-translate-x-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0 motion-reduce:translate-x-0"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            {limit && (
              <div
                v-if="props.cta"
                className="mt-24 flex items-center justify-center"
              >
                <ButtonLink href="/demos" color="primary" variant="outlined">
                  View All {demos.length} Demos
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingDemos;
