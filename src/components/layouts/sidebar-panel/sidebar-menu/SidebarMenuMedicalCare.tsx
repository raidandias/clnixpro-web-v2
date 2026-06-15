import React from 'react';
import MenuItemSingle from './MenuItemSingle';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { MEDICAL_CARE } from '@/data/constants/icon-sidabar';

const SidebarMenuMedicalCare = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === MEDICAL_CARE && (
        <ul
          id="medical-care-menu"
          className="animate-[fadeInLeft_.5s] px-4 py-3"
        >
          <MenuContextProvider>
            <MenuItemSingle
              title="Atendimentos"
              icon="ph:first-aid-kit-duotone"
              href="/medical-care/home"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuMedicalCare;
