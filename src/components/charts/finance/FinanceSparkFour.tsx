import React from 'react';
import dynamic from 'next/dynamic';

import { apexSparkFourOptions } from '@/data/charts/pages/finance/financeCharts';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const { series, ...options } = apexSparkFourOptions;

const FinanceSparkFour = () => {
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

export default FinanceSparkFour;
