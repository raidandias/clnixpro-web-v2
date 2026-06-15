import React from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';

import BestSellersTable from '@/components/widgets/BestSellersTable';
import TopSellersTable from '@/components/widgets/TopSellersTable';
import RecentOrdersTable from '@/components/widgets/RecentOrdersTable';

import SalesComboChart from '@/components/charts/sales/SalesComboChart';

const SalesDashboard = () => {
  return (
    <Layout title="Sales Dashboard" color="muted">
      <main id="sales-dashboard" className="flex w-full flex-col gap-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="group relative p-4 font-sans">
              <div className="mask mask-hexed absolute -start-5 -top-4 flex h-16 w-16 items-center justify-center bg-muted-200 transition-colors duration-300 group-hover:bg-yellow-400 dark:bg-muted-900 dark:group-hover:bg-yellow-400">
                <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                  <Icon
                    icon="ph:coins-duotone"
                    className="h-6 w-6 text-yellow-400"
                  />
                </div>
              </div>
              <div className="mb-3 ps-10">
                <span className="block text-xs font-medium uppercase text-muted-500">
                  Earnings
                </span>
                <span className="block text-xs text-muted-400">
                  This week&lsquo;s earnings
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="block ps-10 text-2xl font-medium text-muted-800 dark:text-muted-100">
                  $8,367
                </span>
                <Tag color="success" variant="pastel" shape="full">
                  +5.3%
                </Tag>
              </div>
            </Card>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="group relative p-4 font-sans">
              <div className="mask mask-hexed absolute -start-5 -top-4 flex h-16 w-16 items-center justify-center bg-muted-200 transition-colors duration-300 group-hover:bg-info-500 dark:bg-muted-900 dark:group-hover:bg-info-500">
                <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                  <Icon
                    icon="ph:wallet-duotone"
                    className="h-6 w-6 text-info-500"
                  />
                </div>
              </div>
              <div className="mb-3 ps-10">
                <span className="block text-xs font-medium uppercase text-muted-500">
                  Balance
                </span>
                <span className="block text-xs text-muted-400">
                  Your current balance
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="block ps-10 text-2xl font-medium text-muted-800 dark:text-muted-100">
                  $43,683
                </span>
                <Tag color="success" variant="pastel" shape="full">
                  +2.7%
                </Tag>
              </div>
            </Card>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="group relative p-4 font-sans">
              <div className="mask mask-hexed absolute -start-5 -top-4 flex h-16 w-16 items-center justify-center bg-muted-200 transition-colors duration-300 group-hover:bg-success-500 dark:bg-muted-900 dark:group-hover:bg-success-500">
                <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                  <Icon
                    icon="ph:shopping-cart-duotone"
                    className="h-6 w-6 text-success-500"
                  />
                </div>
              </div>
              <div className="mb-3 ps-10">
                <span className="block text-xs font-medium uppercase text-muted-500">
                  Orders
                </span>
                <span className="block text-xs text-muted-400">
                  Orders this month
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="block ps-10 text-2xl font-medium text-muted-800 dark:text-muted-100">
                  1,328
                </span>
                <Tag color="danger" variant="pastel" shape="full">
                  -1.4%
                </Tag>
              </div>
            </Card>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3 ltablet:col-span-3">
            <Card color="contrast" className="group relative p-4 font-sans">
              <div className="mask mask-hexed absolute -start-5 -top-4 flex h-16 w-16 items-center justify-center bg-muted-200 transition-colors duration-300 group-hover:bg-primary-500 dark:bg-muted-900 dark:group-hover:bg-primary-500">
                <div className="mask mask-hexed relative flex h-16 w-16 scale-95 items-center justify-center bg-white dark:bg-muted-950">
                  <Icon
                    icon="ph:users-duotone"
                    className="h-6 w-6 text-primary-500"
                  />
                </div>
              </div>
              <div className="mb-3 ps-10">
                <span className="block text-xs font-medium uppercase text-muted-500">
                  Customers
                </span>
                <span className="block text-xs text-muted-400">
                  All your customers
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="block ps-10 text-2xl font-medium text-muted-800 dark:text-muted-100">
                  21,279
                </span>
                <Tag color="success" variant="pastel" shape="full">
                  +6.7%
                </Tag>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <Card color="contrast" className="flex h-full flex-col p-6">
              <div className="mb-6 flex flex-col justify-between gap-y-4 lg:flex-row lg:items-center ltablet:flex-row ltablet:items-center">
                <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                  Sales Overview
                </h3>
                <div className="flex items-center gap-2 pe-4 lg:justify-end ltablet:justify-end">
                  <Button size="sm">
                    <span className="text-xs">1W</span>
                  </Button>
                  <Button size="sm">
                    <span className="text-xs">1M</span>
                  </Button>
                  <Button size="sm">
                    <span className="text-xs">6M</span>
                  </Button>
                  <Button size="sm" color="primary">
                    <span className="text-xs">1Y</span>
                  </Button>
                </div>
              </div>

              <div className="-ms-4">
                <SalesComboChart />
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <Card color="contrast" className="group flex h-full flex-col p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                  Sales Killer
                </h3>
                <p className="font-sans font-medium text-primary-500">
                  3.7k Sales
                </p>
              </div>
              <div className="relative mb-6 flex h-48 items-center justify-center">
                <Image
                  src="/img/illustrations/products/shoe-1.svg"
                  className="relative -start-8 z-[1] w-60 -rotate-[26deg] scale-x-[-1]"
                  height={250}
                  width={250}
                  alt=""
                />
                <div className="absolute start-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 transition-transform duration-300 group-hover:scale-150"></div>
              </div>
              <div className="font-sans">
                <h3 className="text-lg font-medium text-muted-800 dark:text-muted-100">
                  Aurora 5 Sneakers Mark II
                </h3>
                <div className="my-4">
                  <p className="text-sm text-muted-500 dark:text-muted-400">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Summum ením bonum exposuit vacuitatem doloris; At hoc in eo
                    M.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar
                      src="/img/icons/logos/nitro.svg"
                      alt="Nitro"
                      size="xxs"
                    />
                    <span className="text-xs text-muted-400">
                      by <a href="#">Nitro Inc</a>
                    </span>
                  </div>
                  <div>
                    <span className="text-xl font-medium text-muted-800 dark:text-muted-100">
                      $125.49
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <BestSellersTable />
          </div>

          <div className="col-span-12 lg:col-span-5">
            <TopSellersTable />
          </div>

          <div className="col-span-12">
            <RecentOrdersTable />
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default SalesDashboard;
