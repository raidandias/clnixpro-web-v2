import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexStepLineChartOptions: ApexOptions = {
  series: [
    {
      name: 'New members',
      data: [34, 44, 54, 21, 12, 43, 33, 23, 66, 66, 58, 79],
    },
  ],
  chart: {
    height: 198,
    toolbar: {
      show: false,
    },
  },
  stroke: {
    width: [2, 2, 2],
    curve: 'stepline',
  },
  colors: [themeColors.primary],
  dataLabels: {
    enabled: false,
  },
  markers: {
    hover: {
      sizeOffset: 4,
    },
  },
  xaxis: {
    categories: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
  },
};
