import React from 'react';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { BUSINESS } from '@/data/constants/icon-sidabar';

const SidebarMenu3 = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === BUSINESS && (
        <ul id="business-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItem title="Projects" icon="ph:projector-screen-chart-duotone">
              <SubMenuItem title="Project List" href="/content-project-list" />
              <SubMenuItem title="Project Grid" href="/content-project-grid" />
              <SubMenuItem title="Project Details" href="/content-project" />
              <SubMenuItem title="Task Details" href="/content-project-task" />
            </MenuItem>

            <MenuItem title="CRM" icon="ph:crown-duotone">
              <SubMenuItem title="Segments" href="/content-crm-segments" />
              <SubMenuItem title="Kanban Board" href="/content-crm-board" />
              <SubMenuItem title="Deal" href="/content-crm-deal" />
            </MenuItem>

            <MenuItem title="Contacts" icon="ph:users-four-duotone">
              <SubMenuItem title="Contact List" href="/content-contact-list" />
              <SubMenuItem title="Contact Grid" href="/content-contact-grid" />
              <SubMenuItem title="Contact Info" href="/content-contact" />
              <SubMenuItem
                title="Contact Details"
                href="/content-contact-details"
              />
            </MenuItem>

            <MenuItem title="Filterable Grids" icon="ph:grid-nine-duotone">
              <SubMenuItem title="Real Estate" href="/content-grid-estate" />
              <SubMenuItem title="Courses" href="/content-grid-courses" />
              <SubMenuItem title="Orders" href="/content-grid-orders" />
            </MenuItem>

            <MenuDivider />

            <MenuItemSingle
              title="Profile"
              icon="ph:user-duotone"
              href="/content-profile"
            />

            <MenuItemSingle
              title="Profile Settings"
              icon="ph:gear-six-duotone"
              href="/content-settings"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenu3;
