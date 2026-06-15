import React, { useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import ProgressCircle from '@/components/elements/base/progress/ProgressCircle';

import TransactionsTable from '@/components/widgets/TransactionsTable';

import CustomChart from '@/components/pages/accounting/CustomChart';

const AccountingDashboard = () => {
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const bars = [
      ...Array.from(document.querySelectorAll('.animated-bar')),
    ] as HTMLDivElement[];

    timerRef.current = setTimeout(() => {
      bars.forEach((bar, i) => {
        const height = parseInt(bar.getAttribute('data-value') ?? '0');
        if (!Number.isNaN(height)) {
          bar.style.height = height + '%';
        }
      });
    }, 1200);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <Layout title="Accounting Dashboard" color="muted">
      <main id="accounting-dashboard">
        <Card
          shape="smooth"
          color="contrast"
          className="mb-6 flex flex-col p-8 md:flex-row"
        >
          <div className="border-muted-200 dark:border-muted-800 md:flex-grow-[2] md:border-r md:pe-8">
            <div className="flex items-baseline justify-between">
              <h2 className="font-sans text-3xl font-semibold text-muted-800 before:relative before:-top-[5px] before:text-[70%] before:content-['$'] dark:text-muted-100">
                1,263.78
              </h2>
              <span className="text-sm font-medium text-muted-800 dark:text-muted-100">
                Oct 22, 2019
              </span>
            </div>
            <div className="pb-6 pt-4">
              <p className="max-w-sm text-sm text-muted-400">
                Hello Anthony, it&lsquo;s nice to see you again on your
                dashboard. You currently have 3 new invoices to review and 4
                invoices to approve. Here is your team&lsquo;s latest activity.
              </p>
            </div>
            <div className="relative font-sans">
              <div className="flex items-center border-t border-muted-200 py-3 dark:border-muted-800">
                <div className="me-10 text-sm text-muted-400">Oct 02</div>
                <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  Mobile Invoice
                </div>
                <div className="text-primary ms-auto text-sm font-semibold">
                  -<span className="before:content-['$']">78.56</span>
                </div>
              </div>
              <div className="flex items-center border-t border-muted-200 py-3 dark:border-muted-800">
                <div className="me-10 text-sm text-muted-400">Sep 29</div>
                <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  Bank Transfer
                </div>
                <div className="ms-auto text-sm font-semibold text-muted-500">
                  +<span className="before:content-['$']">978.79</span>
                </div>
              </div>
              <div className="flex items-center border-t border-muted-200 py-3 dark:border-muted-800">
                <div className="me-10 text-sm text-muted-400">Sep 17</div>
                <div className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  Bank Transfer
                </div>
                <div className="ms-auto text-sm font-semibold text-muted-500">
                  +<span className="before:content-['$']">345.21</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between md:min-w-[35%] md:ps-8">
            <div className="flex items-baseline justify-between pb-6 pt-6 md:pt-0">
              <h3 className="font-sans text-base font-semibold text-muted-800 dark:text-muted-100">
                Summary
              </h3>
            </div>
            <div className="mt-10 flex items-end justify-between md:flex-grow-[2]">
              <CustomChart label="Sun" value={58} order={1} />
              <CustomChart label="Mon" value={92} order={2} />
              <CustomChart label="Tue" value={46} order={3} />
              <CustomChart label="Wed" value={67} order={4} />
              <CustomChart label="Thu" value={75} order={5} />
              <CustomChart label="Fri" value={83} order={6} />
              <CustomChart label="Sat" value={34} order={7} />
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-8 lg:flex-row">
          <Card
            shape="smooth"
            color="contrast"
            className="flex flex-col items-center justify-between p-8 md:flex-row lg:flex-grow-[2]"
          >
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-[1.4px] border-muted-200 after:absolute after:start-[calc(50%-12px)] after:top-[calc(50%-12px)] after:z-0 after:h-6 after:w-6 after:origin-center after:animate-[wave_1.6s_infinite] after:rounded-full after:bg-primary-500 after:duration-200 after:content-[''] dark:border-muted-800">
              <div className="relative z-[1] flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] border-muted-200 dark:border-muted-800">
                <div className="icon-wrap relative z-[1] flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-800">
                  <Icon
                    icon="ph:chat-circle-duotone"
                    className="h-5 w-5 text-primary-400"
                  />
                </div>
              </div>
            </div>

            <div className="flex min-w-[200px] flex-col items-center gap-2 border-muted-200 py-4 dark:border-muted-800 md:flex-row md:border-r md:py-0">
              <Avatar
                size="sm"
                className="md:ms-2"
                src="/img/avatars/24.svg"
                alt=""
              />
              <div className="font-sans md:ms-1">
                <span className="block text-center text-sm font-semibold leading-tight text-muted-800 dark:text-muted-100 md:text-start">
                  Anna Lopez
                </span>
                <span className="block text-center text-xs leading-tight text-muted-400 md:text-start">
                  sent a message
                </span>
              </div>
            </div>

            <div className="ps-8">
              <p className="text-center text-sm text-muted-400 md:text-start">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cur
                deinde Metrodori liberos commendas...
              </p>
            </div>
          </Card>
          <Card
            shape="smooth"
            color="contrast"
            className="flex w-full flex-col justify-between p-4 lg:max-w-[30%] lg:flex-grow"
          >
            <div className="header flex items-center justify-between">
              <h3 className="font-sans text-xs uppercase text-muted-400">
                Incoming
              </h3>
              <button
                type="button"
                className="cursor-pointer rounded-full bg-primary-500 px-3 py-1 text-sm text-white transition-all duration-300 hover:opacity-80"
              >
                View All
              </button>
            </div>
            <div className="card-inner">
              <p className="text-2xl font-semibold text-muted-800 before:relative before:-top-[5px] before:text-[70%] before:content-['$'] dark:text-muted-100">
                2,459.12
              </p>
              <p className="font-sans text-xs text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quid de
                Platone aut de Democrito loquar
              </p>
            </div>
          </Card>
        </div>

        <div className="mt-6 grid grid-cols-12 gap-6">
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

        <div className="section-title flex items-center gap-2 pb-5 pt-[30px]">
          <Icon
            height={22}
            width={22}
            icon="ph:activity-light"
            className="text-muted-400"
          />
          <h3 className="font-sans text-sm font-medium uppercase tracking-wide text-muted-400">
            Activity
          </h3>

          <DropdownAction orientation="end" className="ms-auto">
            <ActionItem
              icon="ph:heartbeat-duotone"
              text="All Activity"
              subtext="See all activity"
            />
            <ActionItem
              icon="ph:calendar-blank-duotone"
              text="This week"
              subtext="view last week activity"
            />
            <ActionItem
              icon="ph:users-three-duotone"
              text="By Team"
              subtext="View team based activity"
            />
          </DropdownAction>
        </div>

        <div className="flex flex-col gap-6">
          <Card
            shape="smooth"
            color="contrast"
            className="relative flex flex-col items-center p-8 md:flex-row"
          >
            <div className="flex flex-col items-center gap-3 md:flex-row">
              <div className="flex items-center">
                <Avatar size="sm" overlaps src="/img/avatars/25.svg" alt="" />
                <Avatar
                  size="sm"
                  overlaps
                  text="J"
                  className="!bg-warning-100 !text-base !text-warning-500 dark:!bg-warning-600 dark:!text-white"
                />
              </div>
              <div className="my-2 md:my-0">
                <span className="block text-center font-sans text-sm font-light leading-snug text-muted-800 dark:text-muted-100 md:text-start">
                  Melany and Janet
                </span>
                <span className="block text-center text-xs leading-tight text-muted-400 md:text-start">
                  approved invoice #INV-7894
                </span>
              </div>
            </div>
            <div className="flex items-center md:ms-auto">
              <div className="md:me-8">
                <span className="block text-center text-xs font-medium uppercase leading-tight text-muted-400 md:text-start">
                  Amount
                </span>
                <span className="block text-center text-lg font-medium leading-tight text-muted-800 before:relative before:-top-[5px] before:text-[70%] before:content-['$'] dark:text-muted-100 md:text-start">
                  768.49
                </span>
              </div>
              <div className="group/file me-7 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-transparent bg-transparent outline-none transition-all duration-300 hover:bg-muted-100 hover:shadow-lg hover:shadow-muted-300/30 dark:hover:bg-muted-800 dark:hover:shadow-muted-800/20 md:flex">
                <Icon
                  height={22}
                  width={22}
                  icon="ph:note-duotone"
                  className="text-primary-500 group-hover/file:text-muted-800 dark:group-hover/file:text-muted-100"
                />
              </div>

              <div className="!absolute !end-[.625rem] !top-[.625rem] md:!static">
                <DropdownAction orientation="end">
                  <ActionItem
                    icon="ph:note-duotone"
                    text="View Documents"
                    subtext="View all related documents"
                  />
                  <ActionItem
                    icon="ph:check-circle-duotone"
                    text="Task Details"
                    subtext="View task details"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Remove"
                    subtext="Remove item from feed"
                  />
                </DropdownAction>
              </div>
            </div>
          </Card>
          <Card
            shape="smooth"
            color="contrast"
            className="relative flex flex-col items-center p-8 md:flex-row"
          >
            <div className="flex flex-col items-center gap-3 md:flex-row">
              <div className="flex items-center">
                <Avatar
                  size="sm"
                  overlaps
                  text="P"
                  className="!bg-success-100 !text-base !text-success-500 dark:!bg-success-600 dark:!text-white"
                />
                <Avatar
                  size="sm"
                  overlaps
                  text="K"
                  className="!bg-info-100 !text-base !text-info-500 dark:!bg-info-600 dark:!text-white"
                />
              </div>
              <div className="my-2 md:my-0">
                <span className="block text-center font-sans text-sm font-light leading-snug text-muted-800 dark:text-muted-100 md:text-start">
                  Paul and Kristie
                </span>
                <span className="block text-center text-xs leading-tight text-muted-400 md:text-start">
                  approved invoice #INV-7899
                </span>
              </div>
            </div>
            <div className="flex items-center md:ms-auto">
              <div className="md:me-8">
                <span className="block text-center text-xs font-medium uppercase leading-tight text-muted-400 md:text-start">
                  Amount
                </span>
                <span className="block text-center text-lg font-medium leading-tight text-muted-800 before:relative before:-top-[5px] before:text-[70%] before:content-['$'] dark:text-muted-100 md:text-start">
                  259.12
                </span>
              </div>
              <div className="group/file me-7 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-transparent bg-transparent outline-none transition-all duration-300 hover:bg-muted-100 hover:shadow-lg hover:shadow-muted-300/30 dark:hover:bg-muted-800 dark:hover:shadow-muted-800/20 md:flex">
                <Icon
                  height={22}
                  width={22}
                  icon="ph:note-duotone"
                  className="text-primary-500 group-hover/file:text-muted-800 dark:group-hover/file:text-muted-100"
                />
              </div>

              <div className="!absolute !end-[.625rem] !top-[.625rem] md:!static">
                <DropdownAction orientation="end">
                  <ActionItem
                    icon="ph:note-duotone"
                    text="View Documents"
                    subtext="View all related documents"
                  />
                  <ActionItem
                    icon="ph:check-circle-duotone"
                    text="Task Details"
                    subtext="View task details"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Remove"
                    subtext="Remove item from feed"
                  />
                </DropdownAction>
              </div>
            </div>
          </Card>
          <Card
            shape="smooth"
            color="contrast"
            className="relative flex flex-col items-center p-8 md:flex-row"
          >
            <div className="flex flex-col items-center gap-3 md:flex-row">
              <div className="flex items-center">
                <Avatar size="sm" overlaps src="/img/avatars/10.svg" alt="" />
                <Avatar
                  size="sm"
                  overlaps
                  text="S"
                  className="!bg-danger-100 !text-base !text-danger-500 dark:!bg-danger-600 dark:!text-white"
                />
                <Avatar size="sm" overlaps src="/img/avatars/16.svg" alt="" />
              </div>
              <div className="my-2 md:my-0">
                <span className="block text-center font-sans text-sm font-light leading-snug text-muted-800 dark:text-muted-100 md:text-start">
                  Alex, Sheryl and Adam
                </span>
                <span className="block text-center text-xs leading-tight text-muted-400 md:text-start">
                  approved invoice #INV-7899
                </span>
              </div>
            </div>
            <div className="flex items-center md:ms-auto">
              <div className="md:me-8">
                <span className="block text-center text-xs font-medium uppercase leading-tight text-muted-400 md:text-start">
                  Amount
                </span>
                <span className="block text-center text-lg font-medium leading-tight text-muted-800 before:relative before:-top-[5px] before:text-[70%] before:content-['$'] dark:text-muted-100 md:text-start">
                  1042.49
                </span>
              </div>
              <div className="group/file me-7 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-transparent bg-transparent outline-none transition-all duration-300 hover:bg-muted-100 hover:shadow-lg hover:shadow-muted-300/30 dark:hover:bg-muted-800 dark:hover:shadow-muted-800/20 md:flex">
                <Icon
                  height={22}
                  width={22}
                  icon="ph:note-duotone"
                  className="text-primary-500 group-hover/file:text-muted-800 dark:group-hover/file:text-muted-100"
                />
              </div>

              <div className="!absolute !end-[.625rem] !top-[.625rem] md:!static">
                <DropdownAction orientation="end">
                  <ActionItem
                    icon="ph:note-duotone"
                    text="View Documents"
                    subtext="View all related documents"
                  />
                  <ActionItem
                    icon="ph:check-circle-duotone"
                    text="Task Details"
                    subtext="View task details"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Remove"
                    subtext="Remove item from feed"
                  />
                </DropdownAction>
              </div>
            </div>
          </Card>
          <Card
            shape="smooth"
            color="contrast"
            className="relative flex flex-col items-center p-8 md:flex-row"
          >
            <div className="flex flex-col items-center gap-3 md:flex-row">
              <div className="flex items-center">
                <Avatar size="sm" overlaps src="/img/avatars/12.svg" alt="" />
                <Avatar size="sm" overlaps src="/img/avatars/20.svg" alt="" />
                <Avatar size="sm" overlaps src="/img/avatars/9.svg" alt="" />
                <Avatar size="sm" overlaps text="+2" />
              </div>
              <div className="my-2 md:my-0">
                <span className="block text-center font-sans text-sm font-light leading-snug text-muted-800 dark:text-muted-100 md:text-start">
                  Tommy, Sally and Christina
                </span>
                <span className="block text-center text-xs leading-tight text-muted-400 md:text-start">
                  approved invoice #INV-7815
                </span>
              </div>
            </div>
            <div className="flex items-center md:ms-auto">
              <div className="md:me-8">
                <span className="block text-center text-xs font-medium uppercase leading-tight text-muted-400 md:text-start">
                  Amount
                </span>
                <span className="block text-center text-lg font-medium leading-tight text-muted-800 before:relative before:-top-[5px] before:text-[70%] before:content-['$'] dark:text-muted-100 md:text-start">
                  3269.99
                </span>
              </div>
              <div className="group/file me-7 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-transparent bg-transparent outline-none transition-all duration-300 hover:bg-muted-100 hover:shadow-lg hover:shadow-muted-300/30 dark:hover:bg-muted-800 dark:hover:shadow-muted-800/20 md:flex">
                <Icon
                  height={22}
                  width={22}
                  icon="ph:note-duotone"
                  className="text-primary-500 group-hover/file:text-muted-800 dark:group-hover/file:text-muted-100"
                />
              </div>

              <div className="!absolute !end-[.625rem] !top-[.625rem] md:!static">
                <DropdownAction orientation="end">
                  <ActionItem
                    icon="ph:note-duotone"
                    text="View Documents"
                    subtext="View all related documents"
                  />
                  <ActionItem
                    icon="ph:check-circle-duotone"
                    text="Task Details"
                    subtext="View task details"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Remove"
                    subtext="Remove item from feed"
                  />
                </DropdownAction>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </Layout>
  );
};

export default AccountingDashboard;
