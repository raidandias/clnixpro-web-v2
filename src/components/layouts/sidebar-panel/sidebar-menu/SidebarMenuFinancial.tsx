import React from 'react';
import MenuItemSingle from './MenuItemSingle';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { FINANCIAL } from '@/data/constants/icon-sidabar';

const SidebarMenuFinancial = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === FINANCIAL && (
        <ul id="financial-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItemSingle
              title="Financeiro"
              icon="ph:currency-circle-dollar-duotone"
              href="/financial/home"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuFinancial;
