import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import Marquee from 'react-marquee-slider';

const stocks = [
  {
    id: '1',
    name: 'Apple',
    status: 'hot',
    value: 284.85,
    growth: -0.57,
    trend: 1.57,
    suffix: 'USD',
  },
  {
    id: '2',
    name: 'Nasdaq 100',
    status: 'hot',
    value: 15122.01,
    growth: -0.33,
    trend: 50.72,
    suffix: 'USD',
  },
  {
    id: '3',
    name: 'Amazon',
    status: '',
    value: 284.85,
    growth: 0.81,
    trend: 1.08,
    suffix: 'USD',
  },
  {
    id: '4',
    name: 'Microsoft',
    status: '',
    value: 322.11,
    growth: 0.17,
    trend: 0.28,
    suffix: 'USD',
  },
  {
    id: '5',
    name: 'BTC/USD',
    status: '',
    value: 28562.89,
    growth: 0.29,
    trend: 152,
    suffix: 'USD',
  },
  {
    id: '6',
    name: 'Telstra',
    status: 'hot',
    value: 729.23,
    growth: -0.12,
    trend: 0.17,
    suffix: 'USD',
  },
  {
    id: '7',
    name: 'Google',
    status: 'hot',
    value: 212.32,
    growth: 0.54,
    trend: 0.67,
    suffix: 'USD',
  },
  {
    id: '8',
    name: 'Sony',
    status: '',
    value: 176.14,
    growth: 0.12,
    trend: 1.32,
    suffix: 'USD',
  },
  {
    id: '9',
    name: 'ETH/USD',
    status: '',
    value: 6527.12,
    growth: -0.43,
    trend: 78,
    suffix: 'USD',
  },
  {
    id: '10',
    name: 'Tesla',
    status: 'hot',
    value: 457.49,
    growth: -0.43,
    trend: 156,
    suffix: 'USD',
  },
];

const MarqueeBase = () => {
  return (
    <div className="flex w-full py-3">
      <Marquee
        velocity={10}
        resetAfterTries={200}
        scatterRandomly={false}
        direction="ltr"
        onInit={() => console.log('Init')}
        onFinish={() => console.log('Finish')}
      >
        {stocks.map((stock, index) => (
          <div
            key={`child-${stock.id}`}
            className="w-[280px] border-b border-t border-muted-200 py-4 font-sans dark:border-muted-800"
          >
            <div className="flex w-full flex-col border-e border-muted-200 bg-white px-4 py-3 dark:border-muted-800 dark:bg-muted-950">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <span className="text-xs text-muted-500 dark:text-muted-400">
                    {stock.name}
                  </span>
                  <Icon
                    icon="ic:baseline-circle"
                    className={`h-1 w-1 ${
                      stock.status === 'hot'
                        ? 'text-success-500'
                        : 'text-muted-300 dark:text-muted-600'
                    }`}
                  />
                </span>
                <span>
                  <span className="text-sm font-medium text-muted-800 dark:text-muted-100">
                    {stock.value}
                  </span>
                  <span className="ms-1 text-xs text-muted-400">
                    {stock.suffix}
                  </span>
                </span>
              </div>
              <div className="flex items-end gap-3">
                <div className="flex items-center gap-2">
                  {stock.growth < 0 ? (
                    <Icon
                      icon="lucide:chevron-down"
                      className="h-5 w-5 text-danger-500"
                    />
                  ) : (
                    <Icon
                      icon="lucide:chevron-up"
                      className="h-5 w-5 text-success-500"
                    />
                  )}
                  <span
                    className={`text-xl ${
                      stock.growth < 0 ? 'text-danger-500' : 'text-success-500'
                    }`}
                  >
                    {stock.growth < 0 ? '' : '+'}
                    {stock.growth}%
                  </span>
                </div>
                <span
                  className={`relative -top-1 text-xs ${
                    stock.growth < 0 ? 'text-danger-500' : 'text-success-500'
                  }`}
                >
                  {stock.trend}
                </span>
              </div>
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default MarqueeBase;
