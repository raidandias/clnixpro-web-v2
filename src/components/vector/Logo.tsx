import React, { type FC } from 'react';

interface LogoProps {
  className?: string;
}

const Logo: FC<LogoProps> = ({ className: classes }) => {
  return (
    <svg
      className={`max-h-full w-full fill-current ${classes}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 142.35 142.02"
    >
      <polygon
        className="fill-current text-muted-900 dark:text-white"
        points="95.7 71.01 71.01 46.32 66.01 41.32 24.69 0 0 24.69 46.32 71.01 0 117.33 24.69 142.02 71.01 95.7 117.33 142.02 142.02 117.33 105.35 80.66 95.7 71.01"
        fillRule="evenodd"
        strokeWidth="0"
      />
      <rect
        className="fill-current text-primary-600"
        x="99.63"
        y="7.33"
        width="35.39"
        height="35.39"
        transform="translate(16.67 90.29) rotate(-45)"
        strokeWidth="0"
      />
    </svg>
  );
};

export default Logo;
