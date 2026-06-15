import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexDonutChartOptions: ApexOptions = {
  series: [44, 55, 41],
  chart: {
    width: 310,
    type: 'donut',
  },
  labels: ['Facebook', 'Advertising', 'Website'],
  colors: [themeColors.primary, themeColors.warning, themeColors.success],
  responsive: [
    {
      breakpoint: 480,
      options: {
        chart: {
          height: 280,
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
