import React from 'react';
import { useDashboardContext } from '@/context/DashboardContext';
import { MenuContextProvider } from '@/context/MenuContext';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { ACCOUNTING } from '@/data/constants/icon-sidabar';

const SidebarMenu2 = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === ACCOUNTING && (
        <ul id="documents-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItem title="Social" icon="ph:confetti-duotone">
              <SubMenuItem title="Social Feed" href="/content-feed" />
              <SubMenuItem title="Posts Feed" href="/content-posts" />
              <SubMenuItem title="Stories Feed" href="/content-stories" />
              <SubMenuItem title="Event Board" href="/content-events" />
            </MenuItem>

            <MenuItem title="Support" icon="ph:lifebuoy-duotone">
              <SubMenuItem
                title="Ticket List"
                href="/content-support-tickets"
              />
              <SubMenuItem
                title="Ticket Details"
                href="/content-support-ticket"
              />
              <SubMenuItem title="Help Center" href="/content-support-center" />
              <SubMenuItem
                title="Pricing Plans"
                href="/content-support-pricing"
              />
              <SubMenuItem
                title="Billing Details"
                href="/content-support-billing"
              />
            </MenuItem>

            <MenuItem title="Accounting" icon="ph:calculator-duotone">
              <SubMenuItem title="Bills List" href="/content-bills-list" />
              <SubMenuItem title="Bill Grid" href="/content-bills-grid" />
              <SubMenuItem
                title="Invoices List"
                href="/content-invoices-list"
              />
              <SubMenuItem
                title="Invoices Grid"
                href="/content-invoices-grid"
              />
              <SubMenuItem title="Invoice" href="/content-invoice" />
              <SubMenuItem title="Receipt" href="/content-receipt" />
            </MenuItem>

            <MenuItem title="Forum" icon="ph:chat-circle-text-duotone">
              <SubMenuItem title="Forum Home" href="/content-forum-index" />
              <SubMenuItem
                title="Forum Channel"
                href="/content-forum-channel"
              />
              <SubMenuItem title="Forum Topic" href="/content-forum-topic" />
            </MenuItem>

            <MenuDivider />

            <MenuItemSingle
              title="Audio Library"
              icon="ph:cassette-tape-duotone"
              href="/content-audio-library"
            />
            <MenuItemSingle
              title="E-Learning Class"
              icon="ph:monitor-duotone"
              href="/content-course-details"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenu2;
