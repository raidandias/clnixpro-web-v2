import React, { useState } from 'react';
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
import Textarea from '@/components/elements/form/textarea/Textarea';

import ListWidgetItem from '@/components/widgets/ListWidgetItem';
import SupportConversation from '@/components/pages/support/SupportConversation';

const TicketDetails = () => {
  const [expanded, setExpanded] = useState(false);

  function toggleTextarea() {
    setExpanded((state) => !state);
  }

  return (
    <Layout title="Ticket Details" color="muted">
      <main id="single-ticket-wrapper">
        <div className="mb-6 flex flex-col justify-between gap-y-6 md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-sm font-medium uppercase leading-tight text-muted-400">
              Conversation #48615
            </h2>
          </div>
          <div className="flex items-center md:justify-end">
            <div className="flex items-center justify-end gap-6 md:px-4">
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

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 ltablet:grid-cols-12">
          <div className="col-span-1 lg:col-span-8 ltablet:col-span-8">
            <div className="relative">
              <div className="flex items-center">
                <div className="font-sans">
                  <h2 className="text-xl font-light text-muted-800 dark:text-muted-100">
                    Misdelivery of items not specified in order
                  </h2>
                  <span className="block text-sm text-muted-400">
                    Ticket #48615 - created April 4, 2023
                  </span>
                </div>
              </div>

              <div className="mx-auto my-10 flex max-w-full flex-col gap-10">
                <SupportConversation
                  avatar="/img/avatars/10.svg"
                  timestamp="April 4 2023, 09:41am"
                >
                  <p>Hi,</p>
                  <p>
                    It seems i have been delivered items that i have not
                    ordered.
                  </p>
                  <p>Can you please check the order again ?</p>
                  <p>Thanks a lot.</p>
                  <p>Kendra</p>
                </SupportConversation>
                <SupportConversation
                  avatar="/img/avatars/11.svg"
                  timestamp="April 4 2023, 02:23pm"
                >
                  <p>Hello Kendra,</p>
                  <p>
                    Of course, we would be happy to help you solve this issue.
                  </p>
                  <p>
                    Iam going to double check with the order chain to see what
                    went wrong.
                  </p>
                  <p>
                    Can you please also confirm that the items you ordered were
                    delivered too?
                  </p>
                  <p>Thank you very much.</p>
                </SupportConversation>
                <SupportConversation
                  avatar="/img/avatars/10.svg"
                  timestamp="April 4 2023, 03:56pm"
                >
                  <p>Yes,</p>
                  <p>
                    I can confirm that the items i ordered were included in the
                    delivery.
                  </p>
                  <p>
                    Do you need additional details about the misdelivered items
                    ?
                  </p>
                </SupportConversation>
                <SupportConversation
                  avatar="/img/avatars/11.svg"
                  timestamp="April 4 2023, 04:19pm"
                >
                  <p>Perfect,</p>
                  <p>
                    Don&lsquo;t bother for products info, we identified the
                    items that were misdelivered to you.
                  </p>
                  <p>
                    One of our agents will come by your place and get the
                    misdelivered products from you. Please excuse us for the
                    trouble and again, thank you very much.
                  </p>
                  <p>Anthony Miller, customer support.</p>
                </SupportConversation>
                <SupportConversation
                  avatar="/img/avatars/10.svg"
                  timestamp="April 4 2023, 06:51"
                >
                  <p>Great,</p>
                  <p>I&lsquo;ll wait then.</p>
                  <p>Thanks for the fast response.</p>
                </SupportConversation>
              </div>

              <div className="mx-auto mb-2 mt-5 flex max-w-2xl items-stretch rounded-lg border border-muted-200 bg-white p-3 transition-all duration-300 dark:border-muted-800 dark:bg-muted-950">
                <Image
                  height={48}
                  width={48}
                  className="h-12 w-12 shrink-0 rounded-full"
                  src="/img/avatars/11.svg"
                  alt="user photo"
                />
                <div className="relative ms-2 w-full transition-all duration-300">
                  <Textarea
                    id="compose-reply"
                    className={`!border-none !border-transparent !bg-transparent !leading-8 !shadow-none transition-all duration-300 ${
                      expanded ? 'h-[175px]' : 'h-[48px] !resize-none'
                    }`}
                    rows={4}
                    placeholder="Write a message..."
                    onFocus={toggleTextarea}
                    onBlur={toggleTextarea}
                  />
                  <button className="group/send absolute end-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl border border-muted-200 p-0 transition-all duration-300 hover:border-primary-500 hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-500/20 dark:border-muted-800 dark:hover:border-primary-500">
                    <Icon
                      icon="fluent:send-24-filled"
                      className="relative -end-0.5 h-5 w-5 p-0 text-primary-500 transition-colors duration-300 group-hover/send:text-muted-100"
                    />
                  </button>
                </div>
              </div>
              <div className="mx-auto mb-16 flex h-12 max-w-2xl items-center justify-between">
                <div className="relative ms-4 flex cursor-pointer select-none items-center font-medium text-primary-500">
                  <input
                    id="upload-attachments"
                    className="absolute start-0 top-0 z-[1] h-full w-full opacity-0"
                    type="file"
                    accept="image/*"
                  />
                  <Icon icon="lucide:plus" className="h-4 w-4" />
                  <span className="relative z-0 ms-0.5 block text-sm">
                    Add Attachment
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-1 lg:col-span-4 ltablet:col-span-4">
            <div className="relative">
              <Card shape="smooth" color="contrast">
                <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                  <div className="flex items-center gap-2">
                    <Avatar
                      size="sm"
                      className="bg-muted-100 dark:bg-muted-900"
                      src="/img/avatars/10.svg"
                      alt="User photo"
                    />
                    <div className="relative font-sans">
                      <h3 className="font-semibold leading-tight text-muted-800 dark:text-muted-100">
                        Kendra Wilson
                      </h3>
                      <p className="text-xs text-muted-400">
                        Opened 2 days ago
                      </p>
                    </div>
                    <div className="ms-auto">
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:check-circle-duotone"
                          text="Resolve"
                          subtext="Resolve this ticket"
                        />
                        <ActionItem
                          icon="ph:pencil-line-duotone"
                          text="Edit"
                          subtext="Edit this ticket"
                        />
                        <ActionItem
                          icon="ph:lightning-duotone"
                          text="Escalate"
                          subtext="Escalate to the next level"
                        />
                        <ActionItem
                          icon="ph:paper-plane-duotone"
                          text="Transfer"
                          subtext="Transfer this ticket"
                        />

                        <ActionItem
                          icon="ph:trash-duotone"
                          text="Delete"
                          subtext="Delete this ticket"
                        />
                      </DropdownAction>
                    </div>
                  </div>
                </div>
                <div className="border-b-2 border-dashed border-muted-200 p-6 dark:border-muted-800">
                  <h4 className="mb-4 font-sans text-xs font-medium uppercase text-muted-500">
                    Information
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
                        title="Purchase ID"
                        text="c33bd77b-8681-46ba-aa52"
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
                            icon="ph:timer-duotone"
                            className="!h-8 !w-8 !rounded-lg bg-success-500/10"
                            iconClasses="!h-5 !w-5 text-success-500"
                          />
                        }
                        title="Priority"
                        text="Normal"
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
                    Supported by
                  </h4>

                  <ul className="inner-list">
                    <li>
                      <ListWidgetItem
                        href="#"
                        avatarSize="xxs"
                        avatar="/img/avatars/11.svg"
                        title="Craig Fisher"
                        text="Level 1"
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
                        avatar="/img/avatars/16.svg"
                        title="Hermann Mayer"
                        text="Level 2"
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
                        avatar="/img/avatars/26.svg"
                        title="Renata Soleggiato"
                        text="Level 3"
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
                      Resolve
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

export default TicketDetails;
