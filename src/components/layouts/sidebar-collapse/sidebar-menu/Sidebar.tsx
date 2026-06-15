import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { useDashboardContext } from '@/context/DashboardContext';
import { useMenuContext } from '@/context/MenuContext';

import LogoText from '@/components/vector/LogoText';
import MenuItem from './MenuItem';
import SubMenuItem from './SubMenuItem';
import { sizes } from '@/components/elements/base/avatar/Avatar';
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
    setSidebarOpened(!sidebarOpened);
    setActive('');
  }

  return (
    <div
      className={`fixed start-0 top-0 z-[38] h-full w-[280px] overflow-hidden bg-primary-800 transition-all duration-300 ${
        sidebarOpened ? ' lg:w-[280px]' : 'lg:w-20'
      }  ${
        isSidebarOpenedMobile
          ? 'is-translated-mobile translate-x-0 '
          : ' -translate-x-[101%] lg:translate-x-0 '
      }`}
    >
      <div className="absolute inset-0 z-[1] block overflow-hidden opacity-20">
        <Image
          src="/img/sidebar-bg.webp"
          className="h-full w-full object-cover object-center"
          width={280}
          height={800}
          alt="sidebar background"
        />
      </div>
      <div className="relative z-[2] flex h-full flex-col">
        <div className="flex h-16 min-h-[64px] items-center justify-between border-b border-primary-700 px-6">
          <LogoText
            className={`max-w-[110px] text-white ${
              sidebarOpened ? '' : 'lg:hidden'
            }`}
          />
          <button
            type="button"
            className={`mask mask-blob hidden h-10 w-10 cursor-pointer items-center justify-center transition-all duration-300 hover:bg-primary-700 lg:flex ${
              sidebarOpened ? '' : 'rotate-180'
            } `}
            onClick={collapseSidebarToggle}
          >
            <Icon icon="lucide:arrow-left" className="h-4 w-4 text-muted-100" />
          </button>
          <button
            type="button"
            className="flex h-10 w-10 cursor-pointer items-center justify-center transition-transform duration-300 lg:hidden"
            onClick={() => setIsSidebarOpenedMobile(false)}
          >
            <Icon icon="lucide:arrow-left" className="h-4 w-4 text-muted-100" />
          </button>
        </div>
        <div className="slimscroll flex-grow overflow-y-auto overflow-x-hidden py-3">
          <nav>
            <ul className="m-0 list-none p-0">
              <MenuItem title="Dashboards" icon="ph:gauge-duotone">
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
                <SubMenuItem title="Auth Wizard" href="/auth-wizard" />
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
        <div className="flex h-16 shrink-0 items-center border-t border-primary-700 px-5">
          <Link
            href="/content-profile"
            className="flex items-center gap-2 p-0.5"
          >
            <span className="mask mask-blob h-8 w-8 min-w-[2rem]">
              <Image
                height={sizes['xxs']}
                width={sizes['xxs']}
                src="/img/avatars/3.svg"
                className="block w-full "
                alt=""
              />
            </span>

            <span
              className={`whitespace-nowrap text-sm text-white transition-all duration-300 hover:text-white/70 ${
                sidebarOpened ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Clark Smith
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
