import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';

function generateDayWiseTimeSeries(
  baseval: number,
  count: number,
  yrange: { min: number; max: number },
) {
  let i = 0;
  const series = [];
  while (i < count) {
    const y =
      Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;

    series.push([baseval, y]);
    baseval += 86400000;
    i++;
  }
  return series;
}
export const apexScatterChartOptions: ApexOptions = {
  series: [
    {
      name: 'Team 1',
      data: generateDayWiseTimeSeries(
        new Date('11 Feb 2017 GMT').getTime(),
        20,
        {
          min: 10,
          max: 60,
        },
      ),
    },
    {
      name: 'Team 2',
      data: generateDayWiseTimeSeries(
        new Date('11 Feb 2017 GMT').getTime(),
        20,
        {
          min: 10,
          max: 60,
        },
      ),
    },
    {
      name: 'Team 3',
      data: generateDayWiseTimeSeries(
        new Date('11 Feb 2017 GMT').getTime(),
        30,
        {
          min: 10,
          max: 60,
        },
      ),
    },
    {
      name: 'Team 4',
      data: generateDayWiseTimeSeries(
        new Date('11 Feb 2017 GMT').getTime(),
        10,
        {
          min: 10,
          max: 60,
        },
      ),
    },
    {
      name: 'Team 5',
      data: generateDayWiseTimeSeries(
        new Date('11 Feb 2017 GMT').getTime(),
        30,
        {
          min: 10,
          max: 60,
        },
      ),
    },
  ],
  chart: {
    height: 280,
    zoom: {
      type: 'xy',
    },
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
  dataLabels: {
    enabled: false,
  },
  grid: {
    xaxis: {
      lines: {
        show: true,
      },
    },
    yaxis: {
      lines: {
        show: true,
      },
    },
  },
  xaxis: {
    type: 'datetime',
  },
  yaxis: {
    max: 70,
  },
  legend: {
    position: 'top',
    horizontalAlign: 'center',
  },
};

export const apexScatterChartDashboardOptions: ApexOptions = {
  series: [
    {
      name: 'Tonic',
      data: generateDayWiseTimeSeries(
        new Date('Oct 11 2020 GMT').getTime(),
        20,
        {
          min: 10,
          max: 60,
        },
      ),
    },
    {
      name: 'Tantra',
      data: generateDayWiseTimeSeries(
        new Date('Oct 11 2020 GMT').getTime(),
        20,
        {
          min: 10,
          max: 60,
        },
      ),
    },
    {
      name: 'Vital',
      data: generateDayWiseTimeSeries(
        new Date('Oct 11 2020 GMT').getTime(),
        30,
        {
          min: 10,
          max: 60,
        },
      ),
    },
  ],
  chart: {
    height: 318,
    zoom: {
      type: 'xy',
    },
    toolbar: {
      show: false,
    },
  },
  colors: [themeColors.accent, themeColors.primary, themeColors.purple],
  dataLabels: {
    enabled: false,
    // show: false,
  },
  grid: {
    show: false,
    xaxis: {
      lines: {
        show: false,
      },
    },
    yaxis: {
      lines: {
        show: false,
      },
    },
  },
  xaxis: {
    // show: false,
    type: 'datetime',
  },
  yaxis: {
    show: false,
    max: 70,
  },
  legend: {
    show: false,
    position: 'top',
    horizontalAlign: 'center',
  },
};
