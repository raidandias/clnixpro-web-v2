import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../../chart-colors';

export const apexAreaChartOptions: ApexOptions = {
  series: [
    {
      name: 'Price',
      data: [3398.54, 3629.12, 3948.12, 3622.98, 3433.12, 3527.65, 3612.89],
    },
  ],
  chart: {
    height: 320,
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.primary],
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
      '2023-09-19T00:00:00.000Z',
      '2023-09-20T01:30:00.000Z',
      '2023-09-21T02:30:00.000Z',
      '2023-09-22T03:30:00.000Z',
      '2023-09-23T04:30:00.000Z',
      '2023-09-24T05:30:00.000Z',
      '2023-09-25T06:30:00.000Z',
    ],
  },
  tooltip: {
    x: {
      format: 'dd/MM/yy HH:mm',
    },
    y: {
      formatter: (value) => {
        return '$' + value;
      },
    },
  },
  markers: {
    size: 4,
    colors: undefined,
    strokeColors: '#fff',
    strokeWidth: 2,
    strokeOpacity: 0.9,
    strokeDashArray: 0,
    fillOpacity: 1,
    discrete: [],
    shape: 'circle',
    offsetX: 0,
    offsetY: 0,
    onClick: undefined,
    onDblClick: undefined,
    showNullDataPoints: true,
    hover: {
      size: undefined,
      sizeOffset: 3,
    },
  },
};
