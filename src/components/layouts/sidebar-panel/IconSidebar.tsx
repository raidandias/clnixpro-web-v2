import React from 'react';
import { useDashboardContext } from '@/context/DashboardContext';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '@/components/vector/Logo';
import SidebarIcon from '@/components/layouts/SidebarIcon';
import {
  HEALTH_INSURANCE,
  HEALTH_ITEMS,
  PROFESSIONAL,
  PATIENT,
  SCHEDULE,
  USERS,
  ACCOUNTS,
  MEDICAL_CARE,
  BENEFITS,
  ORDERS,
  FINANCIAL,
} from '@/data/constants/icon-sidabar';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';

const IconSidebar = () => {
  const { isSidebarOpenedMobile, isProfileOpen } = useDashboardContext();

  return (
    <nav
      className={`fixed start-0 top-0 z-[39] h-full w-20 overflow-visible border border-muted-200 bg-white transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 lg:translate-x-0 ${isSidebarOpenedMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
    >
      <div className="relative h-full">
        <ul>
          <li className="relative mb-2 flex h-[65px] w-full items-center justify-center">
            <Link
              href="/health-schedule/home"
              className="relative flex h-8 w-8 items-center justify-center text-sm no-underline transition-all duration-100 ease-linear"
            >
              <Logo className="-mt-[5px] h-7 w-7 text-primary-500 transition-opacity duration-300 hover:opacity-80" />
            </Link>
          </li>

          <ToolTip content="Procedimentos, exames e produtos" position="end">
            <SidebarIcon icon="ph:stethoscope-duotone" name={HEALTH_ITEMS} />
          </ToolTip>

          <ToolTip content="Profissional de Saúde" position="end">
            <SidebarIcon icon="ph:user-circle-duotone" name={PROFESSIONAL} />
          </ToolTip>

          <ToolTip content="Pacientes" position="end">
            <SidebarIcon icon="ph:user-list-duotone" name={PATIENT} />
          </ToolTip>

          <ToolTip content="Agendamentos" position="end">
            <SidebarIcon icon="ph:calendar-dots-duotone" name={SCHEDULE} />
          </ToolTip>

          <ToolTip content="Convênios" position="end">
            <SidebarIcon icon="ph:shield-duotone" name={HEALTH_INSURANCE} />
          </ToolTip>

          <ToolTip content="Usuários" position="end">
            <SidebarIcon icon="ph:users-duotone" name={USERS} />
          </ToolTip>

          <ToolTip content="Contas" position="end">
            <SidebarIcon icon="ph:buildings-duotone" name={ACCOUNTS} />
          </ToolTip>

          <ToolTip content="Atendimentos" position="end">
            <SidebarIcon icon="ph:first-aid-kit-duotone" name={MEDICAL_CARE} />
          </ToolTip>

          <ToolTip content="Benefícios" position="end">
            <SidebarIcon icon="ph:gift-duotone" name={BENEFITS} />
          </ToolTip>

          <ToolTip content="Pedidos" position="end">
            <SidebarIcon icon="ph:shopping-cart-duotone" name={ORDERS} />
          </ToolTip>

          <ToolTip content="Financeiro" position="end">
            <SidebarIcon
              icon="ph:currency-circle-dollar-duotone"
              name={FINANCIAL}
            />
          </ToolTip>
        </ul>

        <ul className="absolute bottom-0 start-0 w-full">
          <li className="relative flex h-[65px] w-full items-center justify-center">
            <Link href="/health-schedule/home" className="relative z-[4]">
              <Image
                className={`mask mask-blob mx-auto h-10 w-10 transition-transform duration-[400ms] ${isProfileOpen ? 'scale-0' : ''
                  }`}
                src="/img/avatars/3.svg"
                height={350}
                width={350}
                alt="profile"
              />

              <span
                className={`absolute -end-[.05rem] -top-[.05rem] h-[.8rem] w-[.8rem] scale-100 rounded-[100px] border border-white bg-primary-500 transition-transform duration-[400ms] dark:border-muted-950 ${isProfileOpen ? 'scale-0' : ''
                  }`}
              ></span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default IconSidebar;
