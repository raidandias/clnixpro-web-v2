import React, { type FC } from 'react';
import IconSidebar from './IconSidebar';
import MenuSidebar from './MenuSidebar';
import AppNavbar from './AppNavbar';
import Panel from './Panel';
import AppOverlay from '@/components/widgets/AppOverlay';

interface ProviderProps {
  fullwidth?: boolean;
  horizontal?: boolean;
  nopush?: boolean;
}

const SidebarPanelFloatProvider: FC<ProviderProps> = ({
  fullwidth = false,
  horizontal = false,
  nopush = false,
}) => {
  return (
    <>
      <IconSidebar />

      <MenuSidebar />

      <AppNavbar
        fullwidth={fullwidth ? fullwidth : false}
        horizontal={horizontal ? horizontal : false}
        nopush={nopush ? nopush : false}
      />

      <Panel />

      <AppOverlay />
    </>
  );
};

export default SidebarPanelFloatProvider;
