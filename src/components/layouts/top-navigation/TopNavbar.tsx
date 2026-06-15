import React from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { useRouter } from 'next/router';
import { useDashboardContext } from '@/context/DashboardContext';

import NavDropdown from './navbar/NavDropdown';
import NavbarItem, { navItemBaseStyles } from './navbar/NavbarItem';
import Divider from './navbar/Divider';
import LogoText from '@/components/vector/LogoText';

const TopNavbar = () => {
  const { isSidebarOpenedMobile, setIsSidebarOpenedMobile } =
    useDashboardContext();

  const router = useRouter();
  return (
    <nav
      className="relative z-[11] border-b border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950"
      role="navigation"
      aria-label="main navigation"
    >
      <div className="flex min-h-[3.25rem] items-stretch lg:hidden">
        <Link
          className="relative flex flex-shrink-0 flex-grow-0 items-center rounded-[.65rem] px-3 py-2 no-underline transition-all duration-300"
          href="/"
        >
          <LogoText
            className={`max-w-[100px] text-muted-900 dark:text-white`}
          />
        </Link>
        <button
          type="button"
          className="relative ms-auto block h-[3.25rem] w-[3.25rem] cursor-pointer appearance-none border-none bg-none text-muted-400 "
          aria-label="menu"
          aria-expanded="false"
          onClick={() => setIsSidebarOpenedMobile(!isSidebarOpenedMobile)}
        >
          <span
            aria-hidden="true"
            className={`absolute start-[calc(50%-8px)] top-[calc(50%-6px)] block h-px w-4 origin-center bg-current transition-all duration-[86ms] ease-out ${
              isSidebarOpenedMobile
                ? 'translate-y-[5px] rotate-45'
                : 'scale-[1.1] '
            }`}
          ></span>
          <span
            aria-hidden="true"
            className={`absolute start-[calc(50%-8px)] top-[calc(50%-1px)] block h-px w-4 origin-center scale-[1.1] bg-current transition-all duration-[86ms] ease-out ${
              isSidebarOpenedMobile ? 'opacity-0' : ''
            }`}
          ></span>
          <span
            aria-hidden="true"
            className={`absolute start-[calc(50%-8px)] top-[calc(50%+4px)] block h-px w-4 origin-center scale-[1.1] bg-current transition-all duration-[86ms] ease-out  ${
              isSidebarOpenedMobile
                ? '-translate-y-[5px] -rotate-45'
                : 'scale-[1.1] '
            }`}
          ></span>
        </button>
      </div>
      <div
        className={`block flex-grow flex-wrap items-stretch overflow-y-auto dark:bg-muted-950 lg:flex lg:overflow-visible lg:bg-transparent dark:lg:bg-transparent ${
          isSidebarOpenedMobile ? ' max-h-[80vh]' : ''
        }`}
      >
        <div className="me-auto hidden flex-1 items-stretch lg:flex">
          <a className="relative mb-2 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full px-3 py-2 leading-none text-muted-500 no-underline transition-colors duration-300 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-100">
            <Icon icon="lucide:archive" className="h-4 w-4" />
          </a>
          <a className="relative mb-2 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full px-3 py-2 leading-none text-muted-500 no-underline transition-colors duration-300 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-100">
            <Icon icon="lucide:calendar" className="h-4 w-4" />
          </a>
          <a className="relative mb-2 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full px-3 py-2 leading-none text-muted-500 no-underline transition-colors duration-300 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-100">
            <Icon icon="lucide:columns" className="h-4 w-4" />
          </a>
        </div>
        <div className="hidden min-h-[3.25rem] flex-shrink-0 items-stretch lg:flex">
          <Link
            className="mb-2 flex flex-shrink-0 flex-grow-0 cursor-pointer items-center rounded-lg px-3 py-2 leading-none transition-colors duration-300"
            href="/"
          >
            <LogoText
              className={`max-w-[110px] text-muted-900 dark:text-white`}
            />
          </Link>
          <a role="button" aria-label="menu" aria-expanded="false">
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </a>
        </div>
        <div className="ms-auto hidden flex-1 items-stretch justify-end lg:flex">
          <a className="relative mb-2 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full px-3 py-2 leading-none text-muted-500 no-underline transition-colors duration-300 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-100">
            <Icon icon="lucide:file" className="h-4 w-4" />
          </a>
          <a className="relative mb-2 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full px-3 py-2 leading-none text-muted-500 no-underline transition-colors duration-300 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-100">
            <Icon icon="lucide:folder" className="h-4 w-4" />
          </a>
          <a className="relative mb-2 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full px-3 py-2 leading-none text-muted-500 no-underline transition-colors duration-300 hover:text-muted-700 dark:text-muted-400 dark:hover:text-muted-100">
            <Icon icon="lucide:mail" className="h-4 w-4" />
          </a>
        </div>
        <div
          className={`lg:!flex lg:flex-1 lg:basis-full lg:items-stretch lg:justify-center ${
            isSidebarOpenedMobile ? 'block' : 'hidden'
          }`}
        >
          <Link className={`mb-2 ${navItemBaseStyles}`} href="/">
            <Icon icon="ph:house-duotone" className="h-5 w-5 " />
            <span className="text-sm">Home</span>
          </Link>

          <NavDropdown
            title="Dashboards"
            icon="ph:layout-duotone"
            isActive={router.pathname.startsWith('/dashboard')}
          >
            <NavbarItem
              icon="ph:bank-duotone"
              title="Finance"
              href="/dashboard-finance"
            />
            <NavbarItem
              icon="ph:suitcase-duotone"
              title="Projects"
              href="/dashboard-projects"
            />
            <NavbarItem
              icon="ph:storefront-duotone"
              title="Sales"
              href="/dashboard-sales"
            />
            <NavbarItem
              icon="ph:currency-btc-duotone"
              title="Cryptocurrency"
              href="/dashboard-crypto"
            />
            <NavbarItem
              icon="ph:house-duotone"
              title="Domotic"
              href="/dashboard-domotic"
            />
            <NavbarItem
              icon="ph:shopping-cart-duotone"
              title="Ecommerce"
              href="/dashboard-ecommerce"
            />
            <NavbarItem
              icon="ph:lifebuoy-duotone"
              title="Support"
              href="/dashboard-support"
            />
            <NavbarItem
              icon="ph:hard-drives-duotone"
              title="Hosting"
              href="/dashboard-hosting"
            />
            <NavbarItem
              icon="ph:leaf-duotone"
              title="E-Learning"
              href="/dashboard-elearning"
            />
            <NavbarItem
              icon="ph:calculator-duotone"
              title="Accounting"
              href="/dashboard-accounting"
            />
            <Divider />
            <NavbarItem
              icon="ph:subtract-duotone"
              title="UI Widgets"
              href="/content-widgets-ui"
            />
            <NavbarItem
              icon="ph:subtract-square-duotone"
              title="Data Widgets"
              href="/content-widgets-data"
            />
          </NavDropdown>
          <NavDropdown
            title="Business"
            icon="ph:crown-duotone"
            isActive={router.pathname.startsWith('/content')}
          >
            <NavbarItem
              icon="ph:dots-nine-duotone"
              title="Project List"
              href="/content-project-list"
            />
            <NavbarItem
              icon="ph:grid-four-duotone"
              title="Project Grid"
              href="/content-project-grid"
            />
            <NavbarItem
              icon="ph:rocket-duotone"
              title="Project Details"
              href="/content-project"
            />
            <Divider />
            <NavbarItem
              icon="ph:megaphone-duotone"
              title="Segments"
              href="/content-crm-segments"
            />
            <NavbarItem
              icon="ph:selection-duotone"
              title="Kanban Board"
              href="/content-crm-board"
            />
            <NavbarItem
              icon="ph:handshake-duotone"
              title="Deal Details"
              href="/content-crm-deal"
            />
            <Divider />
            <NavbarItem
              icon="ph:ticket-duotone"
              title="Ticket Details"
              href="/content-support-ticket"
            />
            <NavbarItem
              icon="ph:lifebuoy-duotone"
              title="Help Center"
              href="/content-support-center"
            />
            <NavbarItem
              icon="ph:money-duotone"
              title="Pricing Plans"
              href="/content-support-pricing"
            />
            <NavbarItem
              icon="ph:credit-card-duotone"
              title="Billing Details"
              href="/content-support-billing"
            />
            <Divider />
            <NavbarItem
              icon="ph:user-list-duotone"
              title="Contact List"
              href="/content-contact-list"
            />
            <NavbarItem
              icon="ph:users-four-duotone"
              title="Contact Grid"
              href="/content-contact-grid"
            />
            <NavbarItem
              icon="ph:user-duotone"
              title="Contact info"
              href="/content-contact"
            />
            <NavbarItem
              icon="ph:user-duotone"
              title="Contact details"
              href="/content-contact-details"
            />
          </NavDropdown>

          <NavDropdown title="Accounting" icon="ph:calculator-duotone">
            <NavbarItem
              icon="ph:stack-duotone"
              title="Bills List"
              href="/content-bills-list"
            />
            <NavbarItem
              icon="ph:note-blank-duotone"
              title="Bills Grid"
              href="/content-bills-grid"
            />
            <Divider />
            <NavbarItem
              icon="ph:stack-simple-duotone"
              title="Invoices List"
              href="/content-invoices-list"
            />
            <NavbarItem
              icon="ph:note-duotone"
              title="Invoices Grid"
              href="/content-invoices-grid"
            />
            <NavbarItem
              icon="ph:notebook-duotone"
              title="Invoices Grid"
              href="/content-invoices-grid"
            />
            <Divider />
            <NavbarItem
              icon="ph:note-duotone"
              title="Invoice Details"
              href="/content-invoice"
            />
            <NavbarItem
              icon="ph:receipt-duotone"
              title="Receipt"
              href="/content-receipt"
            />
          </NavDropdown>

          <NavDropdown title="Social" icon="ph:google-photos-logo-duotone">
            <NavbarItem
              icon="ph:users-three-duotone"
              title="Social Feed"
              href="/content-feed"
            />
            <NavbarItem
              icon="ph:sparkle-duotone"
              title="Stories Feed"
              href="/content-stories"
            />
            <NavbarItem
              icon="ph:megaphone-simple-duotone"
              title="Posts Feed"
              href="/content-posts"
            />
            <NavbarItem
              icon="ph:calendar-duotone"
              title="Events"
              href="/content-feed"
            />
            <NavbarItem
              icon="ph:user-duotone"
              title="Profile"
              href="/content-profile"
            />
            <Divider />
            <NavbarItem
              icon="ph:circles-three-duotone"
              title="Forum Home"
              href="/content-forum-index"
            />
            <NavbarItem
              icon="ph:microphone-duotone"
              title="Forum Channel"
              href="/content-forum-channel"
            />
            <NavbarItem
              icon="ph:sticker-duotone"
              title="Forum Topic"
              href="/content-forum-topic"
            />
            <Divider />

            <NavbarItem
              icon="ph:chats-circle-duotone"
              title="Chat messaging"
              href="/content-messaging"
            />
            <NavbarItem
              icon="ph:envelope-duotone"
              title="Messages Inbox"
              href="/content-inbox"
            />
          </NavDropdown>

          <NavDropdown
            className="!end-0 !start-[auto]"
            title=""
            icon="ph:dots-three"
          >
            <NavbarItem
              icon="ph:lock-duotone"
              title="Signup"
              href="/auth-signup"
            />
            <NavbarItem
              icon="ph:key-duotone"
              title="Sign In"
              href="/auth-login"
            />
            <NavbarItem
              icon="ph:lock-open-duotone"
              title="Forgot Password"
              href="/auth-forgot"
            />

            <Divider />
            <NavbarItem
              icon="ph:envelope-duotone"
              title="Message Inbox"
              href="/content-inbox"
            />
            <NavbarItem
              icon="ph:table-duotone"
              title="Datatable"
              href="/content-datatable"
            />
            <Divider />
            <NavbarItem
              icon="ph:selection-plus-duotone"
              title="Placeholder"
              href="/content-placeholder"
            />
            <NavbarItem icon="ph:plugs-duotone" title="Error 404" href="/404" />
            <NavbarItem
              icon="ph:chart-pie-slice-duotone"
              title="Apex Charts"
              href="/charts-apex"
            />
            <Divider />

            <NavbarItem
              icon="ph:keyboard-duotone"
              title="Horizontal Form"
              href="/content-form-1"
            />

            <NavbarItem
              icon="ph:keyboard-duotone"
              title="Vertical Form"
              href="/content-form-2"
            />
            <Divider />

            <NavbarItem
              icon="ph:sticker-duotone"
              title="Documentation"
              href="/documentation"
            />
          </NavDropdown>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
