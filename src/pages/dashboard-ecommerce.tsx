import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

import Layout from '@/layouts/Default';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';

import BestSellersTable from '@/components/widgets/BestSellersTable';
import TopSellersTable from '@/components/widgets/TopSellersTable';
import RecentOrdersTable from '@/components/widgets/RecentOrdersTable';

import { apexDonutChartOptions } from '@/data/charts/ecommerce/donut-chart';
import { apexLineChartOptions } from '@/data/charts/ecommerce/line-chart';
import FinanceGaugeChart from '@/components/charts/finance/FinanceGaugeChart';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { series: donutSeries, ...donutOptions } = apexDonutChartOptions;
const { series: lineSeries, ...lineOptions } = apexLineChartOptions;

const EcommerceDashboard = () => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const bars = [
      ...Array.from(document.querySelectorAll('.animated-bar')),
    ] as HTMLElement[];

    timeoutRef.current = setTimeout(() => {
      bars.forEach((bar) => {
        const height = parseInt(bar.getAttribute('data-percent') || '0');
        if (!Number.isNaN(height)) {
          bar.style.height = height + '%';

          if (height < 50) {
            bar.classList.add('is-lower');
          }
        }
      });
    }, 1200);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <Layout title="Ecommerce Dashboard" color="muted">
      <main id="ecommerce-dashboard" className="flex flex-col gap-6">
        <div className="w-full">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-4">
            <Card
              shape="smooth"
              color="contrast"
              className="flex justify-between p-4"
            >
              <div className="relative">
                <h4 className="font-sans text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
                  Sales
                </h4>
                <span className="font-sans text-2xl font-bold text-muted-800 dark:text-muted-100">
                  $9,854.76
                </span>
                <div className="flex items-center gap-2 pt-2">
                  <IconBox
                    icon="ph:coins-duotone"
                    color="success"
                    variant="pastel"
                  />
                  <div>
                    <p className="font-sans text-xs text-muted-500 dark:text-muted-400">
                      <span className="font-semibold text-success-500">
                        +7.8%
                      </span>
                      this month
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[100px] w-2 rounded-full bg-muted-100 dark:bg-muted-800">
                <div
                  className="animated-bar absolute bottom-0 end-0 z-[1] h-0 w-full rounded-full bg-success-500 transition-all duration-500 ease-in-out"
                  data-percent="58"
                ></div>
              </div>
            </Card>
            <Card
              shape="smooth"
              color="contrast"
              className="flex justify-between p-4"
            >
              <div className="relative">
                <h4 className="font-sans text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
                  Customers
                </h4>
                <span className="font-sans text-2xl font-bold text-muted-800 dark:text-muted-100">
                  5,276
                </span>
                <div className="flex items-center gap-2 pt-2">
                  <IconBox
                    icon="ph:users-three-duotone"
                    color="warning"
                    variant="pastel"
                  />
                  <div>
                    <p className="font-sans text-xs text-muted-500 dark:text-muted-400">
                      <span className="font-semibold text-yellow-500">
                        +2.3%
                      </span>{' '}
                      this month
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[100px] w-2 rounded-full bg-muted-100 dark:bg-muted-800">
                <div
                  className="animated-bar absolute bottom-0 end-0 z-[1] h-0 w-full rounded-full bg-yellow-500 transition-all duration-500 ease-in-out"
                  data-percent="90"
                ></div>
              </div>
            </Card>
            <Card
              shape="smooth"
              color="contrast"
              className="flex justify-between p-4"
            >
              <div className="relative">
                <h4 className="font-sans text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
                  Taxes
                </h4>
                <span className="font-sans text-2xl font-bold text-muted-800 dark:text-muted-100">
                  $1,349
                </span>
                <div className="flex items-center gap-2 pt-2">
                  <IconBox
                    icon="ph:crown-duotone"
                    color="primary"
                    variant="pastel"
                  />
                  <div>
                    <p className="font-sans text-xs text-muted-500 dark:text-muted-400">
                      <span className="font-semibold text-primary-500">
                        +1.1%
                      </span>{' '}
                      this month
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[100px] w-2 rounded-full bg-muted-100 dark:bg-muted-800">
                <div
                  className="animated-bar absolute bottom-0 end-0 z-[1] h-0 w-full rounded-full bg-primary-500 transition-all duration-500 ease-in-out"
                  data-percent="22"
                ></div>
              </div>
            </Card>
            <Card
              shape="smooth"
              color="contrast"
              className="flex justify-between p-4"
            >
              <div className="relative">
                <h4 className="font-sans text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
                  Income
                </h4>
                <span className="font-sans text-2xl font-bold text-muted-800 dark:text-muted-100">
                  $6,212
                </span>
                <div className="flex items-center gap-2 pt-2">
                  <IconBox
                    icon="ph:trophy-duotone"
                    color="danger"
                    variant="pastel"
                  />
                  <div>
                    <p className="font-sans text-xs text-muted-500 dark:text-muted-400">
                      <span className="font-semibold text-pink-500">+1.1%</span>{' '}
                      this month
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[100px] w-2 rounded-full bg-muted-100 dark:bg-muted-800">
                <div
                  className="animated-bar absolute bottom-0 end-0 z-[1] h-0 w-full rounded-full bg-pink-500 transition-all duration-500 ease-in-out"
                  data-percent="75"
                ></div>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 ltablet:col-span-4">
            <Card shape="smooth" color="contrast" className="p-6">
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Channels
              </h3>
              <div id="eCommerceDonutChart">
                <Chart
                  type="donut"
                  series={donutSeries}
                  options={donutOptions}
                  height={donutOptions.chart?.height}
                  width={donutOptions.chart?.width}
                />
              </div>
              <div className="chart-footer mt-4 flex items-center gap-2">
                <IconBox
                  icon="ph:chart-pie-slice-duotone"
                  className="shrink-0 bg-primary-500/20 text-primary-500"
                />
                <div>
                  <p className="font-sans text-xs text-muted-500">
                    Learn more about your sales by opening the custom reports
                    tab.
                  </p>
                </div>
                <div className="ms-auto hidden lg:block">
                  <ButtonLink size="sm" href="#">
                    Details
                  </ButtonLink>
                </div>
              </div>
            </Card>
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-5 ltablet:col-span-5">
            <Card shape="smooth" color="contrast" className="p-6 sm:h-full">
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Income
              </h3>
              <div id="eCommerceLineChart">
                <Chart
                  type="line"
                  series={lineSeries}
                  options={lineOptions}
                  height={lineOptions.chart?.height}
                  width={lineOptions.chart?.width}
                  className="-ms-5"
                />
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="flex h-full flex-col p-6">
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Performance
              </h3>
              <div className="mt-auto space-y-6">
                <FinanceGaugeChart />
                <p className="font-sans text-sm text-muted-400">
                  This metrics tracks your daily performance by comparing it to
                  last year results.
                </p>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-7 ltablet:col-span-12">
            <BestSellersTable />
          </div>

          <div className="col-span-12 lg:col-span-5 ltablet:col-span-12">
            <TopSellersTable />
          </div>
        </div>

        <div className="w-full">
          <RecentOrdersTable />
        </div>
      </main>
    </Layout>
  );
};

export default EcommerceDashboard;
