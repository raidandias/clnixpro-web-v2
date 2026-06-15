'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexGaugeChartOptions } from '@/data/charts/gauge/apexGaugeChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexGaugeChartOptions;

const GaugeChart = () => {
  return (
    <ChartWrapper label="Gauge Chart">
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

export default GaugeChart;
