'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexBubbleChartOptions } from '@/data/charts/bubble/apexBubbleChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexBubbleChartOptions;

const BubbleChart = () => {
  return (
    <ChartWrapper label="Bubble Chart">
      <Chart
        type="bubble"
        series={series}
        options={options}
        height={options.chart?.height}
        width={options.chart?.width}
      />
    </ChartWrapper>
  );
};

export default BubbleChart;
