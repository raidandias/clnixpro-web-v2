import React, { useState, type FC } from 'react';
import { Icon } from '@iconify/react';
import { useDashboardContext } from '@/context/DashboardContext';
import useScroll from '@/hooks/useScroll';

import AccountDropdown from './app-navbar/AccountDropdown';
import MessagesDropdown from './app-navbar/MessagesDropdown';
import NotificationsDropdown from './app-navbar/NotificationsDropdown';
import SearchResults from './app-navbar/SearchResults';
import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';

interface AppNavbarProps {
  fullwidth?: boolean;
  horizontal?: boolean;
}

const HEIGHT = 60;

const AppNavbar: FC<AppNavbarProps> = ({
  fullwidth = false,
  horizontal = false,
}) => {
  const [isMobileSearchActive, setIsMobileSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const scrolled = useScroll(HEIGHT);

  const {
    sidebarOpened,
    isPanelOpened,
    setIsPanelOpened,
    setIsSidebarOpenedMobile,
    setSidebarOpened,
  } = useDashboardContext();

  function showSidebar() {
    setIsSidebarOpenedMobile(true);
    setSidebarOpened(true);
  }
  return (
    <div
      className={`fixed start-0 top-0 z-10 w-full transition-all duration-300  ${scrolled ? 'active' : ''
        } ${sidebarOpened ? 'lg:ms-[280px] lg:w-[calc(100%-280px)] xl:px-10' : ''
        }`}
    >
      <div
        className={`relative mx-auto w-full px-4 lg:px-10
          ${fullwidth ? 'max-w-full' : 'max-w-7xl'}
          ${horizontal ? 'xl:px-10' : 'xl:px-0'}
        `}
      >
        <div
          className={`relative z-[1] flex h-[60px] w-full items-center justify-between rounded-2xl transition-all duration-300 ${scrolled
              ? 'mt-4 border border-muted-200 bg-white px-2 shadow-lg shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/30'
              : ''
            }`}
        >
          <div
            className={`flex-grow-[2] items-center md:max-w-[680px] ${isMobileSearchActive ? 'hidden' : 'flex '
              }`}
          >
            <div
              className={`h-10 items-center justify-center ps-2 ${sidebarOpened ? 'lg:hidden' : 'flex'
                } `}
            >
              <button
                onClick={showSidebar}
                className={`relative me-4 inline-block h-[1em] w-[1em] cursor-pointer text-[1.6rem] before:absolute before:start-[0.125em] before:top-1/2 before:-mt-[0.225em] before:hidden before:h-[0.05em] before:w-[.35em] before:bg-muted-400 before:content-[''] after:absolute after:start-[0.125em] after:top-1/2 after:mt-[0.225em] after:hidden after:h-[0.05em] after:w-[.75em] after:bg-muted-400 after:content-[''] [&>*]:pointer-events-none ${sidebarOpened ? '' : ''
                  }`}
              >
                <span className="absolute start-[0.125em] top-1/2 mt-[.025em] block h-[0.05em] w-[.75em] bg-muted-400 transition-all duration-[250ms] ease-in-out before:absolute before:start-0 before:top-0 before:block before:h-[.05em] before:w-[.75em] before:-translate-y-[.25em] before:bg-muted-400 before:content-[''] after:absolute after:start-0 after:top-0 after:block after:h-[.05em] after:w-[.75em] after:translate-y-[.25em] after:bg-muted-400 after:content-['']"></span>
              </button>
            </div>

            <div className="hidden w-full max-w-[380px] md:block">
              <div className="relative text-base">
                <input
                  type="text"
                  className="peer relative inline-flex h-10 w-full max-w-full items-center justify-start rounded-lg border border-muted-200 bg-white py-2 pe-3 ps-10 font-sans text-base leading-snug text-muted-600 outline-none outline-0 outline-offset-0 outline-current transition-all duration-300 placeholder:text-muted-300 focus-visible:shadow-lg focus-visible:shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-300 placeholder:dark:text-muted-700 dark:focus-visible:shadow-muted-800/30"
                  placeholder="Procurar no ClinixPro, components..."
                  value={searchTerm}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    setSearchTerm(event.currentTarget.value);
                  }}
                />

                <div className="absolute start-0 top-0 z-[1] flex h-10 w-10 items-center justify-center text-muted-400 transition-colors duration-300 dark:text-muted-500 peer-checked:[&>svg]:text-primary-500 peer-focus:[&>svg]:stroke-primary-500 peer-focus:[&>svg]:text-primary-500 ">
                  <Icon
                    icon="lucide:search"
                    className="text-lg transition-colors duration-300"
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
                className="h-5 w-5 text-muted-400 transition-colors duration-300"
              />
            </button>

            <MessagesDropdown />

            <NotificationsDropdown />

            <button
              onClick={() => setIsPanelOpened(!isPanelOpened)}
              className="mask mask-blob relative flex h-10 w-10 cursor-pointer items-center justify-center text-muted-400 transition-colors duration-300 hover:bg-primary-500/10 hover:text-primary-500 dark:hover:bg-primary-500/20"
            >
              <Icon icon="ph:circles-four-duotone" className="h-5 w-5" />
            </button>

            <ThemeSwitcher />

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
                  className="peer relative inline-flex h-10 w-full max-w-full items-center justify-start rounded-lg border border-muted-200 bg-white py-2 pe-3 ps-10 text-base leading-tight text-muted-500 outline-none outline-0 outline-offset-0 outline-current transition-all duration-300 placeholder:text-muted-300 focus-visible:shadow-lg focus-visible:shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-300 placeholder:dark:text-muted-700 dark:focus-visible:shadow-muted-800/30"
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    setSearchTerm(event.currentTarget.value);
                  }}
                />

                <div className="absolute start-0 top-0 z-[1] flex h-10 w-10 items-center justify-center transition-colors duration-300">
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
    </div>
  );
};

export default AppNavbar;
