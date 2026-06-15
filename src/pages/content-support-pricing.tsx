import React, { useState } from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';

const SupportCenter = () => {
  const [expanded, setExpanded] = useState(false);

  function toggleTextarea() {
    setExpanded((state) => !state);
  }

  return (
    <Layout title="Pricing Plans" color="muted">
      <main id="pricing-wrapper">
        <div className="flex justify-center pb-12 pt-6">
          <div className="mx-auto w-full space-y-3">
            <div className="space-y-2 text-center font-sans">
              <h2 className="text-4xl font-normal text-muted-800 dark:text-muted-100">
                Pricing Plans
              </h2>
              <p className="mx-auto max-w-lg text-sm text-muted-500 dark:text-muted-400">
                Comprehensive pricing options for teams of all sizes. Switch
                from one plan to another anytime without any additional fees.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="mx-auto max-w-full rounded font-sans md:max-w-6xl">
            <thead className="sticky top-0 block">
              <tr className="flex text-start">
                <th
                  scope="row"
                  className="hidden w-1/4 rounded-tl border border-e-0 border-muted-300 bg-muted-100 p-4 dark:border-muted-800 dark:bg-muted-950 sm:block"
                ></th>
                <th
                  scope="col"
                  className="w-1/3 border border-e-0 border-muted-300 bg-white p-4 font-normal dark:border-muted-800 dark:bg-muted-950 sm:w-1/4"
                >
                  <h4 className="mb-1 font-medium text-muted-800 dark:text-muted-100">
                    Basic
                  </h4>
                  <p className="hidden text-xs text-muted-400 sm:block">
                    Private QA for teams
                  </p>
                </th>
                <th
                  scope="col"
                  className="w-1/3 border border-e-0 border-muted-300 bg-white p-4 font-normal dark:border-muted-800 dark:bg-muted-950 sm:w-1/4"
                >
                  <h4 className="mb-1 font-medium text-muted-800 dark:text-muted-100">
                    Business
                  </h4>
                  <p className="hidden text-xs text-muted-400 sm:block">
                    Private Q&A with secure single sign-on and premium features.
                  </p>
                </th>
                <th
                  scope="col"
                  className="w-1/3 rounded-tr border border-muted-300 bg-white p-4 font-normal dark:border-muted-800 dark:bg-muted-950 sm:w-1/4"
                >
                  <h4 className="mb-1 font-medium text-muted-800 dark:text-muted-100">
                    Enterprise
                  </h4>
                  <p className="hidden text-xs text-muted-400 sm:block">
                    Standalone QA community, enhanced security and flexible
                    hosting.
                  </p>
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="flex text-start">
                <th
                  scope="row"
                  className="hidden w-1/4 border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 dark:border-muted-800 dark:bg-muted-950 sm:block"
                ></th>
                <th
                  scope="col"
                  className="flex w-1/3 flex-col border border-e-0 border-t-0 border-muted-300 p-4 text-start dark:border-muted-800 sm:w-1/4"
                >
                  <div className="sm:no-wrap mb-4 flex flex-wrap items-center justify-center sm:justify-start">
                    <p className="text-3xl font-medium text-muted-800 dark:text-muted-100">
                      $5
                    </p>
                    <div className="ms-2 text-xs font-normal text-muted-500 dark:text-muted-400">
                      <p>Per user/ month</p>
                      <p>billed anually</p>
                    </div>
                  </div>
                  <ul className="mb-6 hidden space-y-2 text-sm font-normal text-muted-800 dark:text-muted-100 sm:block lg:ps-4 ltablet:ps-4">
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>Free 14 day trial</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>A single team hosted on xpulse.io</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>Unlimited private questions and answers</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>Searchable archive</span>
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <Button className="w-full font-normal">Switch Plan</Button>
                  </div>
                </th>
                <th
                  scope="col"
                  className="flex w-1/3 flex-col border border-e-0 border-t-0 border-muted-300 p-4 text-start dark:border-muted-800 sm:w-1/4"
                >
                  <div className="sm:no-wrap mb-4 flex flex-wrap items-center justify-center sm:justify-start">
                    <p className="text-3xl font-medium text-muted-800 dark:text-muted-100">
                      $11
                    </p>
                    <div className="ms-2 text-xs font-normal text-muted-500 dark:text-muted-400">
                      <p>Per user/ month</p>
                      <p>billed anually</p>
                    </div>
                  </div>
                  <ul className="mb-6 hidden space-y-2 text-sm font-normal text-muted-800 dark:text-muted-100 sm:block lg:ps-4 ltablet:ps-4">
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>All the features of Basic</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>Single sign-on (SSO), with SAML</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>Invoicing</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>Priority customer support</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>99.5% uptime SLA</span>
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <Button color="primary" className="w-full font-normal">
                      Current Plan
                    </Button>
                  </div>
                </th>
                <th
                  scope="col"
                  className="flex w-1/3 flex-col border border-t-0 border-muted-300 p-4 text-start dark:border-muted-800 sm:w-1/4"
                >
                  <div className="sm:no-wrap mb-4 flex flex-wrap items-center justify-center sm:justify-start">
                    <p className="text-3xl font-medium text-muted-800 dark:text-muted-100">
                      $17
                    </p>
                    <div className="ms-2 text-xs font-normal text-muted-500 dark:text-muted-400">
                      <p>Per user/ month</p>
                      <p>billed anually</p>
                    </div>
                  </div>
                  <ul className="mb-6 hidden space-y-2 text-sm font-normal text-muted-800 dark:text-muted-100 sm:block lg:ps-4 ltablet:ps-4">
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>
                        Host on your cloud, servers, or our private managed
                        cloud
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>SSO, AD, SAML</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>Robust Read and Write API</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>
                        Dedicated Customer Success & Community Building
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <Icon
                        icon="lucide:check"
                        className="hidden h-4 w-4 shrink-0 text-success-500 lg:block ltablet:block"
                      />
                      <span>99.5% uptime SLA & priority support</span>
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <Button className="w-full font-normal">Switch Plan</Button>
                  </div>
                </th>
              </tr>
              <tr className="flex text-start">
                <td className="min-w-full border border-b-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-sm uppercase text-primary-500 dark:border-muted-800 dark:bg-muted-950">
                  Support
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm ">
                <th
                  scope="col"
                  className="flex min-w-full items-center border border-b-0 border-e-0 border-muted-300 bg-muted-100 p-4 font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0 sm:border-b"
                >
                  Web & email support
                </th>
                <td className="flex w-1/3 items-center justify-center border border-e-0 border-muted-300 p-4 text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  Standard support
                </td>
                <td className="flex w-1/3 items-center justify-center border border-e-0 border-muted-300 p-4 text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  Priority support
                </td>
                <td className="flex w-1/3 items-center justify-center border border-muted-300 p-4 text-center text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  Priority support with dedicated CSM
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800  dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Phone & video support
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Dedicated customer success team
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm ">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  99.5% uptime SLA
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800  sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Dedicated community development program
                </th>
                <td className="w-1/3 border  border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>

              <tr className="flex text-start text-sm ">
                <td className="u-slab min-w-full border border-b-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-sm uppercase text-muted-500 dark:border-muted-800 dark:bg-muted-950">
                  Security & Administration
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="flex min-w-full items-center border border-b-0 border-e-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0 sm:border-b"
                >
                  API
                </th>
                <td className="flex w-1/3 items-center justify-center border border-e-0 border-muted-300 p-4 text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  Read
                </td>
                <td className="flex w-1/3 items-center justify-center border border-e-0 border-muted-300 p-4 text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  Read / Write
                </td>
                <td className="flex w-1/3 items-center justify-center border border-muted-300 p-4 text-center text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  Read / Write
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800  dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Analytics
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Reporting dashboard
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Single-team permissions
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800  sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Multi-team permission
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Single sign-on (SSO)
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 text-center text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  SAML
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 text-center text-muted-800 dark:border-muted-800 dark:text-muted-100 sm:w-1/4">
                  SAML, AD
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Invoicing
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>

              <tr className="flex text-start text-sm ">
                <td className="min-w-full border border-b-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-sm uppercase text-primary-500 dark:border-muted-800 dark:bg-muted-950">
                  Hosting options
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-b-0 border-e-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0 sm:border-b"
                >
                  Hosted on stackoverflow.com
                </th>
                <td className="w-1/3 border border-e-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4 ">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-e-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4 ">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-muted-300 p-4 dark:border-muted-800 sm:w-1/4 "></td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Our managed cloud
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Your cloud
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800  sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Your servers
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>

              <tr className="flex text-start">
                <td className="min-w-full border border-b-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-sm uppercase text-primary-500 dark:border-muted-800 dark:bg-muted-950">
                  Customization
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm ">
                <th
                  scope="col"
                  className="min-w-full border border-b-0 border-e-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0 sm:border-b"
                >
                  Logo and color
                </th>
                <td className="w-1/3 border border-e-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4 ">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-e-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4 ">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-muted-300 p-4 dark:border-muted-800 sm:w-1/4 ">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Tags
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Theme
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800  sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  Privileges
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
              <tr className="sm:no-wrap flex flex-wrap text-start text-sm">
                <th
                  scope="col"
                  className="min-w-full border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-start font-normal text-muted-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 sm:w-1/4 sm:min-w-0"
                >
                  User help
                </th>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 dark:border-muted-800 sm:w-1/4"></td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 text-center dark:border-muted-800 sm:w-1/4">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="mx-auto h-6 w-6 shrink-0 text-success-500"
                  />
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="flex text-start text-sm">
                <td className="hidden w-1/4 border border-e-0 border-t-0 border-muted-300 bg-muted-100 p-4 text-center dark:border-muted-800 dark:bg-muted-950 sm:block"></td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 text-center dark:border-muted-800 sm:w-1/4">
                  <div className="mt-auto">
                    <Button className="w-full font-normal">Switch Plan</Button>
                  </div>
                </td>
                <td className="w-1/3 border border-e-0 border-t-0 border-muted-300 p-4 text-center dark:border-muted-800 sm:w-1/4">
                  <div className="mt-auto">
                    <Button color="primary" className="w-full font-normal">
                      Current Plan
                    </Button>
                  </div>
                </td>
                <td className="w-1/3 border border-t-0 border-muted-300 p-4 text-center dark:border-muted-800 sm:w-1/4">
                  <div className="mt-auto">
                    <Button className="w-full font-normal">Switch Plan</Button>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </main>
    </Layout>
  );
};

export default SupportCenter;
