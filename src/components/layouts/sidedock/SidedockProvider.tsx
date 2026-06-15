import React from 'react';
import SidebarCollapsed from './sidebar/SidebarCollapsed';
import SidebarExpanded from './sidebar/SidebarExpanded';
import AppOverlay from '@/components/widgets/AppOverlay';

const SidedockProvider = () => {
  return (
    <>
      <SidebarCollapsed />
      <SidebarExpanded />
      <AppOverlay />
    </>
  );
};

export default SidedockProvider;
