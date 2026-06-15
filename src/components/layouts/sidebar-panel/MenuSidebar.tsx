import { useDashboardContext } from '@/context/DashboardContext';
import React from 'react';
import SidebarMenuHealthInsurance from './sidebar-menu/SidebarMenuHealthInsurance';
import SidebarMenuHealthItems from './sidebar-menu/SidebarMenuHealthItems';
import SidebarMenuProfessional from './sidebar-menu/SidebarMenuProfessional';
import SidebarMenuPatient from './sidebar-menu/SidebarMenuPatient';
import SidebarMenuSchedule from './sidebar-menu/SidebarMenuSchedule';
import SidebarMenuUsers from './sidebar-menu/SidebarMenuUsers';
import SidebarMenuAccounts from './sidebar-menu/SidebarMenuAccounts';
import SidebarMenuMedicalCare from './sidebar-menu/SidebarMenuMedicalCare';
import SidebarMenuBenefits from './sidebar-menu/SidebarMenuBenefits';
import SidebarMenuOrders from './sidebar-menu/SidebarMenuOrders';
import SidebarMenuFinancial from './sidebar-menu/SidebarMenuFinancial';

const MenuSidebar = () => {
  const {
    sidebarOpened,
    isSidebarOpenedMobile,
    setIsSidebarOpenedMobile,
    setSidebarOpened,
  } = useDashboardContext();

  return (
    <nav
      className={`fixed start-0 top-0 z-[38] h-full w-[calc(100%-80px)] overflow-hidden border-r border-muted-200 bg-white transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 md:w-[250px] lg:start-20 ${sidebarOpened ? 'translate-x-0' : '-translate-x-[101%]'
        } ${isSidebarOpenedMobile ? 'start-20 translate-x-0' : '-translate-x-[101%]'
        }`}
    >
      <div className="h-full">
        <ul>
          <li className="flex min-h-[65px] items-center justify-end border-b border-muted-200 px-4 dark:border-muted-800">
            <h2 className="me-auto font-sans text-base font-light uppercase leading-normal tracking-widest text-muted-800 dark:text-muted-100">
              Clinixpro
            </h2>
            <a
              className="opacity-1 relative flex h-10 w-10 cursor-pointer items-center justify-center p-0 text-center text-xl leading-tight text-muted-400 transition-opacity duration-300"
              onClick={() => {
                setIsSidebarOpenedMobile(false);
                setSidebarOpened(false);
              }}
            >
              <span
                className={`relative block h-[22px] w-[30px] ${sidebarOpened || isSidebarOpenedMobile ? 'active' : ''
                  }`}
              >
                <span className="rotate block h-[22px] w-[30px]">
                  <i
                    className={`absolute block h-0.5 w-5 bg-muted-400 transition-all duration-200 ease-in-out ${sidebarOpened || isSidebarOpenedMobile
                      ? 'start-1/2 top-3 -ms-2.5 -mt-0.5 rotate-45'
                      : 'top=[7px] ms-2.5'
                      } `}
                  ></i>
                  <i
                    className={`absolute top-[11px] -ms-2.5 -mt-px block bg-muted-400 transition-all duration-200 ease-in-out ${sidebarOpened || isSidebarOpenedMobile
                      ? 'invisible start-[70%] h-[3px] w-px'
                      : 'start-1/2 h-px w-5'
                      } `}
                  ></i>
                  <i
                    className={`absolute start-1/2 block h-0.5 w-5 bg-muted-400 transition-all duration-200 ease-in-out ${sidebarOpened || isSidebarOpenedMobile
                      ? 'top-3 -ms-2.5 -mt-0.5 rotate-[135deg]'
                      : 'top-3.5 ms-2.5 mt-0.5 '
                      }`}
                  ></i>
                </span>
              </span>
            </a>
          </li>
        </ul>

        <SidebarMenuHealthInsurance />
        <SidebarMenuHealthItems />
        <SidebarMenuProfessional />
        <SidebarMenuPatient />
        <SidebarMenuSchedule />
        <SidebarMenuUsers />
        <SidebarMenuAccounts />
        <SidebarMenuMedicalCare />
        <SidebarMenuBenefits />
        <SidebarMenuOrders />
        <SidebarMenuFinancial />
      </div>
    </nav>
  );
};

export default MenuSidebar;
