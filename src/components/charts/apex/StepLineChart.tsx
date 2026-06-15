'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexStepLineChartOptions } from '@/data/charts/step/apexStepLineChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexStepLineChartOptions;

const StepLineChart = () => {
  return (
    <ChartWrapper label="Step Line">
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

export default StepLineChart;
