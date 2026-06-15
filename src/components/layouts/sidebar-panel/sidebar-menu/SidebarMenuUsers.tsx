import React from 'react';
import MenuItemSingle from './MenuItemSingle';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { USERS } from '@/data/constants/icon-sidabar';

const SidebarMenuUsers = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === USERS && (
        <ul id="users-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItemSingle
              title="Usuários"
              icon="ph:users-duotone"
              href="/users/home"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuUsers;
