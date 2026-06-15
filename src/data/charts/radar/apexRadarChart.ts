import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexRadarChartOptions: ApexOptions = {
  series: [
    {
      name: 'Series 1',
      data: [80, 50, 30, 40, 100, 20],
    },
  ],
  chart: {
    height: 260,
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.primary],
  xaxis: {
    categories: ['January', 'February', 'March', 'April', 'May', 'June'],
  },
};
