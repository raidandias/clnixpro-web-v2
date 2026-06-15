import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useDashboardContext } from '@/context/DashboardContext';
import { useMenuContext } from '@/context/MenuContext';
import { Icon } from '@iconify/react';
import { sizes } from '@/components/elements/base/avatar/Avatar';

import LogoText from '@/components/vector/LogoText';
import MenuItem from './MenuItem';
import MenuItemSingle from './MenuItemSingle';
import SubMenuItem from './SubMenuItem';
import MenuDivider from './MenuDivider';
import { base, form, addon } from '@/data/documentation';

const Sidebar = () => {
  const {
    sidebarOpened,
    isSidebarOpenedMobile,
    setSidebarOpened,
    setIsSidebarOpenedMobile,
  } = useDashboardContext();

  const { setActive } = useMenuContext();

  function collapseSidebarToggle() {
    setSidebarOpened(false);
    setIsSidebarOpenedMobile(false);
    setActive('');
  }

  return (
    <div
      className={`fixed start-0 top-0 z-[38] h-full w-[calc(100%-80px)] overflow-hidden border-r border-muted-200 bg-white text-muted-500 transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 md:w-[250px] lg:w-[280px] ${
        isSidebarOpenedMobile ? '' : '-translate-x-[101%]'
      }`}
    >
      <div className="relative z-[2] flex h-full flex-col">
        <div className="flex h-16 min-h-[64px] items-center justify-between border-b border-muted-200 px-6 dark:border-muted-800">
          <LogoText
            className={`max-w-[110px] text-muted-900 dark:text-white ${
              sidebarOpened ? '' : 'lg:hidden'
            }`}
          />
          <button
            type="button"
            className={`mask mask-blob hidden h-10 w-10 items-center justify-center text-muted-400 transition-all duration-300 hover:bg-muted-100 dark:text-muted-100 dark:hover:bg-muted-800 lg:flex ${
              sidebarOpened ? '' : 'rotate-180'
            } `}
            onClick={collapseSidebarToggle}
          >
            <Icon icon="lucide:arrow-left" className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center transition-colors duration-300 lg:hidden"
            onClick={() => setIsSidebarOpenedMobile(false)}
          >
            <Icon icon="lucide:arrow-left" className="h-5 w-5 text-muted-400" />
          </button>
        </div>
        <div className="mb-2 flex items-center">
          <Link
            href="/content-profile"
            className="flex h-[85px] items-center gap-2 px-6"
          >
            <span className="mask mask-blob h-12 w-12 shrink-0">
              <Image
                height={sizes['xs']}
                width={sizes['xs']}
                src="/img/avatars/3.svg"
                className="block w-full "
                alt=""
              />
            </span>

            <div>
              <span className="block font-sans text-xs uppercase leading-tight text-muted-400">
                Welcome,
              </span>
              <span className="block font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                Clark C.
              </span>
            </div>
          </Link>
        </div>
        <div className="slimscroll flex-grow overflow-y-auto overflow-x-hidden">
          <nav>
            <ul className="m-0 list-none pb-3 pe-5  ps-7">
              <MenuItem title="Dashboards" icon="ph:layout-duotone">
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
                <SubMenuItem
                  title="Datatable Media"
                  href="/content-datatable"
                />
                <SubMenuItem
                  title="Datatable Advanced"
                  href="/content-datatable-advanced"
                />
              </MenuItem>

              <MenuItem title="Widgets" icon="ph:circles-four-duotone">
                <SubMenuItem title="UI Widgets" href="/content-widgets-ui" />
                <SubMenuItem
                  title="Data Widgets"
                  href="/content-widgets-data"
                />
              </MenuItem>

              <MenuItem title="Charts" icon="ph:chart-pie-slice">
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
                <SubMenuItem title="Auth Wizard" href="/auth-wizard" />
              </MenuItem>

              <MenuDivider />

              <MenuItemSingle
                href="/auth-wizard"
                title="Auth Wizard"
                icon="ph:mouse-duotone"
              />

              <MenuDivider />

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

              <MenuItem title="Social" icon="ph:confetti-duotone">
                <SubMenuItem title="Social Feed" href="/content-feed" />
                <SubMenuItem title="Posts Feed" href="/content-posts" />
                <SubMenuItem title="Stories Feed" href="/content-stories" />
                <SubMenuItem title="Event Board" href="/content-events" />
                <SubMenuItem title="Profile" href="/content-profile" />
                <SubMenuItem
                  title="Profile Settings"
                  href="/content-settings"
                />
              </MenuItem>

              <MenuItem title="Forum" icon="ph:chat-circle-text-duotone">
                <SubMenuItem title="Forum Home" href="/content-forum-index" />
                <SubMenuItem
                  title="Forum Channel"
                  href="/content-forum-channel"
                />
                <SubMenuItem title="Forum Topic" href="/content-forum-topic" />
              </MenuItem>

              <MenuItem title="Support" icon="ph:lifebuoy-duotone">
                <SubMenuItem
                  title="Ticket Details"
                  href="/content-support-ticket"
                />
                <SubMenuItem
                  title="Help Center"
                  href="/content-support-center"
                />
                <SubMenuItem
                  title="Pricing Plans"
                  href="/content-support-pricing"
                />
                <SubMenuItem
                  title="Billing Details"
                  href="/content-support-billing"
                />
              </MenuItem>

              <MenuItem
                title="Projects"
                icon="ph:projector-screen-chart-duotone"
              >
                <SubMenuItem
                  title="Project List"
                  href="/content-project-list"
                />
                <SubMenuItem
                  title="Project Grid"
                  href="/content-project-grid"
                />
                <SubMenuItem title="Project Details" href="/content-project" />
              </MenuItem>

              <MenuItem title="CRM" icon="ph:crown-duotone">
                <SubMenuItem title="Segments" href="/content-crm-segments" />
                <SubMenuItem title="Kanban Board" href="/content-crm-board" />
                <SubMenuItem title="Deal" href="/content-crm-deal" />
              </MenuItem>

              <MenuItem title="Contacts" icon="ph:users-four-duotone">
                <SubMenuItem
                  title="Contact List"
                  href="/content-contact-list"
                />
                <SubMenuItem
                  title="Contact Grid"
                  href="/content-contact-grid"
                />
                <SubMenuItem title="Contact Info" href="/content-contact" />
                <SubMenuItem
                  title="Contact Details"
                  href="/content-contact-details"
                />
              </MenuItem>
              <MenuItem title="Messages" icon="ph:envelope-duotone">
                <SubMenuItem title="Chat Messaging" href="/content-messaging" />
                <SubMenuItem title="Message Inbox" href="/content-inbox" />
              </MenuItem>

              <MenuItem title="Forms" icon="ph:keyboard-duotone">
                <SubMenuItem title="Horizontal Form" href="/content-form-1" />
                <SubMenuItem title="Vertical Form" href="/content-form-2" />
                <SubMenuItem
                  title="Feedback Form"
                  href="/content-form-feedback"
                />
              </MenuItem>

              <MenuItem title="Empty States" icon="ph:selection-duotone">
                <SubMenuItem title="Placeholder" href="/content-placeholder" />
                <SubMenuItem title="Error 404" href="/404" />
              </MenuItem>

              <MenuItem title="Documentation" icon="ph:sticker-duotone">
                <SubMenuItem title="Documentation Hub" href="/documentation" />
                <SubMenuItem
                  title="Quick start guide"
                  href="/documentation/quick-start"
                />
                <SubMenuItem
                  title="Color system"
                  href="/documentation/color-system"
                />
                <SubMenuItem
                  title="Master layouts"
                  href="/documentation/master-layouts"
                />
              </MenuItem>

              <MenuItem title="Base components" icon="ph:circles-three-duotone">
                {base?.map((item, index) => (
                  <SubMenuItem
                    key={index}
                    title={item.title}
                    href={item.href}
                  />
                ))}
              </MenuItem>

              <MenuItem title="Form components" icon="ph:notification-duotone">
                {form?.map((item, index) => (
                  <SubMenuItem
                    key={index}
                    title={item.title}
                    href={item.href}
                  />
                ))}
              </MenuItem>

              <MenuItem title="Addons & Plugins" icon="ph:plug-duotone">
                {addon?.map((item, index) => (
                  <SubMenuItem
                    key={index}
                    title={item.title}
                    href={item.href}
                  />
                ))}
              </MenuItem>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
