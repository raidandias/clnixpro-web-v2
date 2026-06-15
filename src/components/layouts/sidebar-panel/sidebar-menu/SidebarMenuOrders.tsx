import React from 'react';
import MenuItemSingle from './MenuItemSingle';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import { ORDERS } from '@/data/constants/icon-sidabar';

const SidebarMenuOrders = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === ORDERS && (
        <ul id="orders-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItemSingle
              title="Pedidos"
              icon="ph:shopping-cart-duotone"
              href="/orders/home"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenuOrders;
