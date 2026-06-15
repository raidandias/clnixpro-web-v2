import React from 'react';
import dynamic from 'next/dynamic';

import { apexAreaChartOptions } from '@/data/charts/pages/crypto/cryptoCharts';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const { series, ...options } = apexAreaChartOptions;

const CryptoAreaChart = () => {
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

export default CryptoAreaChart;
