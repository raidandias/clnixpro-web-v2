'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexScatterChartOptions } from '@/data/charts/scatter/apexScatterChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexScatterChartOptions;

const ScatterChart = () => {
  return (
    <ChartWrapper label="Scattter Chart">
      <Chart
        type="scatter"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default ScatterChart;
