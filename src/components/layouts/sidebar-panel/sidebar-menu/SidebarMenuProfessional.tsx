import React from 'react';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { PROFESSIONAL } from '@/data/constants/icon-sidabar';

const SidebarMenuProfessional = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === PROFESSIONAL && (
        <ul
          id="health-items-menu"
          className="animate-[fadeInLeft_.5s] px-4 py-3"
        >
          <MenuContextProvider>
            <MenuItem title="Profissionais de Saúde" icon="ph:user-circle-gear-duotone">
              <SubMenuItem
                title="Novo Profissional"
                href="/health-professional/save"
              />
              <SubMenuItem
                title="Gerenciar Profissionais"
                href="/health-professional/home"
              />
            </MenuItem>
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuProfessional;
