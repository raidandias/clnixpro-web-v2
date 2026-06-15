import React from 'react';
import dynamic from 'next/dynamic';

import { apexSparkThreeOptions } from '@/data/charts/pages/finance/financeCharts';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const { series, ...options } = apexSparkThreeOptions;

const FinanceSparkThree = () => {
  return (
    <Chart
      type="area"
      series={series}
      options={options}
      height={options.chart?.height}
      width={options.chart?.width}
    />
  );
};

export default FinanceSparkThree;
