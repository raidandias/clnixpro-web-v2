import React, { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import FsLightbox from 'fslightbox-react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Input from '@/components/elements/form/input/Input';

const ContentPosts = () => {
  const [lightboxOne, setLightboxOne] = useState(false);
  const [lightboxTwo, setLightboxTwo] = useState(false);
  const [lightboxThree, setLightboxThree] = useState(false);
  const [lightboxFour, setLightboxFour] = useState(false);
  const [lightboxFive, setLightboxFive] = useState(false);
  return (
    <Layout title="Post feed" color="muted">
      <main>
        <div className="mb-6 flex w-full">
          <div className="flex w-full flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
                Recent posts
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Button color="muted" className="w-32">
                Settings
              </Button>
              <Button className="w-32">New post</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
          <div className="flex flex-col gap-6">
            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/15.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Jason Meyers
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 12, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                Latest UX research results by Jason
              </h3>
              <div role="button" className="py-4">
                <div className="mb-1 flex justify-between gap-1">
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="max-w-full rounded-tl-lg"
                      src="/img/ui/1.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="max-w-full"
                      src="/img/ui/2.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="max-w-full rounded-tr-lg"
                      src="/img/ui/3.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                </div>
                <div className="flex justify-between gap-1">
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="max-w-full rounded-bl-lg"
                      src="/img/ui/4.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="max-w-full rounded-br-lg"
                      src="/img/ui/5.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                </div>
                <FsLightbox
                  toggler={lightboxOne}
                  sources={[
                    '/img/ui/1.png',
                    '/img/ui/2.png',
                    '/img/ui/3.png',
                    '/img/ui/4.png',
                    '/img/ui/5.png',
                  ]}
                />
              </div>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    34
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
              <div className="space-y-8 pt-6">
                <div className="flex gap-3">
                  <a className="block" href="#">
                    <Avatar src="/img/avatars/24.svg" size="xxs" />
                  </a>
                  <div className="space-y-2 font-sans">
                    <div>
                      <a
                        className="inline-block text-base font-medium text-muted-800 dark:text-muted-100"
                        href="#"
                      >
                        Anna Lopez
                      </a>
                      <span className="block text-xs text-muted-400">
                        25 minutes ago
                      </span>
                    </div>
                    <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod.
                    </p>
                    <div className="flex items-center gap-6">
                      <a
                        className="inline-flex w-10 items-center gap-1"
                        href="#"
                      >
                        <Icon
                          icon="mdi:heart"
                          className="h-5 w-5 text-danger-500"
                        />
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          11
                        </span>
                      </a>
                      <Button size="sm">Reply</Button>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <a className="block" href="#">
                    <Avatar src="/img/avatars/25.svg" size="xxs" />
                  </a>
                  <div className="space-y-2 font-sans">
                    <div>
                      <a
                        className="inline-block text-base font-medium text-muted-800 dark:text-muted-100"
                        href="#"
                      >
                        Melany Smith
                      </a>
                      <span className="block text-xs text-muted-400">
                        2 minutes ago
                      </span>
                    </div>
                    <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod.
                    </p>
                    <div className="flex items-center gap-6">
                      <a
                        className="inline-flex w-10 items-center gap-1"
                        href="#"
                      >
                        <Icon
                          icon="mdi:heart"
                          className="h-5 w-5 text-danger-500"
                        />
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          1
                        </span>
                      </a>
                      <Button size="sm">Reply</Button>
                    </div>
                  </div>
                </div>
                <div className="w-full">
                  <Button color="muted" className="w-full">
                    Show more comments
                  </Button>
                </div>
              </div>
            </Card>

            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/5.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Clarissa Miller
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 3, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                Creating a data visualisation UI kit
              </h3>
              <div role="button" className="py-4">
                <div className="mb-1 flex justify-between gap-1">
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxTwo(!lightboxTwo)}
                  >
                    <Image
                      className="max-w-full rounded-lg"
                      src="/img/ui/6.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                </div>
                <FsLightbox toggler={lightboxTwo} sources={['/img/ui/6.png']} />
              </div>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    12
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
            </Card>
          </div>

          <div className="flex flex-col gap-6">
            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/10.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Kendra Wilson
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 9, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                Iterating around elegance in UI
              </h3>
              <div role="button" className="py-4">
                <div className="mb-1 flex justify-between gap-1">
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxThree(!lightboxThree)}
                  >
                    <Image
                      className="max-w-full rounded-s-lg"
                      src="/img/ui/9.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxThree(!lightboxThree)}
                  >
                    <Image
                      className="max-w-full rounded-e-lg"
                      src="/img/ui/10.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                </div>
                <FsLightbox
                  toggler={lightboxThree}
                  sources={['/img/ui/9.png', '/img/ui/10.png']}
                />
              </div>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    12
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
            </Card>

            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/2.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Maya Piretti
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 7, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                Hot news about view transitions in UX
              </h3>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    2
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
            </Card>

            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/13.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Shane Mc Evans
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 5, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                5 tips about designing a great dashboard
              </h3>
              <div role="button" className="py-4">
                <div className="mb-1 flex justify-between gap-1">
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxFour(!lightboxFour)}
                  >
                    <Image
                      className="max-w-full rounded-lg"
                      src="/img/ui/7.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                </div>
                <FsLightbox
                  toggler={lightboxFour}
                  sources={['/img/ui/7.png']}
                />
              </div>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    3
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
              <div className="space-y-8 pt-6">
                <div className="flex gap-3">
                  <a className="block" href="#">
                    <Avatar src="/img/avatars/8.svg" size="xxs" />
                  </a>
                  <div className="space-y-2 font-sans">
                    <div>
                      <a
                        className="inline-block text-base font-medium text-muted-800 dark:text-muted-100"
                        href="#"
                      >
                        John Baxter
                      </a>
                      <span className="block text-xs text-muted-400">
                        5 hours ago
                      </span>
                    </div>
                    <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                      Lorem ipsum dolor sit amet, consectetur.
                    </p>
                    <div className="flex items-center gap-6">
                      <a
                        className="inline-flex w-10 items-center gap-1"
                        href="#"
                      >
                        <Icon
                          icon="mdi:heart"
                          className="h-5 w-5 text-danger-500"
                        />
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          5
                        </span>
                      </a>
                      <Button size="sm">Reply</Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex flex-col gap-6">
            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/25.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Melany Smith
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 4, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                About the next Tailwind CSS release
              </h3>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    2
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
            </Card>

            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/16.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Hermann Mayer
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 3, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                Designing components with consistency
              </h3>
              <div role="button" className="py-4">
                <div className="mb-1 flex justify-between gap-1">
                  <a
                    className="flex"
                    href="#"
                    onClick={() => setLightboxFive(!lightboxFive)}
                  >
                    <Image
                      className="max-w-full rounded-lg"
                      src="/img/ui/8.png"
                      height={750}
                      width={1260}
                      alt="Post image"
                    />
                  </a>
                </div>
                <FsLightbox
                  toggler={lightboxFive}
                  sources={['/img/ui/8.png']}
                />
              </div>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    31
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
            </Card>

            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/20.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Howard Stern
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 9, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                Tired of unmaintainable CSS classes
              </h3>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    6
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
            </Card>

            <Card color="contrast" className="flex flex-col p-6">
              <div className="flex items-center justify-between pb-6">
                <div className="flex w-full items-center gap-2">
                  <a className="relative block" href="#">
                    <Avatar src="/img/avatars/6.svg" size="sm" />
                  </a>
                  <div className="font-sans">
                    <a
                      className="inline-block text-base font-medium leading-tight text-muted-800 dark:text-muted-100"
                      href="#"
                    >
                      Mike Cohen
                    </a>
                    <span className="block text-xs text-muted-500 dark:text-muted-400">
                      October 11, 2023
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:bookmark-simple-duotone"
                        text="Bookmark Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Subscribe"
                        subtext="Subscribe to this post"
                      />

                      <ActionItem
                        icon="ph:warning-duotone"
                        text="Report"
                        subtext="Report this content"
                      />
                    </DropdownAction>
                  </div>
                </div>
              </div>
              <h3 className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
                Early bird seats have just popped!
              </h3>
              <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="py-4">
                <a className="inline-flex items-center gap-1" href="#">
                  <Icon icon="mdi:heart" className="h-5 w-5 text-danger-500" />
                  <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                    21
                  </span>
                </a>
              </div>
              <div className="relative flex items-center gap-2">
                <Input placeholder="Add a comment" />
                <Button color="primary">Publish</Button>
              </div>
            </Card>
          </div>
        </div>

        <div className="flex items-center justify-center py-16">
          <Button color="default" size="lg" className="w-48">
            Load more
          </Button>
        </div>
      </main>
    </Layout>
  );
};

export default ContentPosts;
