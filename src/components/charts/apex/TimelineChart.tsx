'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexTimelineChartOptions } from '@/data/charts/timeline/apexTimelineChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexTimelineChartOptions;

const TimelineChart = () => {
  return (
    <ChartWrapper label="Timeline Chart">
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

export default TimelineChart;
