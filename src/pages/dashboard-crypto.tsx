import React, { useState } from 'react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import IconBox from '@/components/elements/base/iconbox/IconBox';

import CurrencyMarquee from '@/components/widgets/CurrencyMarquee';
import CurrencyPortofolioTable from '@/components/widgets/CurrencyPortfolioTable';
import WalletActivitiesTable from '@/components/widgets/WalletActivitiesTable';
import ListWidget from '@/components/widgets/ListWidget';
import ListWidgetItem from '@/components/widgets/ListWidgetItem';

import CryptoAreaChart from '@/components/charts/crypto/CryptoAreaChart';

const CryptoDashboard = () => {
  const [activeTab, setActiveTab] = useState('bitcoin');
  return (
    <Layout title="Crypto Dashboard" color="muted">
      <main id="crypto-dashboard" className="flex w-full flex-col gap-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12">
            <Card
              shape="smooth"
              color="contrast"
              className="p-6 font-sans md:p-8"
            >
              <div className="mb-6 flex flex-col items-start justify-between gap-y-6 lg:flex-row lg:items-center ltablet:flex-row ltablet:items-center">
                <div className="flex w-full gap-4 overflow-x-auto border-b border-muted-200 dark:border-muted-800 md:w-auto">
                  <button
                    type="button"
                    className={`shrink-0 border-b-2 px-6 pb-4 text-sm transition-colors duration-300
                      ${
                        activeTab === 'bitcoin'
                          ? 'border-primary-500 text-primary-500'
                          : 'border-transparent text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-500'
                      }
                    `}
                    onClick={() => setActiveTab('bitcoin')}
                  >
                    <span>Bitcoin</span>
                  </button>
                  <button
                    type="button"
                    className={`shrink-0 border-b-2 px-6 pb-4 text-sm transition-colors duration-300
                      ${
                        activeTab === 'bitcoin-cash'
                          ? 'border-primary-500 text-primary-500'
                          : 'border-transparent text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-500'
                      }
                    `}
                    onClick={() => setActiveTab('bitcoin-cash')}
                  >
                    <span>Bitcoin cash</span>
                  </button>
                  <button
                    type="button"
                    className={`shrink-0 border-b-2 px-6 pb-4 text-sm transition-colors duration-300
                      ${
                        activeTab === 'ethereum'
                          ? 'border-primary-500 text-primary-500'
                          : 'border-transparent text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-500'
                      }
                    `}
                    onClick={() => setActiveTab('ethereum')}
                  >
                    <span>Ethereum</span>
                  </button>
                  <button
                    type="button"
                    className={`shrink-0 border-b-2 px-6 pb-4 text-sm transition-colors duration-300
                      ${
                        activeTab === 'litecoin'
                          ? 'border-primary-500 text-primary-500'
                          : 'border-transparent text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-500'
                      }
                    `}
                    onClick={() => setActiveTab('litecoin')}
                  >
                    <span>Litecoin</span>
                  </button>
                </div>
                <div className="flex items-center justify-end gap-2 pe-4">
                  <Button size="sm" color="primary">
                    <span className="text-xs">1W</span>
                  </Button>
                  <Button size="sm">
                    <span className="text-xs">1M</span>
                  </Button>
                  <Button size="sm">
                    <span className="text-xs">6M</span>
                  </Button>
                  <Button size="sm">
                    <span className="text-xs">1Y</span>
                  </Button>
                </div>
              </div>
              <div className="my-8 flex flex-col gap-y-6 divide-muted-200 dark:divide-muted-800 md:flex-row md:divide-x">
                <div className="flex grow justify-start md:justify-center">
                  <div className="flex flex-col gap-1 text-start md:text-center">
                    <p className="text-3xl font-medium text-muted-800 dark:text-muted-100">
                      $3,398.53
                    </p>
                    <span className="block text-xs uppercase text-muted-400">
                      Bitcoin Price
                    </span>
                  </div>
                </div>
                <div className="flex grow justify-start md:justify-center">
                  <div className="flex flex-col gap-1 text-start md:text-center">
                    <p className="text-3xl font-medium text-muted-800 dark:text-muted-100">
                      $3,398.53
                    </p>
                    <span className="block text-xs uppercase text-muted-400">
                      Since last week
                    </span>
                  </div>
                </div>
                <div className="flex grow justify-start md:justify-center">
                  <div className="flex flex-col gap-1 text-start md:text-center">
                    <p className="text-3xl font-medium text-muted-800 dark:text-muted-100">
                      -11.4%
                    </p>
                    <span className="block text-xs uppercase text-muted-400">
                      Since last month
                    </span>
                  </div>
                </div>
              </div>
              <div className="-ms-4">
                <CryptoAreaChart />
              </div>
            </Card>
          </div>

          <div className="col-span-12">
            <CurrencyMarquee />
          </div>

          <div className="col-span-12 lg:col-span-6">
            <CurrencyPortofolioTable />
          </div>

          <div className="col-span-12 lg:col-span-6">
            <WalletActivitiesTable />
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <ListWidget title="Top Currencies">
              <ListWidgetItem
                href="#"
                title="Ethereum"
                text="4.2k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:eth"
                    size="sm"
                    variant="pastel"
                    color="primary"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Request Network"
                text="3.1k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:req"
                    size="sm"
                    variant="pastel"
                    color="success"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Dash"
                text="2.7k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:dash"
                    size="sm"
                    variant="pastel"
                    color="info"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Bitcoin"
                text="2.3k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:btc"
                    size="sm"
                    variant="pastel"
                    color="warning"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Avax"
                text="1.1k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:avax"
                    size="sm"
                    variant="pastel"
                    color="danger"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="LTC"
                text="1k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:ltc"
                    size="sm"
                    variant="pastel"
                    color="default"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Huobi token"
                text="0.8k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:ht"
                    size="sm"
                    variant="pastel"
                    color="default"
                  />
                }
              />
            </ListWidget>
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <Card color="contrast" className="space-y-5 p-6 font-sans">
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Messages
              </h3>
              <div className="flex">
                <div className="me-4 flex flex-col">
                  <div className="relative mb-3">
                    <Avatar src="/img/avatars/15.svg" size="xs" />
                  </div>
                  <div className="relative flex flex-grow justify-center">
                    <span className="absolute h-full w-0.5 rounded-full bg-muted-200 dark:bg-muted-800"></span>
                  </div>
                </div>
                <div className="flex-grow">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                          Josh Meyers
                        </div>
                        <div className="text-xs text-muted-400">
                          Oct 23, 2020 at 3:19pm
                        </div>
                      </div>
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:pencil-duotone"
                          text="Edit"
                          subtext="Edit this comment"
                        />
                        <ActionItem
                          icon="ph:bell-simple-duotone"
                          text="Subscribe"
                          subtext="Subscribe to this feed"
                        />

                        <ActionItem
                          icon="ph:warning-duotone"
                          text="Report"
                          subtext="Report this comment"
                        />
                      </DropdownAction>
                    </div>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                      At molestias aliquam, vel veritatis, et nostrum explicabo
                      beatae provident ipsa nemo qui, est nesciunt itaque?
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex">
                <div className="me-4 flex flex-col">
                  <div className="relative mb-3">
                    <Avatar src="/img/avatars/10.svg" size="xs" />
                  </div>
                  <div className="relative flex flex-grow justify-center">
                    <span className="absolute h-full w-0.5 rounded-full bg-muted-200 dark:bg-muted-800"></span>
                  </div>
                </div>
                <div className="flex-grow">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                          Kendra Wilson
                        </div>
                        <div className="text-xs text-muted-400">
                          Oct 23, 2020 at 4:12pm
                        </div>
                      </div>
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:pencil-duotone"
                          text="Edit"
                          subtext="Edit this comment"
                        />
                        <ActionItem
                          icon="ph:bell-simple-duotone"
                          text="Subscribe"
                          subtext="Subscribe to this feed"
                        />

                        <ActionItem
                          icon="ph:warning-duotone"
                          text="Report"
                          subtext="Report this comment"
                        />
                      </DropdownAction>
                    </div>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                      At molestias aliquam, vel veritatis, et nostrum explicabo
                      beatae provident ipsa nemo qui.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex">
                <div className="me-4 flex flex-col">
                  <div className="relative mb-3">
                    <Avatar src="/img/avatars/24.svg" size="xs" />
                  </div>
                  <div className="relative flex flex-grow justify-center">
                    <span className="absolute h-full w-0.5 rounded-full bg-muted-200 dark:bg-muted-800"></span>
                  </div>
                </div>
                <div className="flex-grow">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                          Anna Lopez
                        </div>
                        <div className="text-xs text-muted-400">
                          Oct 23, 2020 at 6:31pm
                        </div>
                      </div>
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:pencil-duotone"
                          text="Edit"
                          subtext="Edit this comment"
                        />
                        <ActionItem
                          icon="ph:bell-simple-duotone"
                          text="Subscribe"
                          subtext="Subscribe to this feed"
                        />

                        <ActionItem
                          icon="ph:warning-duotone"
                          text="Report"
                          subtext="Report this comment"
                        />
                      </DropdownAction>
                    </div>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                      At molestias aliquam, vel veritatis, et nostrum explicabo
                      beatae provident ipsa nemo qui, est nesciunt itaque?
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <ListWidget title="Top Exchanges">
              <ListWidgetItem
                href="#"
                title="Binance"
                text="25.8k transactions"
                avatar={
                  <IconBox
                    icon="simple-icons:binance"
                    size="sm"
                    variant="pastel"
                    color="warning"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Coinbase"
                text="22.7k transactions"
                avatar={
                  <IconBox
                    icon="tabler:brand-coinbase"
                    size="sm"
                    variant="pastel"
                    color="primary"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Etoro"
                text="21.3k transactions"
                avatar={
                  <IconBox
                    icon="arcticons:etoro"
                    size="sm"
                    variant="pastel"
                    color="success"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Huobi"
                text="18.6k transactions"
                avatar={
                  <IconBox
                    icon="cryptocurrency:ht"
                    size="sm"
                    variant="pastel"
                    color="danger"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Kraken"
                text="16.3k transactions"
                avatar={
                  <IconBox
                    icon="arcticons:kraken"
                    size="sm"
                    variant="pastel"
                    color="info"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Robinhood"
                text="11.7k transactions"
                avatar={
                  <IconBox
                    icon="arcticons:robinhood"
                    size="sm"
                    variant="pastel"
                    color="primary"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Viacoin"
                text="8.3k transactions"
                avatar={
                  <IconBox
                    icon="fa6-brands:viacoin"
                    size="sm"
                    variant="pastel"
                    color="warning"
                  />
                }
              />
            </ListWidget>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default CryptoDashboard;
