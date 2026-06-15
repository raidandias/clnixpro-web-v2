import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';

const ContactDetails = () => {
  return (
    <Layout title="Contact Details" color="muted">
      <main className="mx-auto max-w-7xl">
        <div className="grid w-full grid-cols-12 gap-6">
          <div className="col-span-12 space-y-6 lg:col-span-4 ltablet:col-span-4">
            <div>
              <div className="flex flex-col lg:flex-row ltablet:flex-row">
                <div className="relative mx-auto h-24 w-24 lg:mx-0 ltablet:mx-0">
                  <Avatar
                    size="xl"
                    shape="straight"
                    mask="blob"
                    src="/img/avatars/15.svg"
                  />
                  <div className="absolute bottom-0 end-0 flex h-9 w-9 items-center justify-center rounded-full bg-white">
                    <div className="flex h-8 w-8 items-center justify-center">
                      <Icon icon="circle-flags:us" className="h-8 w-8" />
                    </div>
                  </div>
                </div>
                <div className="mx-4 flex w-full flex-col justify-center text-center lg:text-start ltablet:text-start">
                  <h2 className="relative flex items-center justify-center gap-2 lg:justify-start ltablet:justify-start">
                    <span className="text-lg font-medium text-muted-800 dark:text-muted-100">
                      Josh Meyers
                    </span>
                    <span className="text-sm text-muted-500 dark:text-muted-400">
                      (He/Him)
                    </span>
                  </h2>
                  <ul className="text-sm text-muted-500 dark:text-muted-400">
                    <li>New York (NY), USA </li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 w-full text-center lg:text-start ltablet:text-start">
                <p className="text-sm text-muted-500 dark:text-muted-400 ptablet:mx-auto ptablet:max-w-lg">
                  Iam a passionate web designer hailing from the bustling
                  streets of New York City. With a keen eye for aesthetics and a
                  knack for turning creative visions into stunning digital
                  realities and beautiful projects.
                </p>
              </div>
            </div>
            <div className="w-full text-center lg:text-start ltablet:text-start">
              <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                Connect with Josh
              </h3>
              <div className="flex justify-center gap-3 lg:justify-start ltablet:justify-start">
                <Button color="primary">
                  <Icon icon="lucide:user-plus" />
                  <span>Add to Friends</span>
                </Button>
                <Button color="muted">
                  <Icon icon="lucide:mail" />
                  <span>Send Message</span>
                </Button>
              </div>
            </div>
            <Card color="mutedContrast" className="p-8">
              <ul className="space-y-6">
                <li className="flex gap-3">
                  <Icon
                    icon="ph:heartbeat-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      General
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      I like technology, building websites and webapps,
                      that&lsquo;s me in a nutshell!
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:cassette-tape-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Music
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Little bit of everything: Rock, Metal, Country, Rap - you
                      name it!
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:film-strip-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Movies
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Big fan of Alfonso Cuarón, Park Chan-wook, Robert Eggers,
                      and Sono Sion
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:television-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Television
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      I like a lot of animated shows: Bojack Horseman, Avatar:
                      The Last Airbender, Gravity Falls, Over the Garden Wall
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:book-open-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Books
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Currently reading &quot;Solutions and Other Problems&quot;
                      by Allie Brosh!
                    </p>
                  </div>
                </li>
              </ul>
            </Card>
            <Card color="contrast" className="p-6">
              <p className="mb-4 font-sans text-base font-normal text-muted-800 dark:text-muted-100">
                Preferred topics
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag shape="curved" color="muted">
                  Politics
                </Tag>
                <Tag shape="curved" color="muted">
                  Economy
                </Tag>
                <Tag shape="curved" color="muted">
                  History
                </Tag>
                <Tag shape="curved" color="primary" variant="pastel">
                  Marketing
                </Tag>
                <Tag shape="curved" color="primary" variant="pastel">
                  Management
                </Tag>
                <Tag shape="curved" color="muted">
                  Business
                </Tag>
                <Tag shape="curved" color="muted">
                  E-Learning
                </Tag>
                <Tag shape="curved" color="primary" variant="pastel">
                  Startups
                </Tag>
              </div>
            </Card>
            <Card color="contrast" className="p-8">
              <ul className="space-y-6">
                <li className="flex gap-3">
                  <Icon
                    icon="ph:users-four-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Status
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Josh is currently married and has 2 children.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:atom-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Here for
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Networking, Job opportnities, Friends
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:sparkle-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Zodiac Sign
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Scorpio
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:wine-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Smokes/Drinks
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      No/No
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Icon
                    icon="ph:suitcase-duotone"
                    className="h-6 w-6 shrink-0 text-muted-500"
                  />
                  <div>
                    <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Occupation
                    </h3>
                    <p className="text-sm text-muted-500 dark:text-muted-400">
                      Software Engineer
                    </p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
          <div className="col-span-12 space-y-6 lg:col-span-8 ltablet:col-span-8">
            <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
              <div className="rounded-xl bg-muted-200 p-4 dark:bg-muted-950/40 md:p-8">
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-base font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Latest Posts
                    </h2>
                    <div className="flex justify-end">
                      <ButtonLink href="#" size="sm">
                        <span>View All</span>
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <Link href="#" className="group/blog-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-4 group-hover/blog-card:border-primary-500"
                      >
                        <div className="relative mb-4">
                          <Image
                            className="h-48 w-full rounded-xl object-cover object-center"
                            src="/img/ui/8.png"
                            alt=""
                            width={800}
                            height={600}
                          />
                          <div className="absolute start-3 top-3">
                            <Tag shape="full">
                              <Icon
                                icon="mdi:heart"
                                className="h-4 w-4 text-danger-500"
                              />
                              <span>2.1k likes</span>
                            </Tag>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h3 className="line-clamp-1 text-base font-medium text-muted-800 dark:text-muted-100">
                            How UX designers are changing the web everyday
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:line-clamp-3">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Quam, dolorem fuga at placeat sunt sed a
                            aspernatur ducimus nisi.
                          </p>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/blog-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-4 group-hover/blog-card:border-primary-500"
                      >
                        <div className="relative mb-4">
                          <Image
                            className="h-48 w-full rounded-xl object-cover object-center"
                            src="/img/ui/12.png"
                            alt=""
                            width={800}
                            height={600}
                          />
                          <div className="absolute start-3 top-3">
                            <Tag shape="full">
                              <Icon
                                icon="mdi:heart"
                                className="h-4 w-4 text-danger-500"
                              />
                              <span>311 likes</span>
                            </Tag>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h3 className="line-clamp-1 text-base font-medium text-muted-800 dark:text-muted-100">
                            Making a specialized UI kit for publishing and
                            social media
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:line-clamp-3">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Quam, dolorem fuga at placeat sunt sed a
                            aspernatur ducimus nisi.
                          </p>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/blog-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-4 group-hover/blog-card:border-primary-500"
                      >
                        <div className="relative mb-4">
                          <Image
                            className="h-48 w-full rounded-xl object-cover object-center"
                            src="/img/ui/13.png"
                            alt=""
                            width={800}
                            height={600}
                          />
                          <div className="absolute start-3 top-3">
                            <Tag shape="full">
                              <Icon
                                icon="mdi:heart"
                                className="h-4 w-4 text-danger-500"
                              />
                              <span>1.2k likes</span>
                            </Tag>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h3 className="line-clamp-1 text-base font-medium text-muted-800 dark:text-muted-100">
                            Using colors in UX design to create emotions and
                            brand success
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:line-clamp-3">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Quam, dolorem fuga at placeat sunt sed a
                            aspernatur ducimus nisi.
                          </p>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/blog-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-4 group-hover/blog-card:border-primary-500"
                      >
                        <div className="relative mb-4">
                          <Image
                            className="h-48 w-full rounded-xl object-cover object-center"
                            src="/img/ui/15.png"
                            alt=""
                            width={800}
                            height={600}
                          />
                          <div className="absolute start-3 top-3">
                            <Tag shape="full">
                              <Icon
                                icon="mdi:heart"
                                className="h-4 w-4 text-danger-500"
                              />
                              <span>287 likes</span>
                            </Tag>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h3 className="line-clamp-1 text-base font-medium text-muted-800 dark:text-muted-100">
                            Using gradients to bring life to your UI designs
                          </h3>
                          <p className="text-sm text-muted-500 dark:text-muted-400 ltablet:line-clamp-3">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Quam, dolorem fuga at placeat sunt sed a
                            aspernatur ducimus nisi.
                          </p>
                        </div>
                      </Card>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
              <div className="rounded-xl bg-muted-200 p-4 dark:bg-muted-950/40 md:p-8">
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-base font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Network
                    </h2>
                    <div className="flex justify-end">
                      <ButtonLink href="#" size="sm">
                        <span>All Friends</span>
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/10.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:us"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Kendra Wilson</h5>
                            <p className="text-xs text-muted-400">
                              Los Angeles, CA
                            </p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/11.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:us"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Paul Wilson</h5>
                            <p className="text-xs text-muted-400">
                              Los Angeles, CA
                            </p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/4.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:br"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Lana Henriks</h5>
                            <p className="text-xs text-muted-400">
                              Rio de Janeiro
                            </p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/25.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:fr"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Karine Lebeauf</h5>
                            <p className="text-xs text-muted-400">Marseille</p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/2.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:it"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Maya Piretti</h5>
                            <p className="text-xs text-muted-400">Milano</p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/20.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:de"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Ralf Kruger</h5>
                            <p className="text-xs text-muted-400">Berlin</p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/14.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:ma"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Omar Berrada</h5>
                            <p className="text-xs text-muted-400">Casablanca</p>
                          </div>
                        </div>
                      </Card>
                    </Link>

                    <Link href="#" className="group/network-card block">
                      <Card
                        shape="curved"
                        color="contrast"
                        shadow="hover"
                        className="p-6 group-hover/network-card:border-primary-500"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative">
                            <Avatar
                              size="lg"
                              shape="straight"
                              mask="blob"
                              src="/img/avatars/24.svg"
                            />
                            <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white">
                              <div className="flex h-7 w-7 items-center justify-center">
                                <Icon
                                  icon="circle-flags:es"
                                  className="h-7 w-7"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center">
                            <h5>Anna Lopez</h5>
                            <p className="text-xs text-muted-400">Sevilla</p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
              <div className="rounded-xl bg-muted-200 p-4 dark:bg-muted-950/40 md:p-8">
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-base font-medium uppercase tracking-wide text-muted-800 dark:text-muted-100">
                      Recent Comments
                    </h2>
                    <div className="flex justify-end">
                      <ButtonLink href="#" size="sm">
                        <span>View All</span>
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex">
                      <div className="me-3 hidden flex-shrink-0 md:block">
                        <Avatar size="sm" src="/img/avatars/10.svg" />
                      </div>
                      <Card
                        color="contrast"
                        className="flex-1 px-4 py-2 leading-relaxed sm:px-6 sm:py-4"
                      >
                        <h5 className="space-x-2">
                          <span className="font-medium text-muted-800 dark:text-muted-100">
                            Kendra Wilson
                          </span>
                          <span className="text-xs text-muted-400">
                            3:34 PM
                          </span>
                        </h5>

                        <p className="text-sm text-muted-500 dark:text-muted-400">
                          Lorem ipsum dolor sit amet, consetetur sadipscing
                          elitr, sed diam nonumy eirmod tempor invidunt ut
                          labore et dolore magna aliquyam erat, sed diam
                          voluptua.
                        </p>
                        <div className="my-2 flex w-full items-center justify-start text-sm">
                          <div className="flex items-center justify-center gap-3 font-medium text-muted-500 dark:text-muted-400">
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Like</span>
                            </button>
                            <small className="flex h-full items-center justify-center">
                              &bull;
                            </small>
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                        <div
                          role="button"
                          className="inline-flex cursor-pointer items-center rounded-xl py-2 pe-4 ps-2 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                        >
                          <div className="me-2 flex">
                            <Avatar
                              overlaps
                              size="xxs"
                              src="/img/avatars/15.svg"
                            />
                            <Avatar
                              overlaps
                              size="xxs"
                              src="/img/avatars/16.svg"
                            />
                          </div>
                          <div className="text-sm font-medium text-muted-500 dark:text-muted-200">
                            5 Replies
                          </div>
                        </div>
                      </Card>
                    </div>

                    <div className="flex">
                      <div className="me-3 hidden flex-shrink-0 md:block">
                        <Avatar size="sm" src="/img/avatars/2.svg" />{' '}
                      </div>
                      <Card
                        color="contrast"
                        className="flex-1 px-4 py-2 leading-relaxed sm:px-6 sm:py-4"
                      >
                        <h5 className="space-x-2">
                          <span className="font-medium text-muted-800 dark:text-muted-100">
                            Maya Piretti
                          </span>
                          <span className="text-xs text-muted-400">
                            1:12 PM
                          </span>
                        </h5>
                        <p className="text-sm text-muted-500 dark:text-muted-400">
                          Lorem ipsum dolor sit amet, consetetur sadipscing
                          elitr, sed diam nonumy eirmod tempor invidunt ut
                          labore et dolore magna aliquyam erat, sed diam
                          voluptua.
                        </p>
                        <div className="mt-2 flex w-full items-center justify-start text-sm">
                          <div className="flex items-center justify-center gap-3 font-medium text-muted-500 dark:text-muted-400">
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Like</span>
                            </button>
                            <small className="flex h-full items-center justify-center">
                              &bull;
                            </small>
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                        <h4 className="my-5 text-xs font-bold uppercase tracking-wide text-muted-400">
                          2 Replies
                        </h4>
                        <div className="space-y-4 pb-2">
                          <div className="flex">
                            <div className="me-3 hidden flex-shrink-0 md:block">
                              <Avatar size="xs" src="/img/avatars/15.svg" />{' '}
                            </div>
                            <Card
                              color="muted"
                              className="flex-1 px-4 py-2 leading-relaxed sm:px-6 sm:py-4"
                            >
                              <h5 className="space-x-2">
                                <span className="font-medium text-muted-800 dark:text-muted-100">
                                  Josh Meyers
                                </span>
                                <span className="text-xs text-muted-400">
                                  1:29 PM
                                </span>
                              </h5>
                              <p className="text-xs text-muted-500 dark:text-muted-400 sm:text-sm">
                                Lorem ipsum dolor sit amet, consetetur
                                sadipscing elitr, sed diam nonumy eirmod tempor
                                invidunt ut labore et dolore magna aliquyam
                                erat, sed diam voluptua.
                              </p>
                              <div className="mt-2 flex w-full items-center justify-start text-sm">
                                <div className="flex items-center justify-center gap-3 font-medium text-muted-500 dark:text-muted-400">
                                  <button
                                    type="button"
                                    className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                                  >
                                    <span>Like</span>
                                  </button>
                                  <small className="flex h-full items-center justify-center">
                                    &bull;
                                  </small>
                                  <button
                                    type="button"
                                    className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                                  >
                                    <span>Reply</span>
                                  </button>
                                </div>
                              </div>
                            </Card>
                          </div>
                          <div className="flex">
                            <div className="me-3 hidden flex-shrink-0 md:block">
                              <Avatar size="xs" src="/img/avatars/2.svg" />
                            </div>
                            <Card
                              color="muted"
                              className="flex-1 px-4 py-2 leading-relaxed sm:px-6 sm:py-4"
                            >
                              <h5 className="space-x-2">
                                <span className="font-medium text-muted-800 dark:text-muted-100">
                                  Maya Piretti
                                </span>
                                <span className="text-xs text-muted-400">
                                  2:49 PM
                                </span>
                              </h5>
                              <p className="text-xs text-muted-500 dark:text-muted-400 sm:text-sm">
                                Lorem ipsum dolor sit amet, consetetur
                                sadipscing elitr, sed diam nonumy eirmod tempor
                                invidunt ut labore et dolore magna aliquyam
                                erat, sed diam voluptua.
                              </p>
                              <div className="mt-2 flex w-full items-center justify-start text-sm">
                                <div className="flex items-center justify-center gap-3 font-medium text-muted-500 dark:text-muted-400">
                                  <button
                                    type="button"
                                    className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                                  >
                                    <span>Like</span>
                                  </button>
                                  <small className="flex h-full items-center justify-center">
                                    &bull;
                                  </small>
                                  <button
                                    type="button"
                                    className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                                  >
                                    <span>Reply</span>
                                  </button>
                                </div>
                              </div>
                            </Card>
                          </div>
                        </div>
                      </Card>
                    </div>

                    <div className="flex">
                      <div className="me-3 hidden flex-shrink-0 md:block">
                        <Avatar size="sm" src="/img/avatars/20.svg" />
                      </div>
                      <Card
                        color="contrast"
                        className="flex-1 px-4 py-2 leading-relaxed sm:px-6 sm:py-4"
                      >
                        <h5 className="space-x-2">
                          <span className="font-medium text-muted-800 dark:text-muted-100">
                            Ralf Kruger
                          </span>
                          <span className="text-xs text-muted-400">
                            Yesterday
                          </span>
                        </h5>

                        <p className="text-sm text-muted-500 dark:text-muted-400">
                          Lorem ipsum dolor sit amet, consetetur sadipscing
                          elitr, sed diam nonumy eirmod tempor invidunt ut
                          labore et dolore magna aliquyam erat, sed diam
                          voluptua.
                        </p>
                        <div className="my-2 flex w-full items-center justify-start text-sm">
                          <div className="flex items-center justify-center gap-3 font-medium text-muted-500 dark:text-muted-400">
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Like</span>
                            </button>
                            <small className="flex h-full items-center justify-center">
                              &bull;
                            </small>
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                        <div
                          role="button"
                          className="inline-flex cursor-pointer items-center rounded-xl py-2 pe-4 ps-2 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                        >
                          <div className="me-2 flex">
                            <Avatar
                              overlaps
                              size="xxs"
                              src="/img/avatars/15.svg"
                            />
                            <Avatar
                              overlaps
                              size="xxs"
                              src="/img/avatars/12.svg"
                            />
                          </div>
                          <div className="text-sm font-medium text-muted-500 dark:text-muted-200">
                            3 Replies
                          </div>
                        </div>
                      </Card>
                    </div>

                    <div className="flex">
                      <div className="me-3 hidden flex-shrink-0 md:block">
                        <Avatar size="sm" src="/img/avatars/4.svg" />
                      </div>
                      <Card
                        color="contrast"
                        className="flex-1 px-4 py-2 leading-relaxed sm:px-6 sm:py-4"
                      >
                        <h5 className="space-x-2">
                          <span className="font-medium text-muted-800 dark:text-muted-100">
                            Lana Henriks
                          </span>
                          <span className="text-xs text-muted-400">
                            2 days ago
                          </span>
                        </h5>

                        <p className="text-sm text-muted-500 dark:text-muted-400">
                          Lorem ipsum dolor sit amet, consetetur sadipscing
                          elitr, sed diam nonumy eirmod tempor invidunt ut
                          labore et dolore magna aliquyam erat, sed diam
                          voluptua.
                        </p>
                        <div className="my-2 flex w-full items-center justify-start text-sm">
                          <div className="flex items-center justify-center gap-3 font-medium text-muted-500 dark:text-muted-400">
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Like</span>
                            </button>
                            <small className="flex h-full items-center justify-center">
                              &bull;
                            </small>
                            <button
                              type="button"
                              className="flex items-center underline-offset-4 hover:text-primary-500 hover:underline"
                            >
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                        <div
                          role="button"
                          className="inline-flex cursor-pointer items-center rounded-xl py-2 pe-4 ps-2 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                        >
                          <div className="me-2 flex">
                            <Avatar
                              overlaps
                              size="xxs"
                              src="/img/avatars/15.svg"
                            />
                            <Avatar
                              overlaps
                              size="xxs"
                              src="/img/avatars/24.svg"
                            />
                          </div>
                          <div className="text-sm font-medium text-muted-500 dark:text-muted-200">
                            8 Replies
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ContactDetails;
