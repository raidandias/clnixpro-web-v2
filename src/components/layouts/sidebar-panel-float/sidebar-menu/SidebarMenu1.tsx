import React from 'react';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { DASHBOARD } from '@/data/constants/icon-sidabar';

const SidebarMenu1 = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === DASHBOARD && (
        <ul id="dashboard-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItem title="Dashboards" icon="ph:sidebar-duotone">
              <SubMenuItem title="Finance" href="/dashboard-finance" />
              <SubMenuItem title="Projects" href="/dashboard-projects" />
              <SubMenuItem title="Sales" href="/dashboard-sales" />
              <SubMenuItem title="Accounting" href="/dashboard-accounting" />
              <SubMenuItem title="Cryptocurrency" href="/dashboard-crypto" />
              <SubMenuItem title="Support" href="/dashboard-support" />
              <SubMenuItem title="Hosting" href="/dashboard-hosting" />
              <SubMenuItem title="Ecommerce" href="/dashboard-ecommerce" />
              <SubMenuItem title="E-Learning" href="/dashboard-elearning" />
              <SubMenuItem title="Domotic" href="/dashboard-domotic" />
            </MenuItem>

            <MenuItem title="Datatables" icon="ph:table-duotone">
              <SubMenuItem
                title="Datatable Basic"
                href="/content-datatable-basic"
              />
              <SubMenuItem title="Datatable Media" href="/content-datatable" />
              <SubMenuItem
                title="Datatable Advanced"
                href="/content-datatable-advanced"
              />
            </MenuItem>

            <MenuItem title="Widgets" icon="ph:circles-four-duotone">
              <SubMenuItem title="UI Widgets" href="/content-widgets-ui" />
              <SubMenuItem title="Data Widgets" href="/content-widgets-data" />
            </MenuItem>

            <MenuItem title="Charts" icon="ph:chart-pie-slice-duotone">
              <SubMenuItem title="Apex Charts" href="/charts-apex" />
            </MenuItem>

            <MenuItem title="Authentication" icon="ph:lock-duotone">
              <SubMenuItem title="Signup" href="/auth-signup" />
              <SubMenuItem title="Signup v2" href="/auth-signup-v2" />
              <SubMenuItem title="Signup v3" href="/auth-signup-v3" />
              <SubMenuItem title="Sign In" href="/auth-login" />
              <SubMenuItem title="Sign In v2" href="/auth-login-v2" />
              <SubMenuItem title="Sign In v3" href="/auth-login-v3" />
              <SubMenuItem title="Forgot Password" href="/auth-forgot" />
            </MenuItem>

            <MenuDivider />

            <MenuItemSingle
              title="Signup Wizard"
              icon="ph:mouse-duotone"
              href="/auth-wizard"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenu1;
