'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexDonutChartOptions } from '@/data/charts/donut/apexDonutChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexDonutChartOptions;

const DonutChart = () => {
  return (
    <ChartWrapper label="Donut Chart">
      <Chart
        type="donut"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default DonutChart;
