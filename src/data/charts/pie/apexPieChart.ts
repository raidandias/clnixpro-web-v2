import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexPieChartOptions: ApexOptions = {
  series: [44, 55, 13, 43, 22],
  chart: {
    width: 380,
  },
  colors: [
    themeColors.primary,
    themeColors.purple,
    themeColors.success,
    themeColors.orange,
    themeColors.purple,
  ],
  labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
  responsive: [
    {
      breakpoint: 480,
      options: {
        chart: {
          width: 315,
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

export const apexSupportPieChartOptions = {
  series: [78, 22],
  chart: {
    width: 155,
  },
  colors: [themeColors.primary, themeColors.lightGreen],
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: false,
    position: 'right',
    horizontalAlign: 'center',
  },
};
