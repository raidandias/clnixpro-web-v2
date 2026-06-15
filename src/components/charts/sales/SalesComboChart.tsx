import React from 'react';
import dynamic from 'next/dynamic';

import { apexComboChartOptions } from '@/data/charts/pages/sales/salesCharts';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const { series, ...options } = apexComboChartOptions;

const SalesComboChart = () => {
  return (
    <Chart
      series={series}
      options={options}
      height={options.chart?.height}
      width={options.chart?.width}
    />
  );
};

export default SalesComboChart;
