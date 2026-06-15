import React from 'react';
import { useState } from 'react';
import { LAYOUTS, useLayoutContext } from '@/context/LayoutContext';
import Image from 'next/image';
import { Icon } from '@iconify/react';

const LayoutSwitcher = () => {
  const { setActiveLayout, activeLayout } = useLayoutContext();

  function handleLayout(e: any) {
    setActiveLayout(e.target.value);
    setOpen((state) => (state = false));
  }

  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen((state) => !state);
  };

  return (
    <div className="group/layouts">
      <button
        type="button"
        className={`fixed bottom-5 end-5 z-[999] flex w-48 items-center gap-2 rounded-lg border border-muted-200 bg-white px-4 py-3 text-start shadow-lg shadow-muted-300/30 transition-all duration-300 hover:border-primary-500 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30 dark:hover:border-primary-500 ${
          open
            ? 'pointer-events-none translate-y-full opacity-0'
            : 'pointer-events-auto translate-y-0 opacity-100'
        }`}
        onClick={handleOpen}
      >
        <Icon
          icon="ph:layout-duotone"
          className="h-6 w-6 shrink-0 text-muted-400 transition-colors duration-300 group-hover/layouts:text-primary-500"
        />
        <div className="font-sans">
          <h5 className="text-[0.85rem] capitalize leading-none text-muted-800 dark:text-muted-100">
            {activeLayout.split('-').join(' ')}
          </h5>
          <span className="block text-xs text-muted-400">
            Try other layouts
          </span>
        </div>
      </button>
      <div
        className={`fixed bottom-5 end-5 z-[1000] h-[580px] w-[480px] max-w-[90%] overflow-hidden rounded-lg border border-muted-200 bg-white shadow-lg shadow-muted-300/30 transition-all duration-300 hover:border-primary-500 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30 dark:hover:border-primary-500 sm:h-96 sm:max-w-[80%] ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-full opacity-0'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-muted-200 px-6 dark:border-muted-800">
          <div>
            <h3 className="font-sans font-medium text-muted-800 dark:text-muted-100">
              Master layouts
            </h3>
          </div>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-muted-100 transition-colors duration-300 hover:bg-muted-200 dark:bg-muted-800 dark:hover:bg-muted-700"
            onClick={handleOpen}
          >
            <Icon
              icon="lucide:x"
              className="h-4 w-4 text-muted-500 dark:text-muted-200"
            />
          </button>
        </div>
        <div className="slimscroll relative grid grid-cols-2 gap-6 overflow-y-auto p-6 sm:grid-cols-3">
          {LAYOUTS.map((layout, index) => (
            <div key={index} className="group/radio relative">
              <input
                type="radio"
                name="layout"
                className="absolute start-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                value={layout}
                onChange={handleLayout}
              />
              <div className="relative text-center">
                <div className="relative">
                  <Image
                    src={`/img/illustrations/switcher/${layout}.svg`}
                    height={100}
                    width={40}
                    className={`block w-full transition-opacity duration-300 dark:hidden ${
                      activeLayout === layout
                        ? 'opacity-100'
                        : 'opacity-50 group-hover/radio:opacity-80'
                    }`}
                    alt="Layout icon"
                  />
                  <Image
                    src={`/img/illustrations/switcher/${layout}-dark.svg`}
                    height={100}
                    width={40}
                    className={`hidden w-full transition-opacity duration-300 dark:block ${
                      activeLayout === layout
                        ? 'opacity-100'
                        : 'opacity-50 group-hover/radio:opacity-80'
                    }`}
                    alt="Layout icon"
                  />
                  <div
                    className={`absolute end-0 top-0 z-10 h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-success-500 dark:border-muted-950 ${
                      activeLayout === layout ? 'flex' : 'hidden'
                    }`}
                  >
                    <Icon icon="lucide:check" className="h-3 w-3 text-white" />
                  </div>
                </div>
                <span
                  className={`block font-sans text-xs  ${
                    activeLayout === layout
                      ? 'text-primary-500'
                      : 'text-muted-400'
                  }`}
                >
                  {layout
                    .split('-')
                    .map((word) => {
                      return word.charAt(0).toUpperCase() + word.slice(1);
                    })
                    .join(' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LayoutSwitcher;
