import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../../chart-colors';

export const apexComboChartOptions: ApexOptions = {
  series: [
    {
      name: 'Earnings',
      type: 'column',
      data: [2341, 1132, 2256, 2753, 1356, 2291, 3742, 2144, 4411, 2242, 3067],
    },
    {
      name: 'Orders',
      type: 'area',
      data: [112, 124, 91, 140, 126, 119, 85, 123, 109, 98, 111],
    },
    {
      name: 'Refunds',
      type: 'line',
      data: [21, 11, 4, 8, 17, 11, 22, 13, 6, 14, 12],
    },
  ],
  chart: {
    height: 350,
    type: 'line',
    stacked: false,
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.primary, themeColors.success, themeColors.danger],
  legend: {
    show: false,
  },
  stroke: {
    width: [0, 2, 2],
    curve: 'smooth',
    dashArray: [0, 8, 5],
  },
  plotOptions: {
    bar: {
      columnWidth: '50%',
    },
  },

  fill: {
    opacity: [0.85, 0.25, 1],
    gradient: {
      inverseColors: false,
      shade: 'light',
      type: 'vertical',
      opacityFrom: 0.85,
      opacityTo: 0.55,
      stops: [0, 100, 100, 100],
    },
  },
  labels: [
    '01/01/2023',
    '02/01/2023',
    '03/01/2023',
    '04/01/2023',
    '05/01/2023',
    '06/01/2023',
    '07/01/2023',
    '08/01/2023',
    '09/01/2023',
    '10/01/2023',
    '11/01/2023',
  ],
  markers: {
    size: 0,
  },
  xaxis: {
    type: 'datetime',
  },
  yaxis: [
    {
      seriesName: 'Earnings',
      title: {
        text: undefined,
      },
      min: 0,
    },
    {
      seriesName: 'Orders',
      opposite: true,
      title: {
        text: undefined,
      },
      min: 0,
      max: 250,
    },
    {
      seriesName: 'Refunds',
      opposite: true,
      show: false,
      title: {
        text: undefined,
      },
      min: 0,
      max: 250,
    },
  ],
  tooltip: {
    shared: true,
    intersect: false,
    y: {
      formatter: function (value, series) {
        return `${series.seriesIndex === 0 ? '$' : ''}${value}`;
      },
    },
  },
};
