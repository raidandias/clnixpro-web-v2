import React from 'react';
import { MenuContextProvider } from '@/context/MenuContext';
import { useDashboardContext } from '@/context/DashboardContext';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { MISC } from '@/data/constants/icon-sidabar';

const SidebarMenu4 = () => {
  const { activeSidebar } = useDashboardContext();

  return (
    <>
      {activeSidebar === MISC && (
        <ul id="misc-menu" className="animate-[fadeInLeft_.5s] px-4 py-3">
          <MenuContextProvider>
            <MenuItem title="Messages" icon="ph:envelope-duotone">
              <SubMenuItem title="Chat Messaging" href="/content-messaging" />
              <SubMenuItem title="Message Inbox" href="/content-inbox" />
            </MenuItem>

            <MenuItem title="Forms" icon="ph:keyboard-duotone">
              <SubMenuItem title="Horizontal Form" href="/content-form-1" />
              <SubMenuItem title="Vertical Form" href="/content-form-2" />
              <SubMenuItem title="Query Form" href="/content-form-query" />
              <SubMenuItem title="Channel Form" href="/content-form-channel" />
              <SubMenuItem
                title="Automate Form"
                href="/content-form-automate"
              />
              <SubMenuItem title="Tracker Form" href="/content-form-tracker" />

              <SubMenuItem title="Radio Form" href="/content-form-radio" />
              <SubMenuItem
                title="Shipping Form"
                href="/content-form-shipping"
              />
              <SubMenuItem
                title="Feedback Form"
                href="/content-form-feedback"
              />
            </MenuItem>

            <MenuItem title="Empty States" icon="ph:selection-duotone">
              <SubMenuItem title="Placeholder" href="/content-placeholder" />
              <SubMenuItem title="Error 404" href="/404" />
            </MenuItem>

            <MenuDivider />

            <MenuItemSingle
              title="OTP Form"
              icon="ph:lock-duotone"
              href="/content-form-otp"
            />
          </MenuContextProvider>
        </ul>
      )}
    </>
  );
};

export default SidebarMenu4;
