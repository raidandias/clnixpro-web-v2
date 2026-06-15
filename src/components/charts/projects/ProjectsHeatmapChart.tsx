import React from 'react';
import dynamic from 'next/dynamic';

import { apexHeatmapChartOptions } from '@/data/charts/pages/projects/projectsCharts';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const { series, ...options } = apexHeatmapChartOptions;

const ProjectsHeatmapChart = () => {
  return (
    <Chart
      type="heatmap"
      series={series}
      options={options}
      height={options.chart?.height}
      width={options.chart?.width}
    />
  );
};

export default ProjectsHeatmapChart;
