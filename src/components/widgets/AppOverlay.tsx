import React from 'react';
import { useDashboardContext } from '@/context/DashboardContext';

const AppOverlay = () => {
  const { setIsSidebarOpenedMobile, isSidebarOpenedMobile } =
    useDashboardContext();

  return (
    <div
      className={`inset-O fixed z-[37] h-full w-full bg-muted-950 transition-opacity duration-300 ${
        isSidebarOpenedMobile
          ? 'pointer-events-auto opacity-60 dark:opacity-50 lg:pointer-events-none lg:hidden lg:opacity-0'
          : 'pointer-events-none !opacity-0'
      }`}
      onClick={() => setIsSidebarOpenedMobile(!isSidebarOpenedMobile)}
    ></div>
  );
};

export default AppOverlay;
