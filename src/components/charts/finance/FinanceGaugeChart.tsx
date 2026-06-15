'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { apexGaugeChartOptions } from '@/data/charts/pages/finance/financeCharts';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexGaugeChartOptions;

const FinanceGaugeChart = () => {
  return (
    <Chart
      type="radialBar"
      series={series}
      options={options}
      height={options.chart?.height}
      width={options.chart?.width}
    />
  );
};

export default FinanceGaugeChart;
