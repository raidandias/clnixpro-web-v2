import React from 'react';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { HEALTH_ITEMS } from '@/data/constants/icon-sidabar';

const SidebarMenuHealthItems = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === HEALTH_ITEMS && (
        <ul
          id="health-items-menu"
          className="animate-[fadeInLeft_.5s] px-4 py-3"
        >
          <MenuContextProvider>
            <MenuItem title="Procedimentos" icon="ph:stethoscope-duotone">
              <SubMenuItem
                title="Novo Procedimento"
                href="/health-items/service/home"
              />
              <SubMenuItem
                title="Gerenciar Procedimento"
                href="/health-items/service/home"
              />
            </MenuItem>
            <MenuItem title="Produtos" icon="ph:syringe-duotone">
              <SubMenuItem
                title="Novo Produto"
                href="/health-items/product/home"
              />
              <SubMenuItem
                title="Gerenciar Produtos"
                href="/health-items/product/home"
              />
            </MenuItem>
            <MenuItem title="Exames" icon="ph:microscope-duotone">
              <SubMenuItem
                title="Novo Exame"
                href="/health-items/exam/home"
              />
              <SubMenuItem
                title="Gerenciar Exames"
                href="/health-items/exam/home"
              />
            </MenuItem>
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuHealthItems;
