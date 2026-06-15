import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Dropdown from '@/components/elements/base/dropdown/Dropdown';
import { Icon } from '@iconify/react';
import { removeCookie } from '@/utils/cookieManager';
import { useRouter } from 'next/router';

const AccountDropdown = () => {
  const router = useRouter();

  const logoutCookie = async () => {
    console.log('Pedir para sair');
    removeCookie('token');
    removeCookie('refresh');
    router.push('/auth/');
  };

  return (
    <Dropdown
      title="Minha conta"
      orientation="end"
      indicator={false}
      toggleImage={
        <Image src="/img/avatars/3.svg" height={350} width={350} alt="" />
      }
    >
      <button
        onClick={() => logoutCookie()}
        type="button"
        className="group mx-2 flex w-[calc(100%_-_1rem)] cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-start transition-all duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
      >
        <Icon
          icon="ph:lock-duotone"
          className="h-5 w-5 stroke-muted-400 text-muted-400 transition-colors duration-300 dark:group-hover:stroke-primary-500 dark:group-hover:text-primary-500"
        />
        <span className="option-content flex flex-col">
          <span className="block font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
            Sair
          </span>
          <span className="block font-sans text-xs leading-tight text-muted-400">
            Sair da minha conta
          </span>
        </span>
      </button>
    </Dropdown>
  );
};

export default AccountDropdown;
