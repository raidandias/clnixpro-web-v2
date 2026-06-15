import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

export const apexRadialChartOptions: ApexOptions = {
  series: [70],
  chart: {
    height: 295,
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.primary],
  plotOptions: {
    radialBar: {
      hollow: {
        size: '70%',
      },
    },
  },
  labels: ['Power'],
};

export const apexRadialMultipleChartOptions: ApexOptions = {
  series: [44, 55, 67, 83],
  chart: {
    height: 295,
    toolbar: {
      show: false,
    },
  },
  colors: [
    themeColors.primary,
    themeColors.purple,
    themeColors.success,
    themeColors.orange,
    themeColors.purple,
  ],
  plotOptions: {
    radialBar: {
      dataLabels: {
        name: {
          fontSize: '22px',
        },
        value: {
          fontSize: '16px',
        },
        total: {
          show: true,
          label: 'Total',
          formatter: function (w) {
            // By default this function returns the average of all series. The below is just an example to show the use of custom formatter function
            return '249';
          },
        },
      },
    },
  },
  labels: ['Apples', 'Oranges', 'Bananas', 'Berries'],
};

export const apexRadialGaugeChartOptions: ApexOptions = {
  series: [67],
  chart: {
    height: 295,
    offsetY: -10,
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.primary],
  plotOptions: {
    radialBar: {
      startAngle: -135,
      endAngle: 135,
      dataLabels: {
        name: {
          fontSize: '16px',
          color: undefined,
          offsetY: 120,
        },
        value: {
          offsetY: 76,
          fontSize: '22px',
          color: undefined,
          formatter: function (val) {
            return val + '%';
          },
        },
      },
    },
  },
  fill: {
    type: 'solid',
    gradient: {
      shade: 'light',
      shadeIntensity: 0.15,
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 50, 65, 91],
    },
  },
  stroke: {
    dashArray: 4,
  },
  labels: ['Median Ratio'],
};
