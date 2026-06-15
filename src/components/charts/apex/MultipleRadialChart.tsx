'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexRadialMultipleChartOptions } from '@/data/charts/radial/apexRadialChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexRadialMultipleChartOptions;

const MultipleRadialChart = () => {
  return (
    <ChartWrapper label="Radial Multiple">
      <Chart
        type="radialBar"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default MultipleRadialChart;
