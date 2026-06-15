import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import { useDashboardContext } from '@/context/DashboardContext';
import { useLayoutContext } from '@/context/LayoutContext';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Progress from '@/components/elements/base/progress/Progress';
import ProgressCircle from '@/components/elements/base/progress/ProgressCircle';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';

import { albums, genres, topTracks } from '@/data/albums';

const AudioLibrary = () => {
  const { sidebarOpened } = useDashboardContext();
  const { activeLayout } = useLayoutContext();
  console.log('activeLayout', activeLayout);
  return (
    <Layout title="Audio Library" color="muted">
      <main id="audio-library">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ToolTip content="New Playlist" position="top">
              <IconButton shape="curved" color="primary">
                <Icon icon="lucide:plus" className="h-4 w-4" />
              </IconButton>
            </ToolTip>
            <ToolTip content="Daily Perks" position="top">
              <IconButton shape="curved" color="contrast">
                <Icon icon="lucide:zap" className="h-4 w-4" />
              </IconButton>
            </ToolTip>
            <ToolTip content="Filters" position="top">
              <IconButton shape="curved" color="contrast">
                <Icon icon="lucide:sliders" className="h-4 w-4" />
              </IconButton>
            </ToolTip>
          </div>
          <div className="flex items-center justify-end gap-2">
            <div
              role="button"
              className="flex items-center gap-2 rounded-full bg-muted-200 py-1 pe-1 ps-5 transition-colors duration-300 hover:bg-muted-300 dark:bg-muted-800 dark:hover:bg-muted-950"
            >
              <span className="text-sm font-medium text-muted-600 dark:text-muted-300">
                Friends
              </span>
              <div className="flex">
                <Avatar src="/img/avatars/2.svg" size="xs" overlaps />
                <Avatar src="/img/avatars/10.svg" size="xs" overlaps />
                <Avatar src="/img/avatars/23.svg" size="xs" overlaps />
              </div>
            </div>
          </div>
        </div>
        <div className="mb-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-normal text-muted-800 dark:text-muted-100">
                Playlists
              </h2>
            </div>
            <div>
              <Link
                className="mask mask-blob flex h-10 w-10 items-center justify-center text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                href=""
              >
                <Icon icon="mingcute:grid-fill" className="h-6 w-6" />
              </Link>
            </div>
          </div>
          <div className="relative z-0 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-4">
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="/img/illustrations/albums/playlist-1.png"
                className="w-full"
                alt=""
                width={830}
                height={1075}
                priority
              />
              <div className="absolute start-0 top-0 z-20 flex w-full items-center gap-2 p-6">
                <span className="text-sm text-white">32 Tracks</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 h-3/5 w-full bg-gradient-to-t from-black transition-all duration-500 ease-in-out group-hover:h-full"></div>
              <div className="absolute bottom-0 start-0 z-20 flex w-full items-center gap-2 p-6">
                <button
                  type="button"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white transition-colors duration-300 hover:enabled:bg-primary-600 ltablet:h-10 ltablet:w-10"
                >
                  <Icon className="h-4 w-4" icon="solar:play-bold" />
                </button>
                <div className="text-white">
                  <h5 className="text-white">Chill Gangsta</h5>
                  <p className="line-clamp-1 text-xs text-muted-300">
                    Sweet chill and relaxation
                  </p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="/img/illustrations/albums/playlist-2.png"
                className="w-full"
                alt=""
                width={830}
                height={1075}
                priority
              />
              <div className="absolute start-0 top-0 z-20 flex w-full items-center gap-2 p-6">
                <span className="text-sm text-white">71 Tracks</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 h-3/5 w-full bg-gradient-to-t from-black transition-all duration-500 ease-in-out group-hover:h-full"></div>
              <div className="absolute bottom-0 start-0 z-20 flex w-full items-center gap-2 p-6">
                <button
                  type="button"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white transition-colors duration-300 hover:enabled:bg-primary-600 ltablet:h-10 ltablet:w-10"
                >
                  <Icon className="h-4 w-4" icon="solar:play-bold" />
                </button>
                <div className="text-white">
                  <h5 className="text-white">My Daily Mix</h5>
                  <p className="line-clamp-1 text-xs text-muted-300">
                    Paco de Lucia, John McLaughlin, Al Di Meola
                  </p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="/img/illustrations/albums/playlist-3.png"
                className="w-full"
                alt=""
                width={830}
                height={1075}
                priority
              />
              <div className="absolute start-0 top-0 z-20 flex w-full items-center gap-2 p-6">
                <span className="text-sm text-white">321 Tracks</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 h-3/5 w-full bg-gradient-to-t from-black transition-all duration-500 ease-in-out group-hover:h-full"></div>
              <div className="absolute bottom-0 start-0 z-20 flex w-full items-center gap-2 p-6">
                <button
                  type="button"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white transition-colors duration-300 hover:enabled:bg-primary-600 ltablet:h-10 ltablet:w-10"
                >
                  <Icon className="h-4 w-4" icon="solar:play-bold" />
                </button>
                <div className="text-white">
                  <h5 className="text-white">Liked Songs</h5>
                  <p className="line-clamp-1 text-xs text-muted-300">
                    Your favorite tracks
                  </p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="/img/illustrations/albums/playlist-4.png"
                className="w-full"
                alt=""
                width={830}
                height={1075}
                priority
              />
              <div className="absolute start-0 top-0 z-20 flex w-full items-center gap-2 p-6">
                <span className="text-sm text-white">49 Tracks</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 h-3/5 w-full bg-gradient-to-t from-black transition-all duration-500 ease-in-out group-hover:h-full"></div>
              <div className="absolute bottom-0 start-0 z-20 flex w-full items-center gap-2 p-6">
                <button
                  type="button"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white transition-colors duration-300 hover:enabled:bg-primary-600 ltablet:h-10 ltablet:w-10"
                >
                  <Icon className="h-4 w-4" icon="solar:play-bold" />
                </button>
                <div className="text-white">
                  <h5 className="text-white">Electro & Dance</h5>
                  <p className="line-clamp-1 text-xs text-muted-300">
                    Minimalist techno and dubstep
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mb-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-normal text-muted-800 dark:text-muted-100">
                    Recently played
                  </h2>
                </div>
                <div>
                  <Link
                    className="mask mask-blob flex h-10 w-10 items-center justify-center text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                    href=""
                  >
                    <Icon icon="mingcute:grid-fill" className="h-6 w-6" />
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-4 ltablet:grid-cols-3">
                {albums.map((album) => (
                  <div
                    key={album.id}
                    className="ltablet:[&:nth-child(7)]:hidden ltablet:[&:nth-child(8)]:hidden"
                  >
                    <Card shape="curved" color="contrast" className="p-4">
                      <div className="relative">
                        <Image
                          className="block w-full rounded-xl"
                          src={album.cover}
                          alt=""
                          width={500}
                          height={500}
                        />
                        <div className="absolute inset-x-0 -bottom-5 flex items-center justify-center gap-2">
                          <button
                            type="button"
                            className="flex h-7 w-7 items-center justify-center rounded-full border bg-white text-muted-400 transition-colors duration-300 hover:text-muted-600 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-500 dark:hover:text-muted-200"
                          >
                            <Icon
                              className="h-4 w-4"
                              icon="fluent:library-16-filled"
                            />
                          </button>
                          <button
                            type="button"
                            className="flex h-10 w-10 items-center justify-center rounded-full border bg-white text-muted-400 transition-colors duration-300 hover:border-primary-500 hover:bg-primary-500 hover:text-white dark:border-muted-800 dark:bg-muted-950 dark:text-muted-500 dark:hover:border-primary-500 dark:hover:bg-primary-500 dark:hover:text-white"
                          >
                            <Icon
                              className="h-5 w-5"
                              icon="iconamoon:player-play-fill"
                            />
                          </button>
                          <button
                            type="button"
                            className="flex h-7 w-7 items-center justify-center rounded-full border bg-white text-muted-400 transition-colors duration-300 hover:text-muted-600 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-500 dark:hover:text-muted-200"
                          >
                            <Icon
                              className="h-4 w-4"
                              icon="pepicons-pencil:heart-filled"
                            />
                          </button>
                        </div>
                      </div>
                      <div className="mt-6">
                        <p className="line-clamp-1 text-muted-800 dark:text-muted-100">
                          {album.track.title}
                        </p>
                        <p className="line-clamp-1 text-xs text-muted-400">
                          Album: {album.title}
                        </p>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-normal text-muted-800 dark:text-muted-100">
                  Activity
                </h2>
              </div>
              <div>
                <Link
                  className="mask mask-blob flex h-10 w-10 items-center justify-center text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                  href=""
                >
                  <Icon icon="mingcute:grid-fill" className="h-6 w-6" />
                </Link>
              </div>
            </div>
            <Card
              shape="curved"
              color="contrast"
              className="relative z-0 h-full max-h-[calc(100%_-_56px)] p-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center ltablet:-ms-3">
                  <div className="relative ltablet:scale-75">
                    <ProgressCircle
                      size={90}
                      thickness={1}
                      value={75}
                      color="primary"
                    />
                    <div className="absolute start-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                      <Avatar src="/img/avatars/15.svg" size="sm" />
                    </div>
                  </div>
                  <div className="ltablet:relative ltablet:-start-2">
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      Josh Meyers
                    </p>
                    <p className="line-clamp-1 text-xs text-muted-500 dark:text-muted-500">
                      Deep Flax - Iam Sinking In Silk
                    </p>
                  </div>
                  <div className="me-2 ms-auto">
                    <div className="playing-bars">
                      <span className="playing-bar playing-bar1"></span>
                      <span className="playing-bar playing-bar2"></span>
                      <span className="playing-bar playing-bar3"></span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center ltablet:-ms-3">
                  <div className="relative ltablet:scale-75">
                    <ProgressCircle
                      size={90}
                      thickness={1}
                      value={24}
                      color="primary"
                    />
                    <div className="absolute start-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                      <Avatar src="/img/avatars/23.svg" size="sm" />
                    </div>
                  </div>
                  <div className="ltablet:relative ltablet:-start-2">
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      Michael Healy
                    </p>
                    <p className="line-clamp-1 text-xs text-muted-500 dark:text-muted-500">
                      Symphony X - Sea Of Lies
                    </p>
                  </div>
                  <div className="me-2 ms-auto">
                    <div className="playing-bars">
                      <span className="playing-bar playing-bar1"></span>
                      <span className="playing-bar playing-bar2"></span>
                      <span className="playing-bar playing-bar3"></span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center ltablet:-ms-3">
                  <div className="relative ltablet:scale-75">
                    <ProgressCircle
                      size={90}
                      thickness={1}
                      value={51}
                      color="primary"
                    />
                    <div className="absolute start-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                      <Avatar src="/img/avatars/24.svg" size="sm" />
                    </div>
                  </div>
                  <div className="ltablet:relative ltablet:-start-2">
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      Anna Lopez
                    </p>
                    <p className="line-clamp-1 text-xs text-muted-500 dark:text-muted-500">
                      Red Hot Chili Peppers - Aeroplane
                    </p>
                  </div>
                  <div className="me-2 ms-auto">
                    <div className="playing-bars">
                      <span className="playing-bar playing-bar1"></span>
                      <span className="playing-bar playing-bar2"></span>
                      <span className="playing-bar playing-bar3"></span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center ltablet:-ms-3">
                  <div className="relative ltablet:scale-75">
                    <ProgressCircle
                      size={90}
                      thickness={1}
                      value={12}
                      color="primary"
                    />
                    <div className="absolute start-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                      <Avatar src="/img/avatars/10.svg" size="sm" />
                    </div>
                  </div>
                  <div className="ltablet:relative ltablet:-start-2">
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      Kendra Wilson
                    </p>
                    <p className="line-clamp-1 text-xs text-muted-500 dark:text-muted-500">
                      Lady Gaga - Iam A Monster
                    </p>
                  </div>
                  <div className="me-2 ms-auto">
                    <div className="playing-bars">
                      <span className="playing-bar playing-bar1"></span>
                      <span className="playing-bar playing-bar2"></span>
                      <span className="playing-bar playing-bar3"></span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center ltablet:-ms-3">
                  <div className="relative ltablet:scale-75">
                    <ProgressCircle
                      size={90}
                      thickness={1}
                      value={39}
                      color="primary"
                    />
                    <div className="absolute start-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                      <Avatar src="/img/avatars/2.svg" size="sm" />
                    </div>
                  </div>
                  <div className="ltablet:relative ltablet:-start-2">
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      Maya Piretti
                    </p>
                    <p className="line-clamp-1 text-xs text-muted-500 dark:text-muted-500">
                      Enio Moricone - The God Father
                    </p>
                  </div>
                  <div className="me-2 ms-auto">
                    <div className="playing-bars">
                      <span className="playing-bar playing-bar1"></span>
                      <span className="playing-bar playing-bar2"></span>
                      <span className="playing-bar playing-bar3"></span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-normal text-muted-800 dark:text-muted-100">
                  Genres
                </h2>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <Link
                  key={genre.id}
                  href="#"
                  className="rounded-xl border border-muted-200 bg-white px-4 py-2 text-xs text-muted-600 transition-colors duration-300 hover:border-primary-500 hover:text-primary-500 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 dark:hover:border-primary-400 dark:hover:text-primary-400 lg:py-3 lg:text-sm"
                >
                  <span>{genre.name}</span>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <ButtonLink
                href="#"
                color="muted"
                shape="curved"
                size="lg"
                className="w-full"
              >
                All Genres
              </ButtonLink>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-normal text-muted-800 dark:text-muted-100">
                  Tracks of the week
                </h2>
              </div>
            </div>
            <Card color="contrast" shape="curved" className="space-y-2 p-4">
              {topTracks.map((track) => (
                <div
                  key={track.id}
                  className="flex flex-col items-center gap-2 rounded-xl border-b border-muted-200 px-3 py-6 text-center transition-colors duration-300 hover:bg-muted-100 dark:border-muted-800 dark:hover:bg-muted-900 md:flex-row md:border-b-0 md:py-2 md:text-start"
                >
                  <Avatar
                    src={track.album.cover}
                    shape="straight"
                    mask="blob"
                    size="sm"
                  />
                  <div>
                    <p className="text-xs text-muted-500 dark:text-muted-400">
                      {track.artist.name}
                    </p>
                    <p className="text-muted-700 dark:text-muted-100">
                      {track.title}
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-end gap-x-3 gap-y-4 md:ms-auto md:flex-row md:gap-y-3">
                    <div className="flex items-center gap-2">
                      <Icon
                        icon="ion:headset"
                        className="h-5 w-5 text-muted-400 dark:text-muted-600"
                      />
                      <span className="text-sm font-medium text-muted-700 dark:text-muted-100">
                        {track.stats.listenCount}
                      </span>
                    </div>
                    <div className="flex rounded-full border border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950">
                      <button
                        type="button"
                        className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 ${
                          track.stats.liked
                            ? 'text-danger-500'
                            : 'text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-400'
                        } `}
                      >
                        <Icon
                          icon="pepicons-pencil:heart-filled"
                          className="h-5 w-5"
                        />
                      </button>
                      <div className="relative">
                        <button
                          type="button"
                          className={`flex h-12 w-12 items-center justify-center rounded-full border border-muted-200 transition-colors duration-300 dark:border-muted-800
                            ${
                              track.stats.playing
                                ? 'bg-primary-500 text-white hover:enabled:bg-primary-600'
                                : 'text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-400'
                            }
                          `}
                        >
                          {track.stats.playing ? (
                            <Icon
                              icon="iconamoon:player-pause-fill"
                              className="h-5 w-5"
                            />
                          ) : (
                            <Icon
                              icon="iconamoon:player-play-fill"
                              className="h-5 w-5"
                            />
                          )}
                          {track.stats.playing ? (
                            <div className="absolute start-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                              <ProgressCircle
                                size={75}
                                thickness={1}
                                value={69}
                                color="primary"
                              />
                            </div>
                          ) : (
                            ''
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
        <div
          className={`fixed bottom-0 start-0 z-10 w-full border-t border-muted-200 bg-white px-6 py-3 transition-all duration-300 dark:border-muted-800 dark:bg-muted-950
          ${
            sidebarOpened === true && activeLayout === 'sidebar-panel'
              ? 'opacity-0'
              : ''
          }
          ${
            sidebarOpened === false && activeLayout === 'sidebar-panel'
              ? 'opacity-100 lg:!ms-[80px] lg:!max-w-[calc(100%_-_80px)]'
              : ''
          }
          ${
            sidebarOpened === true && activeLayout === 'sidebar-panel-float'
              ? 'opacity-0'
              : ''
          }
          ${
            sidebarOpened === false && activeLayout === 'sidebar-panel-float'
              ? 'opacity-100 lg:!ms-[80px] lg:!max-w-[calc(100%_-_80px)]'
              : ''
          }
          ${
            sidebarOpened === true && activeLayout === 'sidebar-collapse'
              ? 'lg:!ms-[280px] lg:!max-w-[calc(100%_-_280px)] ltablet:!ms-[280px] ltablet:!max-w-[calc(100%_-_280px)]'
              : ''
          }
          ${
            sidebarOpened === false && activeLayout === 'sidebar-collapse'
              ? 'lg:!ms-[80px] lg:!max-w-[calc(100%_-_80px)] ltablet:!ms-[80px] ltablet:!max-w-[calc(100%_-_80px)]'
              : ''
          }
          ${
            sidebarOpened === true && activeLayout === 'sideblock'
              ? 'lg:!ms-[260px] lg:!max-w-[calc(100%_-_260px)] ltablet:!ms-[260px] ltablet:!max-w-[calc(100%_-_260px)]'
              : ''
          }
          ${
            sidebarOpened === false && activeLayout === 'sideblock'
              ? 'lg:!ms-0 lg:!max-w-full ltablet:!ms-0 ltablet:!max-w-full'
              : ''
          }
          ${
            sidebarOpened === true && activeLayout === 'sidedock'
              ? 'ltablet!:ms-[320px] lg:!ms-[320px] lg:!max-w-[calc(100%_-_320px)] ltablet:!max-w-[calc(100%_-_320px)]'
              : ''
          }
          ${
            sidebarOpened === false && activeLayout === 'sidedock'
              ? 'lg:!ms-[80px] lg:!max-w-[calc(100%_-_80px)] ltablet:!ms-[80px] ltablet:!max-w-[calc(100%_-_80px)]'
              : ''
          }
          ${
            activeLayout === 'top-navigation'
              ? '!ms-0 !max-w-full'
              : '!ms-0 !max-w-full'
          }
        `}
        >
          <div
            className={`mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 transition-transform duration-300 lg:grid-cols-3 lg:gap-6 ltablet:grid-cols-3 ltablet:gap-6`}
          >
            <div className="mt-3 flex items-center justify-center gap-4 lg:mt-0 lg:justify-start ltablet:mt-0 ltablet:justify-start">
              <div>
                <Avatar
                  src="/img/illustrations/albums/disc-3.png"
                  shape="straight"
                  mask="blob"
                  size="sm"
                />
              </div>
              <div>
                <div className="text-line-clamp-1 text-sm font-normal text-muted-800 dark:text-muted-100">
                  Heaven & Hell
                </div>
                <div className="text-line-clamp-1 text-xs text-muted-500 dark:text-muted-400">
                  <span>John Markstrom</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="mask mask-blob p-2 text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                >
                  <Icon
                    icon="pepicons-pencil:heart-filled"
                    className="h-5 w-5"
                  />
                </button>
                <button
                  type="button"
                  className="mask mask-blob p-2 text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                >
                  <Icon className="h-5 w-5" icon="fluent:library-16-filled" />
                </button>
              </div>
            </div>
            <div>
              <div className="mb-3 flex items-center justify-center gap-6">
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100">
                  <Icon icon="lucide:repeat" className="h-4 w-4" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100">
                  <Icon
                    icon="iconamoon:player-start-fill"
                    className="h-4 w-4"
                  />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full border border-muted-300 text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:border-muted-800 dark:hover:bg-muted-800 dark:hover:text-muted-100">
                  <Icon
                    icon="iconamoon:player-pause-fill"
                    className="h-4 w-4"
                  />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100">
                  <Icon icon="iconamoon:player-end-fill" className="h-4 w-4" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100">
                  <Icon icon="lucide:refresh-ccw" className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center">
                <span className="text-xs font-light text-muted-400">4:18</span>
                <div className="relative mx-2 flex-1 overflow-hidden rounded">
                  <Progress value={79} color="primary" size="xs" />
                </div>
                <span className="text-xs font-light text-muted-400">5:13</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default AudioLibrary;
