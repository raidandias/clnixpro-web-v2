import React, { type FC } from 'react';
import AppNavbar from './AppNavbar';
import Panel from './Panel';
import Sidebar from './sidebar-menu/Sidebar';
import AppOverlay from '@/components/widgets/AppOverlay';
import { MenuContextProvider } from '@/context/MenuContext';

interface ProviderProps {
  fullwidth?: boolean;
  horizontal?: boolean;
}

const SidebarCollapseProvider: FC<ProviderProps> = ({
  fullwidth = false,
  horizontal = false,
}) => {
  return (
    <>
      <MenuContextProvider>
        <Sidebar />
      </MenuContextProvider>

      <AppNavbar
        fullwidth={fullwidth ? fullwidth : false}
        horizontal={horizontal ? horizontal : false}
      />

      <Panel />

      <AppOverlay />
    </>
  );
};

export default SidebarCollapseProvider;
