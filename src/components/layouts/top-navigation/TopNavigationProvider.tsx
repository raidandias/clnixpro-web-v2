import React, { type FC } from 'react';
import AppNavbar from './AppNavbar';
import Panel from './Panel';
import TopNavbar from './TopNavbar';

interface ProviderProps {
  fullwidth?: boolean;
  horizontal?: boolean;
}

const TopNavigationProvider: FC<ProviderProps> = ({
  fullwidth = false,
  horizontal = false,
}) => {
  return (
    <>
      <TopNavbar />
      <AppNavbar
        fullwidth={fullwidth ? fullwidth : false}
        horizontal={horizontal ? horizontal : false}
      />
      <Panel />
    </>
  );
};

export default TopNavigationProvider;
