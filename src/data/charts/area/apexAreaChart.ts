import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexAreaChartOptions: ApexOptions = {
  series: [
    {
      name: 'Returning',
      data: [31, 40, 28, 51, 42, 109, 100],
    },
    {
      name: 'Newcomers',
      data: [11, 32, 45, 32, 34, 52, 41],
    },
    {
      name: 'Abandonned',
      data: [78, 53, 36, 10, 14, 5, 2],
    },
  ],
  chart: {
    height: 205,
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.primary, themeColors.purple, themeColors.success],
  legend: {
    position: 'top',
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: [2, 2, 2],
    curve: 'smooth',
  },
  fill: {
    type: 'gradient',
  },
  xaxis: {
    type: 'datetime',
    categories: [
      '2022-09-19T00:00:00.000Z',
      '2022-09-20T01:30:00.000Z',
      '2022-09-21T02:30:00.000Z',
      '2022-09-22T03:30:00.000Z',
      '2022-09-23T04:30:00.000Z',
      '2022-09-24T05:30:00.000Z',
      '2022-09-25T06:30:00.000Z',
    ],
  },
  tooltip: {
    x: {
      format: 'dd/MM/yy HH:mm',
    },
  },
};

export const apexAreaChartDashboard: ApexOptions = {
  series: [
    {
      name: 'Returning',
      data: [31, 40, 28, 51, 42, 109, 100],
    },
    {
      name: 'Newcomers',
      data: [11, 32, 45, 32, 34, 52, 41],
    },
    {
      name: 'Abandonned',
      data: [78, 53, 36, 10, 14, 5, 2],
    },
  ],
  chart: {
    height: 318,
    type: 'area',
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.accent, themeColors.info, themeColors.lightGreen],
  legend: {
    position: 'top',
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: [2, 2, 2],
    curve: 'smooth',
  },
  xaxis: {
    type: 'datetime',
    categories: [
      '2020-09-19T00:00:00.000Z',
      '2020-09-20T01:30:00.000Z',
      '2020-09-21T02:30:00.000Z',
      '2020-09-22T03:30:00.000Z',
      '2020-09-23T04:30:00.000Z',
      '2020-09-24T05:30:00.000Z',
      '2020-09-25T06:30:00.000Z',
    ],
  },
  tooltip: {
    x: {
      format: 'dd/MM/yy HH:mm',
    },
  },
};
