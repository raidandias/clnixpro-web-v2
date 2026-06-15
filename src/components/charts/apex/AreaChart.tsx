'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

import { apexAreaChartOptions } from '@/data/charts/area/apexAreaChart';

const { series, ...options } = apexAreaChartOptions;

const AreaChart = () => {
  return (
    <ChartWrapper label="Area Chart">
      <Chart
        type="area"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default AreaChart;
