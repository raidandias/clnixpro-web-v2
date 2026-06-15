'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexBarHorizontalChartOptions } from '@/data/charts/bar/apexBarChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexBarHorizontalChartOptions;

const HorizontalBarChart = () => {
  return (
    <ChartWrapper label="Horizontal Bar">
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

export default HorizontalBarChart;
