import React, { type FC, type ReactNode } from 'react';
import { Icon, type IconifyIcon } from '@iconify/react';
import { navItemBaseStyles } from './NavbarItem';

interface NavDropdownProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: IconifyIcon | string;
  title: string;
  children?: ReactNode;
  isActive?: boolean;
}

const NavDropdown: FC<NavDropdownProps> = ({
  icon,
  title,
  children,
  className: classes = '',
  isActive = false,
}) => {
  return (
    <div className="group/dropnav relative flex-shrink-0 flex-grow-0 items-stretch pb-2 lg:flex">
      <a
        className={`${navItemBaseStyles} after:translate-all !pe-7 [perspective:1px] after:pointer-events-none after:absolute after:end-3 after:top-1/2 after:-mt-[.375rem] after:block after:h-[.625em] after:w-[.625em] after:origin-center after:-rotate-45 after:scale-[.8] after:rounded-[2px] after:border-b-[3px] after:border-l-[3px] after:border-muted-400 after:transition-transform after:duration-300 after:content-[''] group-hover/dropnav:after:top-[calc(50%_+_2px)] group-hover/dropnav:after:rotate-[135deg] ${
          isActive
            ? 'rounded-none bg-muted-100 dark:bg-muted-800 lg:rounded-lg lg:bg-transparent dark:lg:bg-transparent '
            : ''
        }`}
      >
        <Icon icon={icon} className={`h-5 w-5`} />
        <span className="text-sm">{title}</span>
      </a>
      <div
        className={`z-20 block min-w-[220px] rounded-md py-2 text-[.875rem] transition-[opacity,transform] duration-[86ms] group-hover/dropnav:pointer-events-auto group-hover/dropnav:translate-y-0 group-hover/dropnav:opacity-100 lg:pointer-events-none lg:absolute lg:start-0 lg:top-[calc(100%-4px)] lg:mt-1 lg:-translate-y-[5px] lg:border lg:border-muted-200 lg:bg-white lg:opacity-0 lg:shadow-lg lg:shadow-muted-300/30 lg:dark:border-muted-800 lg:dark:bg-muted-950 lg:dark:shadow-muted-800/30 [&>*]:mx-3 ${classes}`}
      >
        {children}
      </div>
    </div>
  );
};

export default NavDropdown;
