import React, { type FC } from 'react';

interface CustomChartProps {
  label: string;
  value: number;
  order?: number;
}

const CustomChart: FC<CustomChartProps> = ({ label, value, order = 0 }) => {
  if (!value) {
    throw new Error('value prop is required!');
  }

  if (value > 100) {
    throw new Error('value prop can not be more than 100!');
  }

  if (!label) {
    throw new Error('label prop is required!');
  }

  const isLower = value < 50;
  const animationDelay = order === 0 ? '0.1s' : `${0.1 + order * 0.15}s`;

  return (
    <div
      className="chart-bar relative mx-4 min-h-[180px] w-2.5 rounded-t-full bg-muted-100 before:absolute before:-top-[26px] before:start-0 before:min-w-[1.875rem] before:-translate-x-[40%] before:text-center before:text-xs before:text-muted-400 before:content-[attr(data-label)] dark:bg-muted-800"
      data-label={label}
    >
      <div
        style={
          {
            '--delay': animationDelay,
          } as React.CSSProperties
        }
        className={`animated-bar absolute bottom-0 start-0 z-[1] h-0 w-full rounded-t-full transition-all delay-[var(--delay)] duration-500 ease-in-out ${
          isLower ? 'bg-success-500' : 'bg-primary-500'
        }`}
        data-value={value}
      ></div>
    </div>
  );
};

export default CustomChart;
