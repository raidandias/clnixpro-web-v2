'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexRadialGaugeChartOptions } from '@/data/charts/radial/apexRadialChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexRadialGaugeChartOptions;

const RadialGaugeChart = () => {
  return (
    <ChartWrapper label="Radial Gauge">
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

export default RadialGaugeChart;
