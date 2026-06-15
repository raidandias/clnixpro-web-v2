import React from 'react';
import dynamic from 'next/dynamic';

import { apexBarChartOptions } from '@/data/charts/pages/finance/financeCharts';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const { series, ...options } = apexBarChartOptions;

const FinanceBarChart = () => {
  return (
    <Chart
      type="bar"
      series={series}
      options={options}
      height={options.chart?.height}
      width={options.chart?.width}
    />
  );
};

export default FinanceBarChart;
