'use client';

import React from 'react';
import ChartWrapper from '../ChartWrapper';
import dynamic from 'next/dynamic';
import { apexSingleLineChartOptions } from '@/data/charts/line/apexLineChart';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series, ...options } = apexSingleLineChartOptions;
const SingleLineChart = () => {
  return (
    <ChartWrapper label="Line Chart">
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

export default SingleLineChart;
