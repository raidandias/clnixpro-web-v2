import React from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';
import ProgressCircle from '@/components/elements/base/progress/ProgressCircle';

import ListWidget from '@/components/widgets/ListWidget';
import ListWidgetItem from '@/components/widgets/ListWidgetItem';
import TransactionsTable from '@/components/widgets/TransactionsTable';

import FinanceAreaChart from '@/components/charts/finance/FinanceAreaChart';
import FinanceGaugeChart from '@/components/charts/finance/FinanceGaugeChart';
import FinanceSparkOne from '@/components/charts/finance/FinanceSparkOne';
import FinanceSparkTwo from '@/components/charts/finance/FinanceSparkTwo';
import FinanceSparkThree from '@/components/charts/finance/FinanceSparkThree';
import FinanceSparkFour from '@/components/charts/finance/FinanceSparkFour';
import FinanceBarChart from '@/components/charts/finance/FinanceBarChart';

const FinanceDashboard = () => {
  return (
    <Layout title="Finance Dashboard" color="muted">
      <main id="finance-dashboard" className="flex w-full flex-col gap-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-4 lg:grid-cols-2 ltablet:col-span-12 ltablet:grid-cols-4">
            <Card shape="smooth" color="contrast" className="p-6 font-sans">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-400 dark:bg-yellow-500/20">
                  <Icon icon="lucide:trophy" className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-muted-500">
                  Income
                </span>
              </div>
              <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                $8,367
              </span>
              <div className="mt-3 flex gap-1 text-xs font-medium">
                <span className="text-success-500">+6%</span>
                <span className="text-muted-500 dark:text-muted-400">
                  last 20 days
                </span>
              </div>
            </Card>
            <Card shape="smooth" color="contrast" className="p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-danger-500/10 text-danger-500 dark:bg-danger-500/20">
                  <Icon icon="lucide:circle-dollar-sign" className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-muted-500">
                  Expenses
                </span>
              </div>
              <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                $2,974
              </span>
              <div className="mt-3 flex gap-1 text-xs font-medium">
                <span className="text-success-500">+17%</span>
                <span className="text-muted-500 dark:text-muted-400">
                  last 20 days
                </span>
              </div>
            </Card>
            <Card shape="smooth" color="contrast" className="p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-info-500/10 text-info-500 dark:bg-info-500/20">
                  <Icon icon="lucide:credit-card" className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-muted-500">
                  Transations
                </span>
              </div>
              <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                621
              </span>
              <div className="mt-3 flex gap-1 text-xs font-medium">
                <span className="text-danger-500">-3%</span>
                <span className="text-muted-500 dark:text-muted-400">
                  last 20 days
                </span>
              </div>
            </Card>
            <Card shape="smooth" color="contrast" className="p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success-500/10 text-success-500 dark:bg-success-500/20">
                  <Icon icon="lucide:banknote" className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-muted-500">
                  Savings
                </span>
              </div>
              <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                $5,792
              </span>
              <div className="mt-3 flex gap-1 text-xs font-medium">
                <span className="text-success-500">+11%</span>
                <span className="text-muted-500 dark:text-muted-400">
                  last 20 days
                </span>
              </div>
            </Card>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-5 ltablet:col-span-7">
            <Card color="contrast" className="h-full p-6">
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Income & Expenses
              </h3>
              <div className="-ms-4">
                <FinanceAreaChart />
              </div>
            </Card>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-5">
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

          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="flex h-full flex-col">
              <div className="p-4 font-sans">
                <h3 className="text-xs font-medium uppercase text-muted-400">
                  Daily Sales
                </h3>
                <p className="dark/text-muted-100 text-xl font-medium text-muted-800 dark:text-muted-100">
                  $2,843.12
                </p>
              </div>
              <FinanceSparkOne />
            </Card>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="flex h-full flex-col">
              <div className="p-4 font-sans">
                <h3 className="text-xs font-medium uppercase text-muted-400">
                  Monthly Orders
                </h3>
                <p className="dark/text-muted-100 text-xl font-medium text-muted-800 dark:text-muted-100">
                  279
                </p>
              </div>
              <FinanceSparkTwo />
            </Card>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="flex h-full flex-col">
              <div className="p-4 font-sans">
                <h3 className="text-xs font-medium uppercase text-muted-400">
                  Average Sale
                </h3>
                <p className="dark/text-muted-100 text-xl font-medium text-muted-800 dark:text-muted-100">
                  $879,92
                </p>
              </div>
              <FinanceSparkThree />
            </Card>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="flex h-full flex-col">
              <div className="p-4 font-sans">
                <h3 className="text-xs font-medium uppercase text-muted-400">
                  Abandonned Sales
                </h3>
                <p className="dark/text-muted-100 text-xl font-medium text-muted-800 dark:text-muted-100">
                  $3621,78
                </p>
              </div>
              <FinanceSparkFour />
            </Card>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-7 ltablet:col-span-7">
            <Card color="contrast" className="h-full px-6 pt-6">
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Market Inflation
              </h3>
              <div className="mb-4 flex items-center gap-12">
                <div className="text-center font-sans md:text-start">
                  <span className="block text-xs uppercase text-muted-400">
                    Annual rate
                  </span>
                  <p className="font-medium text-muted-800 dark:text-muted-100">
                    +15.3%
                  </p>
                </div>
                <div className="text-center font-sans md:text-start">
                  <span className="block text-xs uppercase text-muted-400">
                    Lowest rate
                  </span>
                  <p className="font-medium text-muted-800 dark:text-muted-100">
                    +2.4%
                  </p>
                </div>
                <div className="text-center font-sans md:text-start">
                  <span className="block text-xs uppercase text-muted-400">
                    Highest rate
                  </span>
                  <p className="font-medium text-muted-800 dark:text-muted-100">
                    +19.8%
                  </p>
                </div>
              </div>
              <div className="-ms-4">
                <FinanceBarChart />
              </div>
            </Card>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-5 ltablet:col-span-5">
            <ListWidget title="Companies">
              <ListWidgetItem
                title="Okano"
                text="Osaka, Japan"
                avatar="/img/icons/logos/okano.svg"
                href="#"
              />
              <ListWidgetItem
                title="Nitro Inc."
                text="Tokyo, Japan"
                avatar="/img/icons/logos/nitro.svg"
                href="#"
              />
              <ListWidgetItem
                title="Slicer"
                text="Los Angeles, CA"
                avatar="/img/icons/logos/slicer.svg"
                href="#"
              />
              <ListWidgetItem
                title="Flashlite"
                text="Berline, Germany"
                avatar="/img/icons/logos/flashlite.svg"
                href="#"
              />
              <ListWidgetItem
                title="Spiral"
                text="Melbourne, Australia"
                avatar="/img/icons/logos/spiral.svg"
                href="#"
              />
            </ListWidget>
          </div>

          <div className="col-span-12 lg:col-span-5 ltablet:col-span-5">
            <Card color="contrast" className="flex h-full flex-col p-6">
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Statistics
              </h3>
              <p className="mb-6 font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. At ille
                pellit, qui permulcet sensum voluptate. Venit ad extremum; Quod
                autem satis est, eo quicquid accessit, nimium est.
              </p>
              <div className="mt-auto pb-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative">
                      <ProgressCircle
                        size={110}
                        value={89}
                        thickness={2}
                        classNames="text-primary-500"
                      />
                      <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                        89%
                      </span>
                    </div>
                    <div className="font-sans">
                      <p className="font-medium text-muted-800 dark:text-muted-100">
                        Integrity
                      </p>
                      <p className="text-xs text-muted-400">
                        Refers to fund integrity
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="relative">
                      <ProgressCircle
                        size={110}
                        value={23}
                        thickness={2}
                        classNames="text-danger-500"
                      />
                      <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                        23%
                      </span>
                    </div>
                    <div className="font-sans">
                      <p className="font-medium text-muted-800 dark:text-muted-100">
                        Threats
                      </p>
                      <p className="text-xs text-muted-400">
                        Refers to evaluated risks
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="relative">
                      <ProgressCircle
                        size={110}
                        value={97}
                        thickness={2}
                        classNames="text-success-500"
                      />
                      <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                        97%
                      </span>
                    </div>
                    <div className="font-sans">
                      <p className="font-medium text-muted-800 dark:text-muted-100">
                        Health
                      </p>
                      <p className="text-xs text-muted-400">
                        Refers to market health
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="relative">
                      <ProgressCircle
                        size={110}
                        value={65}
                        thickness={2}
                        classNames="text-yellow-400"
                      />
                      <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                        65%
                      </span>
                    </div>
                    <div className="font-sans">
                      <p className="font-medium text-muted-800 dark:text-muted-100">
                        Stability
                      </p>
                      <p className="text-xs text-muted-400">
                        Refers to market stability
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
            <TransactionsTable />
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default FinanceDashboard;
