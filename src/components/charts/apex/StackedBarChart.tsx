'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexBarStackedChartOptions } from '@/data/charts/bar/apexBarChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexBarStackedChartOptions;

const StackedBarChart = () => {
  return (
    <ChartWrapper label="Stacked Bars">
      <Chart
        type="bar"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default StackedBarChart;
