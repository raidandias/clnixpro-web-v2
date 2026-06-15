import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Icon } from '@iconify/react';
import { MenuContextProvider } from '@/context/MenuContext';
import { useDashboardContext } from '@/context/DashboardContext';
import { DOCUMENTATION } from '@/data/constants/icon-sidabar';
import { base, form, addon } from '@/data/documentation';

const SidebarMenu5 = () => {
  const { activeSidebar, setIsSidebarOpenedMobile, setSidebarOpened } =
    useDashboardContext();
  const router = useRouter();
  return (
    <>
      {activeSidebar === DOCUMENTATION && (
        <div
          id="doc-menu"
          className="slimscroll h-[calc(100%_-_65px)] animate-[fadeInLeft_.5s] overflow-y-auto px-4 py-3 pb-10"
        >
          <MenuContextProvider>
            <div className="space-y-10 pt-5">
              <div>
                <div className="mb-4">
                  <p className="font-sans text-xs uppercase text-muted-400">
                    Documentation
                  </p>
                </div>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/documentation"
                      className={`flex items-center gap-2 font-sans text-sm  ${
                        router.pathname === '/documentation'
                          ? 'text-primary-500'
                          : 'text-muted-500 transition-colors duration-300 hover:text-muted-400 dark:hover:text-muted-100'
                      }`}
                      onClick={() => {
                        setIsSidebarOpenedMobile(false);
                        setSidebarOpened(false);
                      }}
                    >
                      <span>Documentation Hub</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/documentation/quick-start"
                      className={`flex items-center gap-2 font-sans text-sm  ${
                        router.pathname === '/documentation/quick-start'
                          ? 'text-primary-500'
                          : 'text-muted-500 transition-colors duration-300 hover:text-muted-400 dark:hover:text-muted-100'
                      }`}
                      onClick={() => {
                        setIsSidebarOpenedMobile(false);
                        setSidebarOpened(false);
                      }}
                    >
                      <span>Quick start guide</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/documentation/color-system"
                      className={`flex items-center gap-2 font-sans text-sm  ${
                        router.pathname === '/documentation/color-system'
                          ? 'text-primary-500'
                          : 'text-muted-500 transition-colors duration-300 hover:text-muted-400 dark:hover:text-muted-100'
                      }`}
                      onClick={() => {
                        setIsSidebarOpenedMobile(false);
                        setSidebarOpened(false);
                      }}
                    >
                      <span>Color system</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/documentation/master-layouts"
                      className={`flex items-center gap-2 font-sans text-sm  ${
                        router.pathname === '/documentation/master-layouts'
                          ? 'text-primary-500'
                          : 'text-muted-500 transition-colors duration-300 hover:text-muted-400 dark:hover:text-muted-100'
                      }`}
                      onClick={() => {
                        setIsSidebarOpenedMobile(false);
                        setSidebarOpened(false);
                      }}
                    >
                      <span>Master layouts</span>
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="mb-4">
                  <p className="font-sans text-xs uppercase text-muted-400">
                    Base Elements
                  </p>
                </div>
                <ul className="space-y-2">
                  {base?.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2 font-sans text-sm  ${
                          router.pathname === item.href
                            ? 'text-primary-500'
                            : 'text-muted-500 transition-colors duration-300 hover:text-muted-400 dark:hover:text-muted-100'
                        }`}
                        onClick={() => {
                          setIsSidebarOpenedMobile(false);
                          setSidebarOpened(false);
                        }}
                      >
                        <Icon icon={item.icon} className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-4">
                  <p className="font-sans text-xs uppercase text-muted-400">
                    Form Elements
                  </p>
                </div>
                <ul className="space-y-2">
                  {form?.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2 font-sans text-sm  ${
                          router.pathname === item.href
                            ? 'text-primary-500'
                            : 'text-muted-500 transition-colors duration-300 hover:text-muted-400 dark:hover:text-muted-100'
                        }`}
                        onClick={() => {
                          setIsSidebarOpenedMobile(false);
                          setSidebarOpened(false);
                        }}
                      >
                        <Icon icon={item.icon} className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-4">
                  <p className="font-sans text-xs uppercase text-muted-400">
                    Addons & Plugins
                  </p>
                </div>
                <ul className="space-y-2">
                  {addon?.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2 font-sans text-sm  ${
                          router.pathname === item.href
                            ? 'text-primary-500'
                            : 'text-muted-500 transition-colors duration-300 hover:text-muted-400 dark:hover:text-muted-100'
                        }`}
                        onClick={() => {
                          setIsSidebarOpenedMobile(false);
                          setSidebarOpened(false);
                        }}
                      >
                        <Icon icon={item.icon} className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MenuContextProvider>
        </div>
      )}
    </>
  );
};

export default SidebarMenu5;
