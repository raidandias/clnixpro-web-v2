import React from 'react';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { SCHEDULE } from '@/data/constants/icon-sidabar';

const SidebarMenuSchedule = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === SCHEDULE && (
        <ul
          id="health-items-menu"
          className="animate-[fadeInLeft_.5s] px-4 py-3"
        >
          <MenuContextProvider>
            <MenuItem title="Agendamentos" icon="ph:calendar-duotone">
              <SubMenuItem
                title="Novo Agendamento"
                href="/health-schedule/save"
              />
              <SubMenuItem
                title="Gerenciar Agendamentos"
                href="/health-schedule/home"
              />
            </MenuItem>
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuSchedule;
