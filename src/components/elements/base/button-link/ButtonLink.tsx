import React, { type ButtonHTMLAttributes, type FC } from 'react';
import Link from 'next/link';
import type { VariantProps } from 'class-variance-authority';
import { buttonVariants } from '@/components/elements/variants/button-variants';
import Loader from '@/components/elements/base/loader/Loader';

interface ButtonLinkProps
  extends Omit<ButtonHTMLAttributes<HTMLAnchorElement>, 'color'>,
    VariantProps<typeof buttonVariants> {
  children?: React.ReactNode;
  href: string;
  loading?: boolean;
}

const ButtonLink: FC<ButtonLinkProps> = ({
  children,
  variant,
  color,
  shape,
  size = 'md',
  shadow,
  className: classes,
  loading = false,
  href,
  ...props
}) => {
  return (
    <Link
      href={href}
      className={buttonVariants({
        variant,
        color,
        shape,
        size,
        shadow,
        className: `h-10 whitespace-nowrap px-4 py-2 text-center text-sm hover:opacity-80 ${
          loading ? 'relative !text-transparent pointer-events-none' : ''
        }  ${classes}`,
      })}
      {...props}
    >
      {children}
      {loading ? (
        <Loader
          classNames={`absolute top-1/2 start-1/2 -translate-y-1/2 -translate-x-1/2`}
          size={20}
          thickness={4}
        />
      ) : (
        ''
      )}
    </Link>
  );
};

export default ButtonLink;
