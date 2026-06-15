'use client';

import React from 'react';
import { Icon } from '@iconify/react';
import Link from 'next/link';

import Layout from '@/layouts/Default';
import LogoText from '@/components/vector/LogoText';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import ListWidgetItem from '@/components/widgets/ListWidgetItem';

import { products } from '@/data/invoice';

const getPrice = (num: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    num,
  );

const Invoice = () => {
  const subtotal = products
    .map((p) => p.totalPrice)
    .reduce((previousValue, curentValue) => previousValue + curentValue, 0);

  const vat = subtotal * 0.2;
  return (
    <Layout title="Invoice" color="muted">
      <main className="py-6">
        <div className="mb-6 flex flex-col justify-between gap-y-4 md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Invoice
            </h2>
          </div>
          <div className="flex items-center md:justify-end">
            <div className="flex items-center justify-end gap-6 px-4">
              <Link
                href="#"
                className="flex items-center gap-2 text-muted-400 underline-offset-4 transition-colors duration-300 hover:text-primary-500 hover:underline"
              >
                <Icon height={16} width={16} icon="lucide:phone" />
                <span className="text-sm">Help</span>
              </Link>
              <Link
                href="#"
                className="flex items-center gap-2 text-muted-400 underline-offset-4 transition-colors duration-300 hover:text-primary-500 hover:underline"
              >
                <Icon height={16} width={16} icon="lucide:printer" />

                <span className="text-sm">Print</span>
              </Link>
              <Link
                href="#"
                className="flex items-center gap-2 text-muted-400 underline-offset-4 transition-colors duration-300 hover:text-primary-500 hover:underline"
              >
                <Icon height={16} width={16} icon="lucide:flag" />

                <span className="text-sm">Report</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <Card
              shape="smooth"
              color="contrast"
              className="p-4 font-sans md:p-12"
            >
              <div className="mb-3 grid grid-cols-1 sm:grid-cols-5">
                <div className="col-span-1 text-start sm:col-span-3">
                  <div className="flex w-24 items-center">
                    <LogoText className="my-4 text-primary-500 sm:my-0" />
                  </div>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <p className="sm:text-end">
                    <span className="text-xs font-medium uppercase text-muted-500">
                      Invoice N°
                      <small className="ps-2 text-base font-normal text-muted-400">
                        INV-832
                      </small>
                    </span>
                    <br />
                    <span className="text-xs font-medium uppercase text-muted-500">
                      Order N°
                      <small className="ps-2 text-base font-normal text-muted-400">
                        6-D820
                      </small>
                    </span>
                  </p>
                </div>
              </div>
              <div className="mb-3 grid grid-cols-1 sm:grid-cols-5">
                <div className="sm:col-span-3">
                  <p className="text-sm text-muted-400">
                    <span className="text-base font-medium text-muted-800 dark:text-muted-100">
                      CssNinja Inc.
                    </span>
                    <br />
                    23, Raccoon City
                    <br />
                    45345 OR, USA
                  </p>
                  <br />
                  <p className="text-start font-sans">
                    <span className="text-xs font-medium uppercase text-muted-500">
                      Issued on :{' '}
                      <small className="transform-none ps-2 text-xs font-normal text-muted-400">
                        mar 23 2018
                      </small>
                    </span>
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="mt-4 text-sm text-muted-400 sm:mt-0 sm:text-end">
                    <span className="text-base font-medium text-muted-800 dark:text-muted-100">
                      Anthony Miller
                    </span>
                    <br />
                    anthonymiller@gmail.com
                    <br />
                    78, Lost Manor Road
                    <br />
                    78659 CA, USA
                  </p>
                </div>
              </div>
              <br />
              <br />
              <div className="mb-3">
                <div className="flex-shrink flex-grow">
                  <table className="w-full border-collapse border-spacing-0">
                    <thead>
                      <tr className="hidden bg-white dark:bg-muted-950 lg:table-row">
                        <th className="bg-white px-3 py-2 text-start text-xs font-medium uppercase text-muted-400 dark:bg-muted-950">
                          Product
                        </th>
                        <th className="bg-white px-3 py-2 text-center text-xs font-medium uppercase text-muted-400  dark:bg-muted-950">
                          Quantity
                        </th>
                        <th className="bg-white px-3 py-2 text-start text-xs font-medium uppercase text-muted-400 dark:bg-muted-950">
                          Price
                        </th>
                        <th className="bg-white px-3 py-2 text-start text-xs font-medium uppercase text-muted-400 dark:bg-muted-950">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product, index) => (
                        <tr
                          key={product.sku + index}
                          className="block border border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950 md:table-row"
                        >
                          <td
                            data-name="Product"
                            className="relative block border-b border-muted-200 p-3 ps-[50%] align-middle leading-tight before:absolute before:start-1.5 before:top-3 before:w-[45%] before:whitespace-nowrap before:pe-2.5 before:text-xs before:font-medium before:uppercase before:text-muted-400 before:content-[attr(data-name)] dark:border-muted-800 lg:table-cell lg:ps-3 lg:before:hidden "
                          >
                            <span className="text-sm font-medium text-muted-800 dark:text-muted-100">
                              {product.name}
                            </span>
                            <br />
                            <span className="text-xs text-muted-400">
                              {product.sku}
                            </span>
                          </td>
                          <td
                            data-name="Quantity"
                            className="relative block border-b border-muted-200 p-3 ps-[50%] align-middle leading-tight before:absolute before:start-1.5 before:top-3 before:w-[45%] before:whitespace-nowrap before:pe-2.5 before:text-xs before:font-medium before:uppercase before:text-muted-400 before:content-[attr(data-name)] dark:border-muted-800 lg:table-cell lg:ps-3 lg:text-center lg:before:hidden"
                          >
                            <span className="quantity text-muted-400">
                              {product.quantity}
                            </span>
                          </td>
                          <td
                            data-name="Price"
                            className="border-fade-grey-2 relative block border-b-[.8px] p-3 ps-[50%] align-middle  leading-tight before:absolute before:start-1.5 before:top-3 before:w-[45%] before:whitespace-nowrap before:pe-2.5 before:text-xs before:font-medium before:uppercase before:text-muted-400 before:content-[attr(data-name)] dark:border-muted-800 lg:table-cell lg:ps-3 lg:before:hidden"
                          >
                            <span className="text-sm font-medium text-muted-800 dark:text-muted-100">
                              {getPrice(product.unitPrice)}
                            </span>
                          </td>
                          <td
                            data-name="Total"
                            className="border-fade-grey-2 relative block border-b-[.8px] p-3 ps-[50%] align-middle  leading-tight before:absolute before:start-1.5 before:top-3 before:w-[45%] before:whitespace-nowrap before:pe-2.5 before:text-xs before:font-medium before:uppercase before:text-muted-400 before:content-[attr(data-name)]   dark:border-muted-800   lg:table-cell lg:ps-3 lg:before:hidden"
                          >
                            <span className="text-sm font-medium text-muted-800 dark:text-muted-100">
                              {getPrice(product.totalPrice)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="mb-3 grid grid-cols-1 md:grid-cols-5">
                <div className="lg:col-span-3"></div>
                <div className="md:col-span-4 lg:col-span-2">
                  <table className="sub-table mt-2.5 w-full">
                    <tr>
                      <td className="border-b border-muted-200 px-3 py-2 text-start align-top leading-tight dark:border-muted-800">
                        <span className="text-xs font-medium uppercase text-muted-400">
                          Subtotal
                        </span>
                      </td>
                      <td className="border-b border-muted-200 px-3 py-2 text-start align-top leading-tight dark:border-muted-800">
                        <span className="text-sm font-medium text-muted-800 dark:text-muted-100">
                          {getPrice(subtotal)}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-muted-200 px-3 py-2 text-start align-top leading-tight dark:border-muted-800">
                        <span className="text-xs font-medium uppercase text-muted-400">
                          VAT (20%)
                        </span>
                      </td>
                      <td className="border-b border-muted-200 px-3 py-2 text-start align-top leading-tight dark:border-muted-800">
                        <span className="text-sm font-medium text-muted-800 dark:text-muted-100">
                          {getPrice(vat)}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-start align-top leading-tight">
                        <span className="text-sm font-medium uppercase text-muted-800 dark:text-muted-100">
                          Total
                        </span>
                      </td>
                      <td className="px-3 py-2 text-start align-top leading-tight">
                        <span className="text-xl font-semibold text-muted-800 dark:text-muted-100">
                          {getPrice(subtotal + vat)}
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
              <br />
              <p className="mt-6 space-y-1 text-end font-sans text-sm">
                <span className="block font-light text-muted-400">
                  Css Ninja Inc.
                </span>
                <span className="block text-xs font-medium text-muted-800 dark:text-muted-100">
                  ID° ER-T-5564OR
                </span>
                <a
                  href="https://cssninja.io"
                  className="block font-medium text-primary-500"
                >
                  https://cssninja.io
                </a>
                <span className="block text-xs font-medium text-muted-800 dark:text-muted-100">
                  IBAN DR74 4568 3498 2849
                </span>
                <span className="block text-xs font-medium text-muted-800 dark:text-muted-100">
                  SWIFT CEMEACM
                </span>
              </p>
            </Card>
          </div>
          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <div className="relative">
              <Card shape="smooth" color="contrast">
                <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                  <div className="flex items-center gap-2">
                    <Avatar
                      size="sm"
                      className="bg-muted-100 dark:bg-muted-900"
                      src="/img/logo/companies/airbnb.svg"
                      alt="company logo"
                    />
                    <div className="relative font-sans">
                      <h3 className="font-semibold leading-tight text-muted-800 dark:text-muted-100">
                        Airbnb
                      </h3>
                      <p className="text-xs text-muted-400">
                        Issued 3 months ago
                      </p>
                    </div>
                    <div className="ms-auto">
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:pencil-line-duotone"
                          text="Edit"
                          subtext="Edit this invoice"
                        />
                        <ActionItem
                          icon="ph:check-circle-duotone"
                          text="Review"
                          subtext="Send for review"
                        />
                        <ActionItem
                          icon="ph:printer-duotone"
                          text="Print"
                          subtext="Print this invoice"
                        />
                        <ActionItem
                          icon="ph:paper-plane-right-duotone"
                          text="Send"
                          subtext="Send by email"
                        />
                        <ActionItem
                          icon="ph:download-duotone"
                          text="Download"
                          subtext="Download as PDF"
                        />
                      </DropdownAction>
                    </div>
                  </div>
                </div>
                <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                  <h4 className="mb-4 font-sans text-xs font-medium uppercase text-muted-500">
                    Created by
                  </h4>

                  <ul className="relative">
                    <li>
                      <ListWidgetItem
                        href="#"
                        avatarSize="xs"
                        avatar="/img/avatars/10.svg"
                        title="Kendra Wilson"
                        text="1 month ago"
                        itemAction={
                          <a className="text-light">
                            <Icon icon="lucide:arrow-right" />
                          </a>
                        }
                      />
                    </li>
                  </ul>
                </div>
                <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                  <h4 className="mb-4 font-sans text-xs font-medium uppercase text-muted-500">
                    Reviewed by
                  </h4>

                  <ul className="inner-list">
                    <li>
                      <ListWidgetItem
                        href="#"
                        avatarSize="xxs"
                        avatar="/img/avatars/6.svg"
                        title="Andrew Higgins"
                        text="3 days ago"
                        itemAction={
                          <a className="text-light">
                            <Icon icon="lucide:arrow-right" />
                          </a>
                        }
                      />
                    </li>
                    <li>
                      <ListWidgetItem
                        href="#"
                        avatarSize="xxs"
                        avatar="/img/avatars/12.svg"
                        title="Helen Miller"
                        text="1 week ago"
                        itemAction={
                          <a className="text-light">
                            <Icon icon="lucide:arrow-right" />
                          </a>
                        }
                      />
                    </li>
                    <li>
                      <ListWidgetItem
                        href="#"
                        avatarSize="xxs"
                        avatar="/img/avatars/16.svg"
                        title="Josh Stevens"
                        text="2 weeks ago"
                        itemAction={
                          <a className="text-light">
                            <Icon icon="lucide:arrow-right" />
                          </a>
                        }
                      />
                    </li>
                  </ul>
                </div>
                <div className="p-6">
                  <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
                    <Button
                      color="primary"
                      variant="solid"
                      shadow="primary"
                      className="w-full"
                    >
                      Edit
                    </Button>
                    <Button className="w-full">Share</Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Invoice;
