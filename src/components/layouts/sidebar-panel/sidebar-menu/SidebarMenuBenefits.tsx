import React from 'react';
import MenuItemSingle from './MenuItemSingle';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { BENEFITS } from '@/data/constants/icon-sidabar';

const SidebarMenuBenefits = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === BENEFITS && (
        <ul id="benefits-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItemSingle
              title="Benefícios"
              icon="ph:gift-duotone"
              href="/benefits/home"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuBenefits;
