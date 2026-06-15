'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexPieChartOptions } from '@/data/charts/pie/apexPieChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexPieChartOptions;

const PieChart = () => {
  return (
    <ChartWrapper label="Pie Chart">
      <Chart
        type="pie"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default PieChart;
