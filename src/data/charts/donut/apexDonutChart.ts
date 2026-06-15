import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexDonutChartOptions: ApexOptions = {
  series: [44, 55, 41, 17, 15],
  chart: {
    width: 355,
  },
  labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
  colors: [
    themeColors.primary,
    themeColors.purple,
    themeColors.success,
    themeColors.orange,
    themeColors.purple,
  ],
  responsive: [
    {
      breakpoint: 480,
      options: {
        chart: {
          width: 280,
          toolbar: {
            show: false,
          },
        },
        legend: {
          position: 'top',
        },
      },
    },
  ],
  legend: {
    show: false,
    position: 'right',
    horizontalAlign: 'center',
  },
};
