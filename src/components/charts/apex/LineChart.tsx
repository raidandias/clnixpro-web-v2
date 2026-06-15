'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexLineChartOptions } from '@/data/charts/line/apexLineChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexLineChartOptions;

const LineChart = () => {
  return (
    <ChartWrapper label="Line Chart">
      <Chart
        type="line"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default LineChart;
