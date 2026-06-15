import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexPieChartOptions: ApexOptions = {
  series: [78, 22],
  chart: {
    width: 155,
    type: 'pie',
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
  title: {
    style: {
      color: '#fff',
    },
  },
};
