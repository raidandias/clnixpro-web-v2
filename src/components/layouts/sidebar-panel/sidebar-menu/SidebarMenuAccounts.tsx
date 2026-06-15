import React from 'react';
import MenuItemSingle from './MenuItemSingle';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { ACCOUNTS } from '@/data/constants/icon-sidabar';

const SidebarMenuAccounts = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === ACCOUNTS && (
        <ul id="accounts-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItemSingle
              title="Contas"
              icon="ph:buildings-duotone"
              href="/accounts/home"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuAccounts;
