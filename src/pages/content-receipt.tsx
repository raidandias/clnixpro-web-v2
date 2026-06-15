import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import IconBox from '@/components/elements/base/iconbox/IconBox';

import ListWidgetItem from '@/components/widgets/ListWidgetItem';

const DeliveryReceipt = () => {
  return (
    <Layout title="Receipt" color="muted">
      <main>
        <div className="mb-6 flex w-full">
          <div className="flex w-full flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
                Receipt
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Button color="muted" className="w-32">
                Back
              </Button>
              <Button className="w-32">Print</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <Card
              color="contrast"
              className="flex w-full flex-col p-8 font-sans"
            >
              <div className="flex flex-row justify-between border-b border-muted-200 pb-6 dark:border-muted-800">
                <div className="mx-auto flex w-full flex-col">
                  <div className="flex flex-row">
                    <h3 className="text-xl">
                      <span className="block text-sm text-muted-400">
                        PROOF OF DELIVERY (POD)
                      </span>
                      <span className="block text-base text-muted-800 dark:text-muted-100">
                        Order #FY-45F128
                      </span>
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-row justify-between">
                    <div>
                      <Image
                        className="dark:opacity-50 dark:invert"
                        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAU4AAAAeAQMAAAB5ZGVpAAAABlBMVEX///8AAABVwtN+AAAAAXRSTlMAQObYZgAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAD9JREFUOI3tyrEJACAMBEDh24eskgECri44QFYJfGuhc0jKgxsiZFRNr0wgyIrjtZWPHmetBM2gGF27du36Z72G5FJDYMX7jwAAAABJRU5ErkJggg=="
                        alt="barcode"
                        width={240}
                        height={140}
                      />
                    </div>
                  </div>
                  <span className="mt-4 block text-sm text-muted-400">
                    Issued on October 6, 2023
                  </span>
                </div>
                <div className="brand">
                  <Icon
                    icon="simple-icons:ups"
                    className="h-12 w-12 text-muted-400 dark:text-muted-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-2">
                <div className="flex flex-col ">
                  <span className="mb-2 text-xs uppercase text-muted-400">
                    Sender
                  </span>
                  <ul className="text-muted-800 dark:text-muted-300">
                    <li className="font-medium">Nitro Inc.</li>
                    <li>42, Kuraburi Street</li>
                    <li>45023, Shibuya</li>
                    <li>Tokyo, Japan</li>
                  </ul>
                </div>
                <div className="flex flex-col ">
                  <span className="mb-2 text-xs uppercase text-muted-400">
                    Recipient
                  </span>
                  <ul className="text-muted-800 dark:text-muted-300">
                    <li className="font-medium">Kendra Wilson</li>
                    <li>19, Parkman Avenue</li>
                    <li>2nd floor, Suite G3</li>
                    <li>91078, NY, USA</li>
                  </ul>
                </div>
                <div className="flex flex-col ">
                  <span className="mb-2 text-xs uppercase text-muted-400">
                    Shipping
                  </span>
                  <ul className="text-muted-800">
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">Load ID</div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        #TZ236
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">
                        Load status
                      </div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        Delivered
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">Shipper</div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        Nitro Inc
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">
                        Transporter
                      </div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        UPS
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">
                        Payment method
                      </div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        Credit card
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col ">
                  <span className="mb-2 text-xs uppercase text-muted-400">
                    Delivered goods
                  </span>
                  <ul className="text-muted-800">
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">
                        Goods Type
                      </div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        Non Perishable
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">
                        Weight (Kg)
                      </div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        31 kg
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">
                        Volume (Cm)
                      </div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        3.3
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">
                        Description
                      </div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        contains tools
                      </div>
                    </li>
                    <li className="flex divide-x divide-muted-200 border border-muted-200 text-sm dark:divide-muted-800 dark:border-muted-800">
                      <div className="flex-1 p-2 text-muted-400">Vehicle</div>
                      <div className="flex-1 p-2 font-medium text-muted-800 dark:text-muted-100">
                        #VC-23921
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-10 flex justify-end">
                <table className="w-72">
                  <thead>
                    <tr>
                      <th className="text-end"></th>
                      <th className="text-end"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-sm">
                      <td className="p-1 text-end text-muted-400">Shipping</td>
                      <td className="p-1 text-end text-muted-800 dark:text-muted-100">
                        6,700 USD
                      </td>
                    </tr>
                    <tr className="text-sm">
                      <td className="p-1 text-end text-muted-400">Taxes</td>
                      <td className="p-1 text-end text-muted-800 dark:text-muted-100">
                        84.18 USD
                      </td>
                    </tr>
                    <tr>
                      <td className="p-1 text-end font-medium text-muted-800 dark:text-muted-100">
                        TOTAL
                      </td>
                      <td className="p-1 text-end font-medium text-muted-800 dark:text-muted-100">
                        6784.18 USD
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <Card shape="smooth" color="contrast">
              <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                <div className="flex items-center gap-2">
                  <Avatar
                    className="bg-muted-100 dark:bg-muted-900"
                    src="/img/avatars/10.svg"
                    alt="User photo"
                  />
                  <div className="relative font-sans">
                    <h3 className="font-medium leading-tight text-muted-800 dark:text-muted-100">
                      Kendra Wilson
                    </h3>
                    <p className="text-xs text-muted-400">
                      Ordered 10 days ago
                    </p>
                  </div>
                  <div className="ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:package-duotone"
                        text="Order"
                        subtext="View order details"
                      />
                      <ActionItem
                        icon="ph:storefront-duotone"
                        text="Seller"
                        subtext="Contact seller"
                      />
                      <ActionItem
                        icon="ph:truck-duotone"
                        text="Shipper"
                        subtext="Contact shipper"
                      />
                      <ActionItem
                        icon="ph:warehouse-duotone"
                        text="Return"
                        subtext="Return order items"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                <h4 className="mb-4 font-sans text-xs font-medium uppercase text-muted-500">
                  Order Info
                </h4>

                <ul className="relative">
                  <li>
                    <ListWidgetItem
                      href="#"
                      avatarSize="xs"
                      avatar={
                        <IconBox
                          icon="ph:credit-card-duotone"
                          className="!h-8 !w-8 !rounded-lg bg-primary-500/10"
                          iconClasses="!h-5 !w-5 text-primary-500"
                        />
                      }
                      title="$2,691,43"
                      text="paid via credit card"
                      itemAction={
                        <Link
                          href="#"
                          className="cursor-pointer text-muted-400 transition-colors duration-300 hover:text-primary-500"
                        >
                          <Icon icon="lucide:arrow-right" />
                        </Link>
                      }
                    />
                    <ListWidgetItem
                      href="#"
                      avatarSize="xs"
                      avatar={
                        <IconBox
                          icon="ph:truck-duotone"
                          className="!h-8 !w-8 !rounded-lg bg-success-500/10"
                          iconClasses="!h-5 !w-5 text-success-500"
                        />
                      }
                      title="Shipping"
                      text="10 business days"
                      itemAction={
                        <Link
                          href="#"
                          className="cursor-pointer text-muted-400 transition-colors duration-300 hover:text-primary-500"
                        >
                          <Icon icon="lucide:arrow-right" />
                        </Link>
                      }
                    />
                    <ListWidgetItem
                      href="#"
                      avatarSize="xs"
                      avatar={
                        <IconBox
                          icon="ph:envelope-duotone"
                          className="!h-8 !w-8 !rounded-lg bg-info-500/10"
                          iconClasses="!h-5 !w-5 text-info-500"
                        />
                      }
                      title="Email"
                      text="kendraw@gmail.com"
                      itemAction={
                        <Link
                          href="#"
                          className="cursor-pointer text-muted-400 transition-colors duration-300 hover:text-primary-500"
                        >
                          <Icon icon="lucide:arrow-right" />
                        </Link>
                      }
                    />
                  </li>
                </ul>
              </div>
              <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                <h4 className="mb-4 font-sans text-xs font-medium uppercase text-muted-500">
                  Products from
                </h4>

                <ul className="inner-list">
                  <li>
                    <ListWidgetItem
                      href="#"
                      avatarSize="xxs"
                      avatar="/img/icons/logos/nitro.svg"
                      title="Nitro Inc."
                      text="Tokyo, Japan"
                      itemAction={
                        <Link
                          href="#"
                          className="cursor-pointer text-muted-400 transition-colors duration-300 hover:text-primary-500"
                        >
                          <Icon icon="lucide:arrow-right" />
                        </Link>
                      }
                    />
                  </li>
                  <li>
                    <ListWidgetItem
                      href="#"
                      avatarSize="xxs"
                      avatar="/img/icons/logos/okano.svg"
                      title="Okano"
                      text="Osaka, Japan"
                      itemAction={
                        <Link
                          href="#"
                          className="cursor-pointer text-muted-400 transition-colors duration-300 hover:text-primary-500"
                        >
                          <Icon icon="lucide:arrow-right" />
                        </Link>
                      }
                    />
                  </li>
                </ul>
              </div>
              <div className="p-6">
                <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
                  <Button color="primary" variant="solid" className="w-full">
                    Mark as Delivered
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default DeliveryReceipt;
