'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexBarColumnChartOptions } from '@/data/charts/bar/apexBarChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexBarColumnChartOptions;

const ColumnBarChart = () => {
  return (
    <ChartWrapper label="Range Columns">
      <Chart
        type="rangeBar"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default ColumnBarChart;
