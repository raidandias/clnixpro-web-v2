import type { ApexOptions } from 'apexcharts';
import { themeColors } from '../chart-colors';
import { differenceInDays } from 'date-fns';

export const apexTimelineChartOptions: ApexOptions = {
  series: [
    {
      data: [
        {
          x: 'A',
          y: [
            new Date('2020-02-04').getTime(),
            new Date('2020-03-04').getTime(),
          ],
          fillColor: themeColors.primary,
        },
        {
          x: 'D',
          y: [
            new Date('2020-03-04').getTime(),
            new Date('2020-04-08').getTime(),
          ],
          fillColor: themeColors.purple,
        },
        {
          x: 'C',
          y: [
            new Date('2020-04-07').getTime(),
            new Date('2020-05-10').getTime(),
          ],
          fillColor: themeColors.success,
        },
        {
          x: 'T',
          y: [
            new Date('2020-05-08').getTime(),
            new Date('2020-06-12').getTime(),
          ],
          fillColor: themeColors.orange,
        },
        {
          x: 'P',
          y: [
            new Date('2020-06-12').getTime(),
            new Date('2020-08-17').getTime(),
          ],
          fillColor: themeColors.purple,
        },
      ],
    },
  ],
  chart: {
    height: 280,
    toolbar: {
      show: false,
    },
  },
  colors: [
    themeColors.accent,
    themeColors.purple,
    themeColors.orange,
    themeColors.purple,
    themeColors.green,
  ],
  plotOptions: {
    bar: {
      horizontal: true,
      distributed: true,
      dataLabels: {
        hideOverflowingLabels: false,
      },
    },
  },
  dataLabels: {
    enabled: true,
    formatter: function (val, opts) {
      const label = opts.w.globals.labels[opts.dataPointIndex];

      if (Array.isArray(val)) {
        const a = new Date(val[0]);
        const b = new Date(val[1]);

        const diff = differenceInDays(b, a);
        return label + ': ' + diff + (diff > 1 ? 'd' : 'd');
      }
      return val;
    },
    style: {
      colors: ['#f3f4f5', '#fff'],
    },
  },
  xaxis: {
    type: 'datetime',
  },
  yaxis: {
    show: false,
  },
  grid: {
    row: {
      colors: ['transparent'],
      opacity: 1,
    },
  },
};
