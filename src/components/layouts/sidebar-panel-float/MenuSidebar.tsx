import React from 'react';
import { useDashboardContext } from '@/context/DashboardContext';
import SidebarMenu1 from './sidebar-menu/SidebarMenu1';
import SidebarMenu2 from './sidebar-menu/SidebarMenu2';
import SidebarMenu3 from './sidebar-menu/SidebarMenu3';
import SidebarMenu4 from './sidebar-menu/SidebarMenu4';
import SidebarMenu5 from './sidebar-menu/SidebarMenu5';

const MenuSidebar = () => {
  const {
    sidebarOpened,
    isSidebarOpenedMobile,
    setIsSidebarOpenedMobile,
    setSidebarOpened,
  } = useDashboardContext();

  return (
    <nav
      className={`fixed start-0 top-0 z-[38] h-full w-[calc(100%-80px)] overflow-hidden border-0 border-muted-200 bg-white transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 md:w-[250px] lg:start-20   ${
        sidebarOpened
          ? 'is-sidebar-translated translate-x-0 border-r'
          : ' -translate-x-[130%]'
      } ${
        isSidebarOpenedMobile
          ? 'is-menu-sidebar-translated-mobile start-20 translate-x-0'
          : ' -translate-x-[130%]'
      }`}
    >
      <div className="h-full">
        <ul>
          <li className="flex min-h-[65px] items-center justify-end border-b border-muted-200 px-4 dark:border-muted-800">
            <h2 className="me-auto font-sans text-base font-light uppercase leading-[2] tracking-[3px] text-muted-800 dark:text-muted-100">
              Xpulse
            </h2>
            <a
              className="opacity-1 relative flex h-10 w-10 cursor-pointer items-center justify-center p-0 text-center text-xl leading-[48px] text-muted-400 transition-opacity duration-[400ms]"
              onClick={() => {
                setIsSidebarOpenedMobile(false);
                setSidebarOpened(false);
              }}
            >
              <span
                className={`relative block h-[22px] w-[30px]  ${
                  sidebarOpened || isSidebarOpenedMobile ? 'active' : ''
                }`}
              >
                <span className="block h-[22px] w-[30px]">
                  <i
                    className={`absolute block h-0.5 w-5 bg-muted-400 transition-all duration-200 ease-in-out ${
                      sidebarOpened || isSidebarOpenedMobile
                        ? 'start-1/2 top-3 -ms-2.5 -mt-0.5 rotate-45'
                        : 'top=[7px] ms-2.5'
                    } `}
                  ></i>
                  <i
                    className={`absolute top-[11px] -ms-2.5 -mt-px block bg-muted-400 transition-all duration-200 ease-in-out ${
                      sidebarOpened || isSidebarOpenedMobile
                        ? 'invisible start-[70%] h-[3px] w-px'
                        : 'start-1/2 h-px w-5'
                    } `}
                  ></i>
                  <i
                    className={`absolute start-1/2 block h-0.5 w-5 bg-muted-400 transition-all duration-200 ease-in-out ${
                      sidebarOpened || isSidebarOpenedMobile
                        ? 'top-3 -ms-2.5 -mt-0.5   rotate-[135deg]'
                        : 'top-3.5 ms-2.5 mt-0.5 '
                    }`}
                  ></i>
                </span>
              </span>
            </a>
          </li>
        </ul>

        <SidebarMenu1 />
        <SidebarMenu2 />
        <SidebarMenu3 />
        <SidebarMenu4 />
        <SidebarMenu5 />
      </div>
    </nav>
  );
};

export default MenuSidebar;
