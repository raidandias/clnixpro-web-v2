import React from 'react';
import MenuItem from './MenuItem';
import SubMenuItem from './SubMenuItem';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { PATIENT } from '@/data/constants/icon-sidabar';

const SidebarMenuPatient = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === PATIENT && (
        <ul id="health-patient-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItem title="Pacientes" icon="ph:user-list-duotone">
              <SubMenuItem title="Novo Paciente" href="/health-patient/home" />
              <SubMenuItem
                title="Gerenciar Pacientes"
                href="/health-patient/home"
              />
            </MenuItem>
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuPatient;
