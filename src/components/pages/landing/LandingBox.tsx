import React, { type FC } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import IconBox from '@/components/elements/base/iconbox/IconBox';

interface LandingBoxProps {
  title: string;
  icon: string;
  href: string;
  character: string;
  children?: React.ReactNode;
}

const LandingBox: FC<LandingBoxProps> = ({
  href,
  title,
  icon,
  character,
  children,
}) => {
  return (
    <Link href={href} className="relative rounded-xl">
      <div
        className={`relative z-10 rounded-xl border border-muted-200 bg-white p-5 transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:shadow-muted-300/30 motion-reduce:hover:shadow-none dark:border-muted-800 dark:bg-muted-950 dark:hover:border-primary-500 dark:hover:shadow-muted-800/20`}
      >
        <div className="relative mb-4 flex h-40 w-full items-center justify-center rounded-xl bg-muted-100 dark:bg-muted-800/60">
          <Image
            className="absolute bottom-0 end-0 start-0 mx-auto h-56 w-full"
            src={character}
            alt=""
            width={112}
            height={121}
          />
          <div className="absolute -bottom-7 end-0 start-0 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white dark:bg-muted-950">
            <IconBox size="md" color="primary" icon={icon} />
          </div>
        </div>
        <div className="mt-6">
          <h3 className="mx-auto font-sans text-xl font-normal leading-tight text-muted-800 dark:text-white">
            {title}
          </h3>
          <p className="mx-auto my-2 font-sans text-sm text-muted-500 dark:text-muted-400">
            {children}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default LandingBox;
