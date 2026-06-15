'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexRadarChartOptions } from '@/data/charts/radar/apexRadarChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexRadarChartOptions;

const RadarChart = () => {
  return (
    <ChartWrapper label="Radar Chart">
      <Chart
        type="radar"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default RadarChart;
