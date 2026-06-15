import React, { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import FsLightbox from 'fslightbox-react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import Tag from '@/components/elements/base/tag/Tag';
import Textarea from '@/components/elements/form/textarea/Textarea';

const ContentStories = () => {
  const [lightboxOne, setLightboxOne] = useState(false);
  const [lightboxTwo, setLightboxTwo] = useState(false);
  const [lightboxThree, setLightboxThree] = useState(false);
  return (
    <Layout title="Stories feed" color="muted">
      <main>
        <div className="mb-10 flex justify-between overflow-x-auto lg:overflow-x-hidden">
          <ul className="flex flex-shrink-0 items-center gap-x-6">
            <li>
              <button
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-muted-200 text-muted-500 transition-colors duration-300 hover:bg-muted-300/70 dark:bg-muted-700/70 dark:text-muted-100 dark:hover:bg-muted-700">
                  <Icon icon="lucide:plus" className="h-4 w-4" />
                </span>
              </button>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/2.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/10.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/15.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/24.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/14.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/25.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/19.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/18.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/16.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/20.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/4.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/21.svg" />
              </div>
            </li>
            <li>
              <div
                role="button"
                className="relative flex h-16 w-16 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 hover:border-primary-500 dark:border-muted-700 dark:hover:border-primary-500"
              >
                <Avatar size="sm" src="/img/avatars/23.svg" />
              </div>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-12">
          <div className="col-span-12 hidden md:col-span-3 lg:block ltablet:block">
            <aside className="z-20 flex-shrink-0 space-y-2 overflow-y-auto pe-8">
              <div className="flex">
                <a
                  href="#"
                  className="relative flex h-11 w-full flex-row items-center gap-2 rounded-e-lg border-s-2 border-transparent px-4 font-sans text-muted-500 transition-colors duration-300 hover:border-primary-500 hover:bg-muted-200 hover:text-muted-800 focus:outline-none dark:text-muted-400 dark:hover:bg-muted-800/80 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:house-duotone" className="h-5 w-5" />
                  <span className="text-sm tracking-wide">Home</span>
                </a>
              </div>
              <div className="flex">
                <a
                  href="#"
                  className="relative flex h-11 w-full flex-row items-center gap-2 rounded-e-lg border-s-2 border-transparent px-4 font-sans text-muted-500 transition-colors duration-300 hover:border-primary-500 hover:bg-muted-200 hover:text-muted-800 focus:outline-none dark:text-muted-400 dark:hover:bg-muted-800/80 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:bell-duotone" className="h-5 w-5" />
                  <span className="text-sm tracking-wide">Notifications</span>
                  <Tag
                    variant="pastel"
                    shape="full"
                    color="danger"
                    className="ms-auto scale-90 font-medium"
                  >
                    1.2k
                  </Tag>
                </a>
              </div>
              <div className="flex">
                <a
                  href="#"
                  className="relative flex h-11 w-full flex-row items-center gap-2 rounded-e-lg border-s-2 border-transparent px-4 font-sans text-muted-500 transition-colors duration-300 hover:border-primary-500 hover:bg-muted-200 hover:text-muted-800 focus:outline-none dark:text-muted-400 dark:hover:bg-muted-800/80 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:chat-centered-duotone" className="h-5 w-5" />
                  <span className="text-sm tracking-wide">Messages</span>
                </a>
              </div>
              <div className="flex">
                <a
                  href="#"
                  className="relative flex h-11 w-full flex-row items-center gap-2 rounded-e-lg border-s-2 border-transparent px-4 font-sans text-muted-500 transition-colors duration-300 hover:border-primary-500 hover:bg-muted-200 hover:text-muted-800 focus:outline-none dark:text-muted-400 dark:hover:bg-muted-800/80 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:users-duotone" className="h-5 w-5" />
                  <span className="text-sm tracking-wide">Network</span>
                  <Tag
                    variant="pastel"
                    shape="full"
                    color="success"
                    className="ms-auto scale-90 font-medium"
                  >
                    15
                  </Tag>
                </a>
              </div>
              <div className="flex">
                <a
                  href="#"
                  className="relative flex h-11 w-full flex-row items-center gap-2 rounded-e-lg border-s-2 border-transparent px-4 font-sans text-muted-500 transition-colors duration-300 hover:border-primary-500 hover:bg-muted-200 hover:text-muted-800 focus:outline-none dark:text-muted-400 dark:hover:bg-muted-800/80 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:clipboard-duotone" className="h-5 w-5" />
                  <span className="text-sm tracking-wide">Lists</span>
                </a>
              </div>
              <div className="flex">
                <a
                  href="#"
                  className="relative flex h-11 w-full flex-row items-center gap-2 rounded-e-lg border-s-2 border-transparent px-4 font-sans text-muted-500 transition-colors duration-300 hover:border-primary-500 hover:bg-muted-200 hover:text-muted-800 focus:outline-none dark:text-muted-400 dark:hover:bg-muted-800/80 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:user-duotone" className="h-5 w-5" />
                  <span className="text-sm tracking-wide">Profile</span>
                </a>
              </div>
              <div className="flex">
                <a
                  href="#"
                  className="relative flex h-11 w-full flex-row items-center gap-2 rounded-e-lg border-s-2 border-transparent px-4 font-sans text-muted-500 transition-colors duration-300 hover:border-primary-500 hover:bg-muted-200 hover:text-muted-800 focus:outline-none dark:text-muted-400 dark:hover:bg-muted-800/80 dark:hover:text-muted-100"
                >
                  <Icon icon="ph:gear-six-duotone" className="h-5 w-5" />
                  <span className="text-sm tracking-wide">Settings</span>
                </a>
              </div>
            </aside>
          </div>

          <div className="col-span-12 space-y-6 lg:col-span-6 ltablet:col-span-6">
            <Card color="contrast" className="p-4">
              <form>
                <Textarea
                  placeholder="Write something..."
                  color="muted"
                  rows={2}
                />
                <div className="mt-2 flex justify-between">
                  <div className="flex gap-2">
                    <IconButton
                      size="sm"
                      shape="full"
                      variant="pastel"
                      color="primary"
                    >
                      <Icon icon="ph:image-duotone" className="h-5 w-5" />
                    </IconButton>
                    <IconButton
                      size="sm"
                      shape="full"
                      variant="pastel"
                      color="primary"
                    >
                      <Icon icon="ph:map-pin-duotone" className="h-5 w-5" />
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
                    <span>Publish</span>
                    <Icon icon="lucide:send" className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </Card>

            <Card color="contrast">
              <div className="mx-3 flex items-center gap-2 px-2 py-3">
                <div className="h-auto w-auto rounded-full">
                  <Avatar size="sm" src="/img/avatars/15.svg" />
                </div>
                <div className="flex flex-col font-sans">
                  <span className="text-sm font-medium text-muted-600 dark:text-muted-100">
                    Josh Krapinsky
                  </span>
                  <div className="mt-1 flex w-full space-x-1">
                    <a
                      href="#"
                      className="cursor-pointer text-xs text-primary-500 underline-offset-4 hover:underline"
                    >
                      UI/UX Design
                    </a>
                    <span className="text-xs font-thin text-muted-400">
                      • 30 seconds ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-b border-muted-100 dark:border-muted-800"></div>
              <div className="mx-3 mb-7 mt-6 px-2 text-sm font-medium text-muted-400">
                <div className="col-span-2 grid grid-cols-6   gap-2  ">
                  <div
                    role="button"
                    className="col-span-3 overflow-hidden rounded-xl"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="h-full w-full object-cover "
                      src="/img/ui/1.png"
                      alt=""
                      height={200}
                      width={735}
                    />
                  </div>
                  <div
                    role="button"
                    className="relative col-span-3 cursor-pointer overflow-hidden rounded-xl"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="h-full w-full object-cover  "
                      src="/img/ui/2.png"
                      alt=""
                      height={200}
                      width={1399}
                    />
                  </div>
                  <div
                    role="button"
                    className="relative col-span-2 cursor-pointer overflow-hidden rounded-xl"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="h-full w-full object-cover "
                      src="/img/ui/3.png"
                      alt=""
                      height={200}
                      width={1470}
                    />
                  </div>
                  <div
                    role="button"
                    className="relative col-span-2 cursor-pointer overflow-hidden rounded-xl"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="h-full w-full object-cover "
                      src="/img/ui/4.png"
                      alt=""
                      height={200}
                      width={687}
                    />
                  </div>
                  <div
                    role="button"
                    className="relative col-span-2 cursor-pointer overflow-hidden rounded-xl"
                    onClick={() => setLightboxOne(!lightboxOne)}
                  >
                    <Image
                      className="h-full w-full object-cover "
                      src="/img/ui/5.png"
                      alt=""
                      height={200}
                      width={765}
                    />
                  </div>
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
              <div className="font-sans">
                <div className="mx-3 mb-2  px-2 font-medium text-muted-800 dark:text-muted-100">
                  We&lsquo;ve published 5 new UI kits
                </div>
                <div className="mx-3 mb-6 max-w-xl px-2 text-sm text-muted-500">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the
                  industry&lsquo;s standard dummy text ever since the 1500
                </div>
              </div>
              <div className="mb-4 flex justify-start border-t border-muted-100 dark:border-muted-800">
                <div className="mt-1 flex w-full gap-2 ps-5 pt-2">
                  <IconButton size="sm" shape="full">
                    <Icon
                      icon="ph:bookmark-simple-duotone"
                      className="h-4 w-4"
                    />
                  </IconButton>
                  <div className="flex items-center">
                    <Avatar size="xxs" src="/img/avatars/10.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/25.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/2.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/24.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/7.svg" overlaps />
                  </div>
                </div>
                <div className="mt-1 flex w-full justify-end gap-2 pe-5 pt-2">
                  <IconButton size="sm" shape="full">
                    <Icon icon="ph:share-duotone" className="h-4 w-4" />
                  </IconButton>
                  <IconButton size="sm" shape="full">
                    <Icon icon="ph:heart-duotone" className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
              <div className="flex w-full border-t border-muted-100 dark:border-muted-800">
                <div className="mx-5 mt-3 flex flex-row font-sans text-xs">
                  <div className="mb-2 me-4 flex items-center rounded-md font-normal text-muted-500 dark:text-muted-400">
                    <span>Comments:</span>
                    <div className="text-ms ms-1 text-muted-400"> 30</div>
                  </div>
                  <div className="mb-2 me-4 flex items-center rounded-md font-normal text-muted-500 dark:text-muted-400">
                    <span>Views:</span>
                    <div className="text-ms ms-1 text-muted-400"> 60k</div>
                  </div>
                </div>
                <div className="mx-5 mt-3 flex w-full justify-end text-xs">
                  <div className="mb-2 me-4 flex items-center rounded-md text-muted-500 dark:text-muted-400">
                    <span>Likes:</span>
                    <div className="text-ms ms-1  text-muted-400"> 120k</div>
                  </div>
                </div>
              </div>

              <div className="relative flex w-full items-center gap-3 overflow-hidden p-4 text-muted-600 focus-within:text-muted-400">
                <Avatar size="xs" src="/img/avatars/15.svg" />
                <Input
                  placeholder="Post a comment..."
                  color="muted"
                  shape="full"
                />
                <div className="absolute end-5 top-5 z-[1]">
                  <Button size="sm" color="primary" shape="full">
                    Publish
                  </Button>
                </div>
              </div>
            </Card>

            <Card color="contrast">
              <div className="mx-3 flex items-center gap-2 px-2 py-3">
                <div className="h-auto w-auto rounded-full">
                  <Avatar size="sm" src="/img/avatars/20.svg" />
                </div>
                <div className="flex flex-col font-sans">
                  <span className="text-sm font-medium text-muted-600 dark:text-muted-100">
                    Howard Stern
                  </span>
                  <div className="mt-1 flex w-full space-x-1">
                    <a
                      href="#"
                      className="cursor-pointer text-xs text-primary-500 underline-offset-4 hover:underline"
                    >
                      Social Media
                    </a>
                    <span className="text-xs font-thin text-muted-400">
                      • 2 hours ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-b border-muted-100 dark:border-muted-800"></div>
              <div className="mx-3 mb-7 mt-6 px-2 text-sm font-medium text-muted-400">
                <div className="col-span-2">
                  <div
                    role="button"
                    className="col-span-3 overflow-hidden rounded-xl"
                    onClick={() => setLightboxTwo(!lightboxTwo)}
                  >
                    <Image
                      className="h-full w-full object-cover "
                      src="/img/ui/13.png"
                      alt=""
                      height={200}
                      width={735}
                    />
                  </div>
                </div>
                <FsLightbox
                  toggler={lightboxTwo}
                  sources={['/img/ui/13.png']}
                />
              </div>
              <div className="font-sans">
                <div className="mx-3 mb-2  px-2 font-medium text-muted-800 dark:text-muted-100">
                  The renewal of social media platforms
                </div>
                <div className="mx-3 mb-6 max-w-xl px-2 text-sm text-muted-500">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the
                  industry&lsquo;s standard dummy text ever since the 1500
                </div>
              </div>
              <div className="mb-4 flex justify-start border-t border-muted-100 dark:border-muted-800">
                <div className="mt-1 flex w-full gap-2 ps-5 pt-2">
                  <IconButton size="sm" shape="full">
                    <Icon
                      icon="ph:bookmark-simple-duotone"
                      className="h-4 w-4"
                    />
                  </IconButton>
                  <div className="flex items-center">
                    <Avatar size="xxs" src="/img/avatars/15.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/10.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/19.svg" overlaps />
                  </div>
                </div>
                <div className="mt-1 flex w-full justify-end gap-2 pe-5 pt-2">
                  <IconButton size="sm" shape="full">
                    <Icon icon="ph:share-duotone" className="h-4 w-4" />
                  </IconButton>
                  <IconButton size="sm" shape="full">
                    <Icon icon="ph:heart-duotone" className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
              <div className="flex w-full border-t border-muted-100 dark:border-muted-800">
                <div className="mx-5 mt-3 flex flex-row font-sans text-xs">
                  <div className="mb-2 me-4 flex items-center rounded-md font-normal text-muted-500 dark:text-muted-400">
                    <span>Comments:</span>
                    <div className="text-ms ms-1 text-muted-400"> 2</div>
                  </div>
                  <div className="mb-2 me-4 flex items-center rounded-md font-normal text-muted-500 dark:text-muted-400">
                    <span>Views:</span>
                    <div className="text-ms ms-1 text-muted-400"> 4k</div>
                  </div>
                </div>
                <div className="mx-5 mt-3 flex w-full justify-end text-xs">
                  <div className="mb-2 me-4 flex items-center rounded-md text-muted-500 dark:text-muted-400">
                    <span>Likes:</span>
                    <div className="text-ms ms-1  text-muted-400"> 47</div>
                  </div>
                </div>
              </div>

              <div className="relative flex w-full items-center gap-3 overflow-hidden p-4 text-muted-600 focus-within:text-muted-400">
                <Avatar size="xs" src="/img/avatars/20.svg" />
                <Input
                  placeholder="Post a comment..."
                  color="muted"
                  shape="full"
                />
                <div className="absolute end-5 top-5 z-[1]">
                  <Button size="sm" color="primary" shape="full">
                    Publish
                  </Button>
                </div>
              </div>
            </Card>

            <Card color="contrast">
              <div className="mx-3 flex items-center gap-2 px-2 py-3">
                <div className="h-auto w-auto rounded-full">
                  <Avatar size="sm" src="/img/avatars/16.svg" />
                </div>
                <div className="flex flex-col font-sans">
                  <span className="text-sm font-medium text-muted-600 dark:text-muted-100">
                    Hermann Mayer
                  </span>
                  <div className="mt-1 flex w-full space-x-1">
                    <a
                      href="#"
                      className="cursor-pointer text-xs text-primary-500 underline-offset-4 hover:underline"
                    >
                      Web developer
                    </a>
                    <span className="text-xs font-thin text-muted-400">
                      • 5 hours ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-b border-muted-100 dark:border-muted-800"></div>
              <div className="mx-3 mb-7 mt-6 px-2 text-sm font-medium text-muted-400">
                <div className="col-span-2 grid grid-cols-6   gap-2  ">
                  <div
                    role="button"
                    className="col-span-3 overflow-hidden rounded-xl"
                    onClick={() => setLightboxThree(!lightboxThree)}
                  >
                    <Image
                      className="h-full w-full object-cover "
                      src="/img/ui/9.png"
                      alt=""
                      height={200}
                      width={735}
                    />
                  </div>
                  <div
                    role="button"
                    className="relative col-span-3 cursor-pointer overflow-hidden rounded-xl"
                    onClick={() => setLightboxThree(!lightboxThree)}
                  >
                    <Image
                      className="h-full w-full object-cover  "
                      src="/img/ui/11.png"
                      alt=""
                      height={200}
                      width={1399}
                    />
                  </div>
                </div>
                <FsLightbox
                  toggler={lightboxThree}
                  sources={['/img/ui/9.png', '/img/ui/11.png']}
                />
              </div>
              <div className="font-sans">
                <div className="mx-3 mb-2  px-2 font-medium text-muted-800 dark:text-muted-100">
                  8 tips to improve the consistency of your UI kits
                </div>
                <div className="mx-3 mb-6 max-w-xl px-2 text-sm text-muted-500">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the
                  industry&lsquo;s standard dummy text ever since the 1500
                </div>
              </div>
              <div className="mb-4 flex justify-start border-t border-muted-100 dark:border-muted-800">
                <div className="mt-1 flex w-full gap-2 ps-5 pt-2">
                  <IconButton size="sm" shape="full">
                    <Icon
                      icon="ph:bookmark-simple-duotone"
                      className="h-4 w-4"
                    />
                  </IconButton>
                  <div className="flex items-center">
                    <Avatar size="xxs" src="/img/avatars/2.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/3.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/17.svg" overlaps />
                    <Avatar size="xxs" src="/img/avatars/25.svg" overlaps />
                  </div>
                </div>
                <div className="mt-1 flex w-full justify-end gap-2 pe-5 pt-2">
                  <IconButton size="sm" shape="full">
                    <Icon icon="ph:share-duotone" className="h-4 w-4" />
                  </IconButton>
                  <IconButton size="sm" shape="full">
                    <Icon icon="ph:heart-duotone" className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
              <div className="flex w-full border-t border-muted-100 dark:border-muted-800">
                <div className="mx-5 mt-3 flex flex-row font-sans text-xs">
                  <div className="mb-2 me-4 flex items-center rounded-md font-normal text-muted-500 dark:text-muted-400">
                    <span>Comments:</span>
                    <div className="text-ms ms-1 text-muted-400"> 21</div>
                  </div>
                  <div className="mb-2 me-4 flex items-center rounded-md font-normal text-muted-500 dark:text-muted-400">
                    <span>Views:</span>
                    <div className="text-ms ms-1 text-muted-400"> 21k</div>
                  </div>
                </div>
                <div className="mx-5 mt-3 flex w-full justify-end text-xs">
                  <div className="mb-2 me-4 flex items-center rounded-md text-muted-500 dark:text-muted-400">
                    <span>Likes:</span>
                    <div className="text-ms ms-1  text-muted-400"> 11k</div>
                  </div>
                </div>
              </div>

              <div className="relative flex w-full items-center gap-3 overflow-hidden p-4 text-muted-600 focus-within:text-muted-400">
                <Avatar size="xs" src="/img/avatars/16.svg" />
                <Input
                  placeholder="Post a comment..."
                  color="muted"
                  shape="full"
                />
                <div className="absolute end-5 top-5 z-[1]">
                  <Button size="sm" color="primary" shape="full">
                    Publish
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-3 ltablet:col-span-3">
            <div className="pt-6 lg:ps-8 lg:pt-0 ltablet:ps-8 ltablet:pt-0">
              <Input
                icon="lucide:search"
                placeholder="Search..."
                shape="full"
              />
              <div className="py-6 ps-2">
                <div className="mb-6">
                  <h4 className="font-sans text-xs uppercase text-muted-400">
                    Suggested accounts
                  </h4>
                </div>
                <div>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-2">
                      <Avatar size="xxs" src="/img/avatars/10.svg" />
                      <div className="flex flex-col font-sans">
                        <span className="text-sm font-medium text-muted-600 dark:text-muted-100">
                          Kendra Wilson
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            Tech enthusiast
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <IconButton size="sm">
                          <Icon icon="lucide:plus" className="h-4 w-4" />
                        </IconButton>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <Avatar size="xxs" src="/img/avatars/14.svg" />
                      <div className="flex flex-col font-sans">
                        <span className="text-sm font-medium text-muted-600 dark:text-muted-100">
                          Mark Simmels
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            Software engineer
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <IconButton size="sm">
                          <Icon icon="lucide:plus" className="h-4 w-4" />
                        </IconButton>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <Avatar size="xxs" src="/img/avatars/23.svg" />
                      <div className="flex flex-col font-sans">
                        <span className="text-sm font-medium text-muted-600 dark:text-muted-100">
                          Andrew Flochs
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            Web developer
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <IconButton size="sm">
                          <Icon icon="lucide:plus" className="h-4 w-4" />
                        </IconButton>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <Avatar size="xxs" src="/img/avatars/24.svg" />
                      <div className="flex flex-col font-sans">
                        <span className="text-sm font-medium text-muted-600 dark:text-muted-100">
                          Anna Lopez
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            Sales manager
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <IconButton size="sm">
                          <Icon icon="lucide:plus" className="h-4 w-4" />
                        </IconButton>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="py-6 ps-2">
                <div className="mb-6">
                  <h4 className="font-sans text-xs uppercase text-muted-400">
                    Currently trending
                  </h4>
                </div>
                <div>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-2">
                      <div className="flex flex-col font-sans">
                        <span className="text-base font-medium text-muted-600 dark:text-muted-100">
                          #real_politics
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            6,543 posts
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <Button size="sm">View</Button>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex flex-col font-sans">
                        <span className="text-base font-medium text-muted-600 dark:text-muted-100">
                          #nextjs_apps
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            2,112 posts
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <Button size="sm">View</Button>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex flex-col font-sans">
                        <span className="text-base font-medium text-muted-600 dark:text-muted-100">
                          #open_source
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            1,443 posts
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <Button size="sm">View</Button>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex flex-col font-sans">
                        <span className="text-base font-medium text-muted-600 dark:text-muted-100">
                          #new_world_order
                        </span>
                        <div className="flex w-full">
                          <span className="text-xs font-thin text-muted-400">
                            984 posts
                          </span>
                        </div>
                      </div>
                      <div className="ms-auto">
                        <Button size="sm">View</Button>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ContentStories;
