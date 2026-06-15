import React, { useState, type FC } from 'react';
import { useDashboardContext } from '@/context/DashboardContext';
import { Icon } from '@iconify/react';

import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';
import MessagesDropdown from './navbar/MessagesDropdown';
import NotificationsDropdown from './navbar/NotificationsDropdown';
import AccountDropdown from './navbar/AccountDropdown';
import useScroll from '@/hooks/useScroll';
import SearchResults from './navbar/SearchResults';

interface NavbarProps {
  fullwidth?: boolean;
  horizontal?: boolean;
}

const HEIGHT = 60;

const Navbar: FC<NavbarProps> = ({ fullwidth = false, horizontal = false }) => {
  const [isMobileSearchActive, setIsMobileSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const scrolled = useScroll(HEIGHT);
  const afterScrolled = useScroll(HEIGHT + 5);
  const showStickeyNav = useScroll(HEIGHT + 10);

  const { sidebarOpened, setIsSidebarOpenedMobile, isSidebarOpenedMobile } =
    useDashboardContext();

  return (
    <div
      className={`relative  z-10  mx-auto !h-[60px] !min-h-0 w-full transition-all duration-300 
        ${horizontal ? '-mb-16' : ''}
        ${fullwidth ? 'max-w-full pe-4 md:pe-8' : 'max-w-7xl'}
      `}
    >
      <div className={`flex h-[60px] w-full items-center justify-between`}>
        <div
          className={`flex-grow-[2] items-center md:max-w-[680px] ${isMobileSearchActive ? 'hidden' : 'flex '
            }`}
        >
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsSidebarOpenedMobile(!isSidebarOpenedMobile)}
              className={`relative me-4 inline-block h-[1em] w-[1em] cursor-pointer text-2xl before:absolute before:start-[0.125em] before:top-1/2 before:-mt-[0.225em] before:hidden before:h-[0.05em] before:w-[.35em] before:bg-muted-400 before:content-[''] after:absolute after:start-[0.125em] after:top-1/2 after:mt-[0.225em] after:hidden after:h-[0.05em] after:w-[.75em] after:bg-muted-400 after:content-[''] [&>*]:pointer-events-none ${sidebarOpened ? '' : ''
                }`}
            >
              <span className="absolute start-[0.125em] top-1/2 mt-[.025em] block  h-[0.05em] w-[.75em] bg-muted-400 transition-all duration-[250ms] ease-in-out before:absolute before:start-0 before:top-0 before:block before:h-[.05em] before:w-[.75em] before:-translate-y-[.25em] before:bg-muted-400 before:content-[''] after:absolute after:start-0 after:top-0 after:block after:h-[.05em] after:w-[.75em] after:translate-y-[.25em] after:bg-muted-400 after:content-['']"></span>
            </button>
          </div>

          <div className="hidden w-full md:block">
            <div className="relative max-w-sm text-base">
              <input
                type="text"
                className="peer relative inline-flex h-10 w-full items-center justify-start rounded-[.65rem] border border-muted-200 bg-white py-2 pe-3 ps-10 text-base leading-[1.5] text-muted-500 outline-none outline-0 outline-offset-0 outline-current transition-all duration-300 placeholder:text-muted-300 focus-visible:shadow-lg focus-visible:shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:text-muted-400 dark:placeholder:text-muted-700 dark:focus-visible:shadow-muted-800/30"
                placeholder="Procurar no ClinixPro, components..."
                value={searchTerm}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setSearchTerm(event.currentTarget.value);
                }}
              />

              <div className="absolute start-0 top-0 z-[1] flex h-10 w-10 items-center justify-center transition-colors duration-300 peer-checked:[&>svg]:text-primary-500 peer-focus:[&>svg]:stroke-primary-500 peer-focus:[&>svg]:text-primary-500">
                <Icon
                  icon="lucide:search"
                  className="text-lg text-muted-300 transition-colors duration-300 dark:text-muted-700"
                />
              </div>

              <SearchResults searchTerm={searchTerm} id="mobile" />
            </div>
          </div>
        </div>
        <div
          className={`items-center gap-2 ${isMobileSearchActive ? 'hidden' : 'flex'
            }`}
        >
          <button
            onClick={() => setIsMobileSearchActive(true)}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 md:hidden"
          >
            <Icon
              icon="lucide:search"
              className="h-4 w-4 text-muted-400 transition-colors duration-300"
            />
          </button>

          <MessagesDropdown />

          <NotificationsDropdown />

          <ThemeSwitcher className="rounded-full border border-muted-200 ![mask-image:none] dark:border-muted-800" />

          <AccountDropdown />
        </div>

        <div
          className={`w-full ${isMobileSearchActive ? 'flex md:hidden' : 'hidden'
            }`}
        >
          <div className="w-full">
            <div className="relative text-base">
              <input
                type="text"
                value={searchTerm}
                placeholder="Procurar no ClinixPro, components..."
                className="peer relative inline-flex h-10 w-full max-w-full items-center justify-start rounded-[.65rem] border border-muted-200 bg-white py-2 pe-3 ps-10 text-base leading-[1.5] text-muted-500 outline-none outline-0 outline-offset-0 outline-current transition-all duration-300 placeholder:text-muted-300 focus-visible:shadow-lg focus-visible:shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:text-muted-400 dark:placeholder:text-muted-700 dark:focus-visible:shadow-muted-800/30"
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setSearchTerm(event.currentTarget.value);
                }}
              />

              <div className="absolute start-0 top-0 z-[1] flex h-10 w-10 items-center justify-center transition-colors duration-300 peer-checked:[&>svg]:text-primary-500 peer-focus:[&>svg]:stroke-primary-500 peer-focus:[&>svg]:text-primary-500">
                <Icon
                  icon="lucide:search"
                  className="h-4 w-4 text-muted-400 transition-colors duration-300"
                />
              </div>

              <button
                onClick={() => {
                  setSearchTerm('');
                  setIsMobileSearchActive(false);
                }}
                className="absolute end-0 top-0 z-[1] flex h-10 w-10 items-center justify-center transition-colors duration-300"
              >
                <Icon
                  icon="lucide:x"
                  className="h-4 w-4 text-muted-400 transition-colors duration-300"
                />
              </button>

              <SearchResults searchTerm={searchTerm} id="mobile" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
