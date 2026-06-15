import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Textarea from '@/components/elements/form/textarea/Textarea';

import Input from '@/components/elements/form/input/Input';

const SupportCenter = () => {
  return (
    <Layout title="Help Center" color="muted">
      <main id="help-center-wrapper">
        <div className="flex justify-center pb-12 pt-6">
          <div className="mx-auto w-full space-y-3">
            <div className="space-y-2 text-center font-sans">
              <h2 className="text-4xl font-normal text-muted-800 dark:text-muted-100">
                Help Center
              </h2>
              <p className="mx-auto max-w-lg text-sm text-muted-500 dark:text-muted-400">
                Welcome to our help center. We have a lot of topics to explore
                and you&lsquo;ll probably find some answers here before opening
                a new ticket.
              </p>
            </div>
            <div className="mx-auto w-full max-w-lg">
              <Input
                color="contrast"
                icon="lucide:search"
                size="lg"
                shape="curved"
                placeholder="Search in our knowledge base..."
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 text-center md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-4">
          <Link href="#" className="group flex">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:warehouse-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  Data Storage
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <Link href="#" className="group block">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:hard-drives-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  Server Management
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <Link href="#" className="group block">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:chats-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  Messaging settings
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <Link href="#" className="group block">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:figma-logo-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  Design Rules
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <Link href="#" className="group block">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:graduation-cap-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  User Guides
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <Link href="#" className="group block">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:sidebar-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  Admin Guides
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <Link href="#" className="group block">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:terminal-window-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  Developer Guides
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <Link href="#" className="group block">
            <Card
              color="contrast"
              shadow="hover"
              className="relative overflow-hidden p-6 font-sans"
            >
              <div className="mb-2">
                <div className="absolute -end-12 -top-12 h-36 w-36 scale-0 rounded-full border border-muted-200 transition-transform delay-75 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-6 -top-6 h-24 w-24 scale-0 rounded-full border border-muted-200 transition-transform delay-100 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
                <div className="absolute -end-4 -top-4 h-16 w-16 scale-0 rounded-full border border-muted-200 transition-transform delay-150 duration-300 group-hover:scale-100 dark:border-muted-800"></div>
              </div>
              <div className="relative">
                <div className="mb-2 inline-block text-muted-400 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-700 dark:group-hover:text-primary-500">
                  <Icon icon="ph:coffee-duotone" className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-base font-medium leading-normal text-muted-800 transition-colors duration-300 group-hover:text-primary-500 dark:text-muted-100 dark:group-hover:text-primary-500">
                  FAQs
                </h3>
                <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nescio quo.
                </p>
              </div>
            </Card>
          </Link>
          <div className="col-span-1 md:col-span-2 lg:col-span-4 ltablet:col-span-4">
            <div className="grid max-w-screen-xl gap-8 lg:grid-cols-2 lg:grid-rows-2 ltablet:grid-cols-2 ltablet:grid-rows-2">
              <Link href="#" className="group row-span-2 block">
                <Card
                  color="contrast"
                  shadow="hover"
                  className="flex flex-col overflow-hidden text-start group-hover:border-primary-500"
                >
                  <div className="h-1/2 flex-1 bg-white dark:bg-muted-800/20">
                    <Image
                      src="/img/apps/help-1.svg"
                      className="object-end-top block w-full object-cover dark:hidden"
                      alt="omnichannel"
                      width={800}
                      height={600}
                      priority
                    />
                    <Image
                      src="/img/apps/help-1-dark.svg"
                      className="object-end-top hidden w-full object-cover dark:block"
                      alt="omnichannel"
                      width={800}
                      height={600}
                      priority
                    />
                  </div>
                  <div className="bg-muted-100 p-6 font-sans dark:bg-muted-950 md:p-8">
                    <h3 className="text-xl font-light text-muted-800 dark:text-muted-100">
                      Try our Javascript SDKs
                    </h3>
                    <p className="mt-2 text-sm leading-normal text-muted-500 dark:text-muted-500">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Quis est, qui non oderit libidinosam, protervam
                      adolescentiam? Quod quidem iam fit etiam in Academia. Quam
                      ob rem tandem, inquit, non satisfacit? Explanetur igitur.
                    </p>
                  </div>
                </Card>
              </Link>
              <Link href="#" className="group flex">
                <Card
                  color="contrast"
                  shadow="hover"
                  className="flex overflow-hidden text-start group-hover:border-primary-500"
                >
                  <div className="flex h-full flex-1 items-center bg-muted-100 p-6 dark:bg-muted-950 md:p-8">
                    <div>
                      <h3 className="text-lg font-light text-muted-800 dark:text-muted-100">
                        Dive in our branding guide
                      </h3>
                      <p className="mt-2 text-sm leading-normal text-muted-500 dark:text-muted-500">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Quis est, qui non oderit libidinosam, protervam
                        adolescentiam? Quod quidem iam fit etiam.
                      </p>
                    </div>
                  </div>

                  <div className="relative h-full w-1/3 overflow-hidden bg-white dark:bg-muted-800/20">
                    <div className="absolute inset-0">
                      <Image
                        src="/img/apps/help-2.svg"
                        className="object-start-top block h-full w-full object-cover dark:hidden"
                        alt=""
                        width={800}
                        height={600}
                      />
                      <Image
                        src="/img/apps/help-2-dark.svg"
                        className="object-start-top hidden h-full w-full object-cover dark:block"
                        alt=""
                        width={800}
                        height={600}
                      />
                    </div>
                  </div>
                </Card>
              </Link>
              <Link href="#" className="group flex">
                <Card
                  color="contrast"
                  className="flex overflow-hidden text-start group-hover:border-primary-500"
                >
                  <div className="flex h-full flex-1 items-center bg-muted-100 p-6 dark:bg-muted-950 md:p-8">
                    <div>
                      <h3 className="text-lg font-light text-muted-800 dark:text-muted-100">
                        Explore API Reference
                      </h3>
                      <p className="mt-2 text-sm leading-normal text-muted-500 dark:text-muted-500">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Quis est, qui non oderit libidinosam, protervam
                        adolescentiam? Quod quidem iam fit etiam.
                      </p>
                    </div>
                  </div>

                  <div className="relative h-full w-1/3 overflow-hidden bg-white dark:bg-muted-800/20">
                    <div className="absolute inset-0">
                      <Image
                        src="/img/apps/help-3.svg"
                        className="object-start-top block h-full w-full object-cover dark:hidden"
                        alt=""
                        width={800}
                        height={600}
                      />
                      <Image
                        src="/img/apps/help-3-dark.svg"
                        className="object-start-top hidden h-full w-full object-cover dark:block"
                        alt=""
                        width={800}
                        height={600}
                      />
                    </div>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="mb-6 space-y-2 text-center font-sans">
            <h2 className="text-xl font-light text-muted-800 dark:text-muted-100">
              Didn&lsquo;t find what you were looking for?
            </h2>
            <p className="mx-auto max-w-lg text-sm text-muted-500 dark:text-muted-400">
              You searched for an answer to your question but weren&lsquo;t able
              to find anything helpful? No worries, you can send us a message.
            </p>
          </div>
          <div className="mx-auto w-full max-w-xl">
            <Card color="contrast" className="p-4">
              <form>
                <Textarea
                  placeholder="Write your inquiry..."
                  color="muted"
                  rows={6}
                />
                <div className="mt-2 flex justify-between">
                  <div className="flex gap-2">
                    <IconButton
                      size="sm"
                      shape="full"
                      variant="pastel"
                      color="primary"
                    >
                      <Icon icon="ph:file-text-duotone" className="h-5 w-5" />
                    </IconButton>
                    <IconButton
                      size="sm"
                      shape="full"
                      variant="pastel"
                      color="primary"
                    >
                      <Icon icon="ph:link-duotone" className="h-5 w-5" />
                    </IconButton>
                    <IconButton
                      size="sm"
                      shape="full"
                      variant="pastel"
                      color="primary"
                    >
                      <Icon icon="ph:terminal" className="h-5 w-5" />
                    </IconButton>
                  </div>
                  <Button size="sm" color="primary">
                    <span>Send</span>
                    <Icon icon="lucide:send" className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default SupportCenter;
