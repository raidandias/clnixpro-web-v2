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
import Textarea from '@/components/elements/form/textarea/Textarea';

import ListWidget from '@/components/widgets/ListWidget';
import ListWidgetItem from '@/components/widgets/ListWidgetItem';
import ActionWidget from '@/components/widgets/ActionWidget';

const Feed = () => {
  return (
    <Layout title="Feed" color="muted">
      <main className="flex flex-col gap-4 md:flex-row">
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-12 hidden md:col-span-3 lg:block">
            <div className="w-full">
              <ActionWidget
                image="/img/illustrations/characters-3.svg"
                title="Contribute"
                text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                buttons={
                  <Button
                    color="primary"
                    variant="solid"
                    className="!h-12 w-full"
                  >
                    Share Wisdom
                  </Button>
                }
              />
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 lg:col-span-5">
            <Card shape="smooth" color="contrast" className="w-full p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="hidden items-center gap-2 md:flex">
                  <Avatar
                    size="xs"
                    src="/img/avatars/3.svg"
                    alt="Your picture"
                  />
                  <div>
                    <p className="text-sm text-muted-700 dark:text-muted-100">
                      Publish
                    </p>
                    <p className="text-xs text-muted-400">
                      Write something about your day
                    </p>
                  </div>
                </div>
                <div className="actions flex items-center justify-end gap-1">
                  <button
                    type="button"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-primary-500 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                  >
                    <Icon
                      height={20}
                      width={20}
                      icon="ph:bell-simple-duotone"
                    />
                  </button>
                  <button
                    type="button"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-danger-500 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                  >
                    <Icon height={20} width={20} icon="ph:heart-duotone" />
                  </button>
                  <button
                    type="button"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-yellow-400 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                  >
                    <Icon height={20} width={20} icon="ph:smiley-duotone" />
                  </button>
                  <button
                    type="button"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-success-500 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                  >
                    <Icon height={20} width={20} icon="ph:map-pin-duotone" />
                  </button>
                </div>
              </div>
              <div className="mt-2 flex items-center">
                <Textarea
                  shape="smooth"
                  className="block flex-grow-[2]"
                  rows={3}
                  color="muted"
                  placeholder="Write something ..."
                />
              </div>
            </Card>
            <Card
              shape="smooth"
              color="contrast"
              className="relative z-[1] my-4 w-full font-sans"
            >
              <div className="p-6">
                <div className="mb-2 flex items-center gap-2">
                  <Avatar
                    size="xs"
                    src="/img/avatars/16.svg"
                    alt="Author photo"
                  />
                  <div className="text-sm leading-tight text-muted-800 dark:text-muted-100">
                    <span>
                      Posted by{' '}
                      <a
                        href="#"
                        className="text-primary-500 underline-offset-4 hover:underline"
                      >
                        Daniel Walsh
                      </a>
                    </span>
                    <span className="block text-xs text-muted-400">
                      45 minutes ago
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:eye-duotone"
                        text="View Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:pencil-duotone"
                        text="Edit Post"
                        subtext="Edit post details"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Notifications"
                        subtext="Manage notifications"
                      />
                      <ActionItem
                        icon="ph:trash-duotone"
                        text="Delete"
                        subtext="Delete this post"
                      />
                    </DropdownAction>
                  </div>
                </div>
                <div className="mt-4 font-sans text-base font-medium text-muted-800 dark:text-muted-100">
                  <a href="#" className="hover:opacity-80">
                    Starting a new design system
                  </a>
                </div>
                <p className="line-clamp-2 text-sm text-muted-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry Lorem Ipsum is simply dummy text Lorem
                  Ipsum sit dolor amet emetius et.
                </p>
              </div>
              <div className="mb-2 flex">
                <div className="relative w-full px-6">
                  <Image
                    height={280}
                    width={450}
                    className="max-h-[280px] w-full max-w-full rounded-lg object-cover"
                    src="/img/ui/5.png"
                    alt="Featured image"
                  />
                </div>
              </div>
              <div className="flex p-6">
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-danger-500"
                        icon="lucide:heart"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        31
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-muted-400"
                        icon="lucide:message-circle"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        5
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-muted-400"
                        icon="lucide:paperclip"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        1
                      </span>
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="group/link inline-flex items-center gap-1 text-sm text-primary-500 underline-offset-4 transition-colors duration-300 hover:underline"
                  >
                    <span>Read More</span>
                    <Icon
                      icon="lucide:arrow-right"
                      className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Card>
            <Card
              shape="smooth"
              color="contrast"
              className="relative z-[1] my-4 w-full font-sans"
            >
              <div className="p-6">
                <div className="mb-2 flex items-center gap-2">
                  <Avatar
                    size="xs"
                    src="/img/avatars/11.svg"
                    alt="Author photo"
                  />
                  <div className="text-sm leading-tight text-muted-800 dark:text-muted-100">
                    <span>
                      Posted by{' '}
                      <a
                        href="#"
                        className="text-primary-500 underline-offset-4 hover:underline"
                      >
                        Eddie Bricks
                      </a>
                    </span>
                    <span className="block text-xs text-muted-400">
                      3 hours ago
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:eye-duotone"
                        text="View Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:pencil-duotone"
                        text="Edit Post"
                        subtext="Edit post details"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Notifications"
                        subtext="Manage notifications"
                      />
                      <ActionItem
                        icon="ph:trash-duotone"
                        text="Delete"
                        subtext="Delete this post"
                      />
                    </DropdownAction>
                  </div>
                </div>
                <div className="mt-4 font-sans text-base font-medium text-muted-800 dark:text-muted-100">
                  <a href="#" className="hover:opacity-80">
                    How I built the company mobile UI kit
                  </a>
                </div>
                <p className="line-clamp-2 text-sm text-muted-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry Lorem Ipsum is simply dummy text Lorem
                  Ipsum sit dolor amet emetius et.
                </p>
              </div>
              <div className="mb-2 flex">
                <div className="relative w-full px-6">
                  <Image
                    height={280}
                    width={450}
                    className="max-h-[280px] w-full max-w-full rounded-lg object-cover"
                    src="/img/ui/9.png"
                    alt="Featured image"
                  />
                </div>
              </div>
              <div className="flex p-6">
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-danger-500"
                        icon="lucide:heart"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        22
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-muted-400"
                        icon="lucide:message-circle"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        11
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-muted-400"
                        icon="lucide:paperclip"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        4
                      </span>
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="group/link inline-flex items-center gap-1 text-sm text-primary-500 underline-offset-4 transition-colors duration-300 hover:underline"
                  >
                    <span>Read More</span>
                    <Icon
                      icon="lucide:arrow-right"
                      className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Card>
            <Card
              shape="smooth"
              color="contrast"
              className="relative z-[1] my-4 w-full font-sans"
            >
              <div className="p-6">
                <div className="mb-2 flex items-center gap-2">
                  <Avatar
                    size="xs"
                    src="/img/avatars/25.svg"
                    alt="Author photo"
                  />
                  <div className="text-sm leading-tight text-muted-800 dark:text-muted-100">
                    <span>
                      Posted by{' '}
                      <a
                        href="#"
                        className="text-primary-500 underline-offset-4 hover:underline"
                      >
                        Melany Wright
                      </a>
                    </span>
                    <span className="block text-xs text-muted-400">
                      8 hours ago
                    </span>
                  </div>
                  <div className="z-50 ms-auto">
                    <DropdownAction orientation="end">
                      <ActionItem
                        icon="ph:eye-duotone"
                        text="View Post"
                        subtext="Open this post"
                      />
                      <ActionItem
                        icon="ph:pencil-duotone"
                        text="Edit Post"
                        subtext="Edit post details"
                      />
                      <ActionItem
                        icon="ph:bell-simple-duotone"
                        text="Notifications"
                        subtext="Manage notifications"
                      />
                      <ActionItem
                        icon="ph:trash-duotone"
                        text="Delete"
                        subtext="Delete this post"
                      />
                    </DropdownAction>
                  </div>
                </div>
                <div className="mt-4 font-sans text-base font-medium text-muted-800 dark:text-muted-100">
                  <a href="#" className="hover:opacity-80">
                    Best practices for data analytics UI
                  </a>
                </div>
                <p className="line-clamp-2 text-sm text-muted-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry Lorem Ipsum is simply dummy text Lorem
                  Ipsum sit dolor amet emetius et.
                </p>
              </div>
              <div className="mb-2 flex">
                <div className="relative w-full px-6">
                  <Image
                    height={280}
                    width={450}
                    className="max-h-[280px] w-full max-w-full rounded-lg object-cover"
                    src="/img/ui/13.png"
                    alt="Featured image"
                  />
                </div>
              </div>
              <div className="flex p-6">
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-danger-500"
                        icon="lucide:heart"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        7
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-muted-400"
                        icon="lucide:message-circle"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        9
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon
                        className="h-4 w-4 fill-current text-muted-400"
                        icon="lucide:paperclip"
                      />
                      <span className="text-sm text-muted-800 dark:text-muted-100">
                        0
                      </span>
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="group/link inline-flex items-center gap-1 text-sm text-primary-500 underline-offset-4 transition-colors duration-300 hover:underline"
                  >
                    <span>Read More</span>
                    <Icon
                      icon="lucide:arrow-right"
                      className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Card>
            <div className="py-5 text-center">
              <Button className="!mx-auto !flex !w-full !max-w-[150px]">
                Load more
              </Button>
            </div>
          </div>
          <div className="col-span-12 md:col-span-5 lg:col-span-4">
            <div className="flex w-full flex-col gap-3">
              <ListWidget title="Network">
                <ListWidgetItem
                  href="#"
                  title="Andrew Higgins"
                  text="Software Engineer"
                  avatar="/img/avatars/13.svg"
                />
                <ListWidgetItem
                  href="#"
                  title="Anna Lopez"
                  text="Product Manager"
                  avatar="/img/avatars/24.svg"
                />
                <ListWidgetItem
                  href="#"
                  title="Kendra Wilson"
                  text="Project Manager"
                  avatar="/img/avatars/10.svg"
                />
                <ListWidgetItem
                  href="#"
                  title="Maya Piretti"
                  text="Web Developer"
                  avatar="/img/avatars/2.svg"
                />
                <ListWidgetItem
                  href="#"
                  title="Mike Delano"
                  text="Backend Developer"
                  avatar="/img/avatars/6.svg"
                />
              </ListWidget>
              <ListWidget title="Topics">
                <ListWidgetItem
                  href="#"
                  title="Startups"
                  text="179 posts"
                  avatar={
                    <IconBox
                      icon="ph:rocket-duotone"
                      size="sm"
                      variant="pastel"
                      color="primary"
                    />
                  }
                />
                <ListWidgetItem
                  href="#"
                  title="Equipment"
                  text="110 posts"
                  avatar={
                    <IconBox
                      icon="ph:mouse-duotone"
                      size="sm"
                      variant="pastel"
                      color="success"
                    />
                  }
                />
                <ListWidgetItem
                  href="#"
                  title="Support"
                  text="148 posts"
                  avatar={
                    <IconBox
                      icon="ph:lifebuoy-duotone"
                      size="sm"
                      variant="pastel"
                      color="info"
                    />
                  }
                />
                <ListWidgetItem
                  href="#"
                  title="Royalties"
                  text="15 posts"
                  avatar={
                    <IconBox
                      icon="ph:crown-duotone"
                      size="sm"
                      variant="pastel"
                      color="warning"
                    />
                  }
                />
                <ListWidgetItem
                  href="#"
                  title="Experiments"
                  text="61 posts"
                  avatar={
                    <IconBox
                      icon="ph:flask-duotone"
                      size="sm"
                      variant="pastel"
                      color="danger"
                    />
                  }
                />
              </ListWidget>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Feed;
