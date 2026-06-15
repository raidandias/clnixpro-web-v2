import React from 'react';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { HEALTH_INSURANCE } from '@/data/constants/icon-sidabar';

const SidebarMenuHealthInsurance = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === HEALTH_INSURANCE && (
        <ul
          id="health-insurance-menu"
          className="animate-[fadeInLeft_.5s] px-4 py-3"
        >
          <MenuContextProvider>
            <MenuItem title="Convênios" icon="ph:shield-duotone">
              <SubMenuItem
                title="Novo Convênios"
                href="/health-insurance/save"
              />
              <SubMenuItem
                title="Gerenciar Convênios"
                href="/health-insurance"
              />
            </MenuItem>
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuHealthInsurance;
