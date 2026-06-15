import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../../chart-colors';

export const apexAreaChartOptions: ApexOptions = {
  series: [
    {
      name: 'Income',
      data: [3123, 4045, 2865, 5132, 4274, 10924, 10024],
    },
    {
      name: 'Expenses',
      data: [1123, 3243, 4523, 3265, 3473, 5273, 4153],
    },
  ],
  chart: {
    height: 250,
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.primary, themeColors.warning],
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
    y: {
      formatter: (value) => {
        return '$' + value;
      },
    },
  },
};

export const apexGaugeChartOptions: ApexOptions = {
  series: [76],
  chart: {
    height: 295,
    sparkline: {
      enabled: true,
    },
    toolbar: {
      show: false,
    },
  },
  colors: [
    themeColors.primary,
    themeColors.purple,
    themeColors.orange,
    themeColors.purple,
    themeColors.success,
  ],
  plotOptions: {
    radialBar: {
      hollow: {
        size: '44%',
      },
      startAngle: -90,
      endAngle: 90,
      track: {
        background: '#e7e7e7',
        strokeWidth: '97%',
        margin: 5, // margin is in pixels
        dropShadow: {
          enabled: false,
          top: 2,
          left: 0,
          color: '#999',
          opacity: 1,
          blur: 2,
        },
      },
      dataLabels: {
        name: {
          show: false,
        },
        value: {
          offsetY: -2,
          fontSize: '22px',
        },
      },
    },
  },
  grid: {
    padding: {
      //top: -10
    },
  },
  fill: {
    type: 'solid',
    gradient: {
      shade: 'light',
      shadeIntensity: 0.1,
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 50, 53, 91],
    },
  },
  labels: ['Average Results'],
  responsive: [
    {
      breakpoint: 300,
      options: {
        chart: {
          height: 180,
        },
      },
    },
    {
      breakpoint: 1025,
      options: {
        chart: {
          height: 295,
        },
      },
    },
  ],
};

export const apexBarChartOptions: ApexOptions = {
  series: [
    {
      name: 'Inflation',
      data: [2.3, 3.1, 4.0, 10.1, 4.0, 3.6, 3.2, 2.3, 1.4, 0.8, 0.5, 0.2],
    },
  ],
  chart: {
    height: 260,
    type: 'bar',
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      dataLabels: {
        position: 'top', // top, center, bottom
      },
    },
  },
  dataLabels: {
    enabled: true,
    formatter: function (val) {
      return val + '%';
    },
    offsetY: -20,
    style: {
      fontSize: '12px',
      colors: ['#304758'],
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
    position: 'top',
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    crosshairs: {
      fill: {
        type: 'gradient',
        gradient: {
          colorFrom: '#D8E3F0',
          colorTo: '#BED1E6',
          stops: [0, 100],
          opacityFrom: 0.4,
          opacityTo: 0.5,
        },
      },
    },
    tooltip: {
      enabled: true,
    },
  },
  yaxis: {
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      show: false,
      formatter: function (val) {
        return val + '%';
      },
    },
  },
  colors: [themeColors.primary, themeColors.purple, themeColors.success],
};

export const apexSparkOneOptions: ApexOptions = {
  series: [
    {
      name: 'Total Profit',
      data: randomizeArray([
        472, 454, 547, 385, 562, 247, 652, 318, 379, 391, 622, 515, 355, 415,
        358, 271, 932, 534, 615, 278, 546, 435, 192, 465,
      ]),
    },
  ],
  chart: {
    type: 'area',
    height: 90,
    sparkline: {
      enabled: true,
    },
  },
  stroke: {
    curve: 'smooth',
    width: 2,
  },
  fill: {
    opacity: 0.3,
  },
  yaxis: {
    min: 0,
  },
  colors: [themeColors.primary],
  title: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '24px',
    },
  },
  subtitle: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '14px',
    },
  },
};

export const apexSparkTwoOptions: ApexOptions = {
  series: [
    {
      name: 'Total Orders',
      data: randomizeArray([
        472, 454, 547, 385, 562, 247, 652, 318, 379, 391, 622, 515, 355, 415,
        358, 271, 932, 534, 615, 278, 546, 435, 192, 465,
      ]),
    },
  ],
  chart: {
    type: 'area',
    height: 90,
    sparkline: {
      enabled: true,
    },
  },
  stroke: {
    curve: 'smooth',
    width: 2,
  },
  fill: {
    opacity: 0.3,
  },
  yaxis: {
    min: 0,
  },
  colors: [themeColors.info],
  title: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '24px',
    },
  },
  subtitle: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '14px',
    },
  },
};

export const apexSparkThreeOptions: ApexOptions = {
  series: [
    {
      name: 'Consolidated',
      data: randomizeArray([
        472, 454, 547, 385, 562, 247, 652, 318, 379, 391, 622, 515, 355, 415,
        358, 271, 932, 534, 615, 278, 546, 435, 192, 465,
      ]),
    },
  ],
  chart: {
    type: 'area',
    height: 90,
    sparkline: {
      enabled: true,
    },
  },
  stroke: {
    curve: 'smooth',
    width: 2,
  },
  fill: {
    opacity: 0.3,
  },
  xaxis: {
    crosshairs: {
      width: 1,
    },
  },
  yaxis: {
    min: 0,
  },
  colors: [themeColors.success],
  title: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '24px',
    },
  },
  subtitle: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '14px',
    },
  },
};

export const apexSparkFourOptions: ApexOptions = {
  series: [
    {
      name: 'Abandonned',
      data: randomizeArray([
        789, 256, 623, 431, 576, 378, 734, 267, 598, 345, 512, 941, 667, 823,
        152, 679, 287, 543, 374, 216, 953, 629, 468, 541,
      ]),
    },
  ],
  chart: {
    type: 'area',
    height: 90,
    sparkline: {
      enabled: true,
    },
  },
  stroke: {
    curve: 'smooth',
    width: 2,
  },
  fill: {
    opacity: 0.3,
  },
  xaxis: {
    crosshairs: {
      width: 1,
    },
  },
  yaxis: {
    min: 0,
  },
  colors: [themeColors.warning],
  title: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '24px',
    },
  },
  subtitle: {
    text: undefined,
    offsetX: 0,
    style: {
      fontSize: '14px',
    },
  },
};

function randomizeArray(arg: number[]) {
  const array = arg.slice();
  let currentIndex = array.length;
  let temporaryValue;
  let randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;

    temporaryValue = array[currentIndex];
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temporaryValue;
  }

  return array;
}
