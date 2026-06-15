import React, { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button//Button';
import Progress from '@/components/elements/base/progress/Progress';
import ProgressCircle from '@/components/elements/base/progress/ProgressCircle';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

import ListWidget from '@/components/widgets/ListWidget';
import ListWidgetItem from '@/components/widgets/ListWidgetItem';

const LIVING = 'living';
const KITCHEN = 'kitchen';
const OFFICE = 'office';
const BATHROOM = 'bathroom';

const DomoticDashboard = () => {
  const [activeBox, setActiveBox] = useState(LIVING);
  return (
    <Layout title="Domotic Dashboard" color="muted">
      <main id="domotic-dashboard">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-12 flex flex-col gap-4 lg:col-span-8 ltablet:col-span-8">
            <Card shape="smooth" color="contrast" className="p-6">
              <div className="mb-6 grid grid-cols-2 gap-6 md:grid-cols-4">
                <Card
                  shape="smooth"
                  color="contrast"
                  onClick={() => setActiveBox(LIVING)}
                  className={`mb-2 flex cursor-pointer flex-col p-4 transition-all duration-300 md:mb-0 ${
                    activeBox === LIVING
                      ? '!border-primary-500 !bg-primary-500 !shadow-lg !shadow-primary-500/20'
                      : 'hover:!border-primary-500 [&>*]:pointer-events-none'
                  }`}
                  data-target="living"
                >
                  <Icon
                    height={24}
                    width={24}
                    icon="ph:armchair-duotone"
                    className={`${
                      activeBox === LIVING
                        ? 'text-muted-100'
                        : 'text-primary-500'
                    }`}
                  />
                  <h3
                    className={`font-sans text-sm ${
                      activeBox === LIVING
                        ? 'text-muted-100'
                        : 'text-muted-800 dark:text-muted-100'
                    }`}
                  >
                    Living Room
                  </h3>
                  <p
                    className={`mb-2 font-sans text-xs ${
                      activeBox === LIVING ? 'text-muted-100' : 'text-muted-400'
                    }`}
                  >
                    4 devices on
                  </p>
                  <progress
                    className="block h-[.35rem] w-full appearance-none overflow-hidden rounded-full border-none p-0 progress-container:bg-muted-200 progress-bar:rounded-full progress-bar:bg-success-500 dark:progress-container:bg-muted-800"
                    value="60"
                    max="100"
                  >
                    60%
                  </progress>
                </Card>
                <Card
                  shape="smooth"
                  color="contrast"
                  onClick={() => setActiveBox(KITCHEN)}
                  className={`mb-2 flex cursor-pointer flex-col p-4 transition-all duration-300 md:mb-0 ${
                    activeBox === KITCHEN
                      ? '!border-primary-500 !bg-primary-500 !shadow-lg !shadow-primary-500/20'
                      : ' hover:!border-primary-500 [&>*]:pointer-events-none'
                  }`}
                  data-target="kitchen"
                >
                  <Icon
                    height={24}
                    width={24}
                    icon="ph:cooking-pot-duotone"
                    className={`${
                      activeBox === KITCHEN
                        ? 'text-muted-100'
                        : 'text-primary-500'
                    }`}
                  />
                  <h3
                    className={`font-sans text-sm ${
                      activeBox === KITCHEN
                        ? 'text-muted-100'
                        : 'text-muted-800 dark:text-muted-100'
                    }`}
                  >
                    Kitchen
                  </h3>
                  <p
                    className={`mb-2 font-sans text-xs ${
                      activeBox === KITCHEN
                        ? 'text-muted-100'
                        : 'text-muted-400'
                    }`}
                  >
                    5 devices on
                  </p>
                  <progress
                    className="block h-[.35rem] w-full appearance-none overflow-hidden rounded-full border-none p-0 progress-container:bg-muted-200 progress-bar:rounded-full progress-bar:bg-success-500 dark:progress-container:bg-muted-800"
                    value="80"
                    max="100"
                  >
                    80%
                  </progress>
                </Card>
                <Card
                  shape="smooth"
                  color="contrast"
                  onClick={() => setActiveBox(OFFICE)}
                  className={`mb-2 flex cursor-pointer flex-col p-4 transition-all duration-300 md:mb-0 ${
                    activeBox === OFFICE
                      ? '!border-primary-500 !bg-primary-500 !shadow-lg !shadow-primary-500/20'
                      : 'hover:!border-primary-500 [&>*]:pointer-events-none'
                  }`}
                  data-target="office"
                >
                  <Icon
                    height={24}
                    width={24}
                    icon="ph:lamp-duotone"
                    className={`${
                      activeBox === OFFICE
                        ? 'text-muted-100'
                        : 'text-primary-500'
                    }`}
                  />
                  <h3
                    className={`font-sans text-sm ${
                      activeBox === OFFICE
                        ? 'text-muted-100'
                        : 'text-muted-800 dark:text-muted-100'
                    }`}
                  >
                    Office
                  </h3>
                  <p
                    className={`mb-2 font-sans text-xs ${
                      activeBox === OFFICE ? 'text-muted-100' : 'text-muted-400'
                    }`}
                  >
                    2 devices on
                  </p>
                  <progress
                    className="block h-[.35rem] w-full appearance-none overflow-hidden rounded-full border-none p-0 progress-container:bg-muted-200 progress-bar:rounded-full progress-bar:bg-success-500 dark:progress-container:bg-muted-800"
                    value="30"
                    max="100"
                  >
                    30%
                  </progress>
                </Card>
                <Card
                  shape="smooth"
                  color="contrast"
                  onClick={() => setActiveBox(BATHROOM)}
                  className={`mb-2 flex cursor-pointer flex-col p-4 transition-all duration-300 md:mb-0 ${
                    activeBox === BATHROOM
                      ? '!border-primary-500 !bg-primary-500 !shadow-lg !shadow-primary-500/20'
                      : 'hover:!border-primary-500 [&>*]:pointer-events-none'
                  }`}
                  data-target="bathroom"
                >
                  <Icon
                    height={24}
                    width={24}
                    icon="ph:bathtub-duotone"
                    className={`${
                      activeBox === BATHROOM
                        ? 'text-muted-100'
                        : 'text-primary-500'
                    }`}
                  />
                  <h3
                    className={`font-sans text-sm ${
                      activeBox === BATHROOM
                        ? 'text-muted-100'
                        : 'text-muted-800 dark:text-muted-100'
                    }`}
                  >
                    Bathroom
                  </h3>
                  <p
                    className={`mb-2 font-sans text-xs ${
                      activeBox === BATHROOM
                        ? 'text-muted-100'
                        : 'text-muted-400'
                    }`}
                  >
                    1 device on
                  </p>
                  <progress
                    className="block h-[.35rem] w-full appearance-none overflow-hidden rounded-full border-none p-0 progress-container:bg-muted-200 progress-bar:rounded-full progress-bar:bg-success-500 dark:progress-container:bg-muted-800"
                    value="10"
                    max="100"
                  >
                    10%
                  </progress>
                </Card>
              </div>
              <div className="relative h-[440px]">
                <div className="absolute end-6 top-6 flex items-center justify-center gap-2 rounded-full border border-muted-200 bg-white px-2 py-2 shadow-lg shadow-muted-300/30 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/20">
                  <button className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-muted-200 dark:bg-muted-800">
                    <Icon
                      icon="ph:video-camera-duotone"
                      className="text-primary-500"
                    />
                  </button>
                  <button className=" flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-none">
                    <Icon
                      icon="ph:bell-simple-duotone"
                      className="text-muted-400"
                    />
                  </button>
                  <button className=" flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-none">
                    <Icon icon="ph:plus" className="text-muted-400" />
                  </button>
                </div>

                <video
                  width="320"
                  height="240"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`h-full w-full rounded-lg object-cover ${
                    activeBox === LIVING ? 'block' : 'hidden'
                  }`}
                >
                  <source src="/img/video/living-room.mp4" type="video/mp4" />
                </video>
                <video
                  width="320"
                  height="240"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`h-full w-full rounded-lg object-cover ${
                    activeBox === KITCHEN ? 'block' : 'hidden'
                  }`}
                >
                  <source src="/img/video/kitchen.mp4" type="video/mp4" />
                </video>
                <video
                  width="320"
                  height="240"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`h-full w-full rounded-lg object-cover ${
                    activeBox === OFFICE ? 'block' : 'hidden'
                  }`}
                >
                  <source src="/img/video/office.mp4" type="video/mp4" />
                </video>
                <video
                  width="320"
                  height="240"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`h-full w-full rounded-lg object-cover ${
                    activeBox === BATHROOM ? 'block' : 'hidden'
                  }`}
                >
                  <source src="/img/video/bathroom.mp4" type="video/mp4" />
                </video>
              </div>
            </Card>

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 md:col-span-7">
                <Card color="contrast" className="flex h-full flex-col p-6">
                  <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                    Statistics
                  </h3>
                  <p className="mb-6 font-sans text-sm text-muted-500 dark:text-muted-400">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. At
                    ille pellit, qui permulcet sensum voluptate. Venit ad
                    extremum; Quod autem satis est, eo quicquid accessit, nimium
                    est.
                  </p>
                  <div className="mt-auto pb-4">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="flex flex-col items-center text-center">
                        <div className="relative">
                          <ProgressCircle
                            size={110}
                            value={55}
                            thickness={2}
                            classNames="text-primary-700"
                          />
                          <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                            55%
                          </span>
                        </div>
                        <div className="font-sans">
                          <p className="font-medium text-muted-800 dark:text-muted-100">
                            Humidity
                          </p>
                          <p className="text-xs text-muted-400">
                            Refers to humidity level
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center text-center">
                        <div className="relative">
                          <ProgressCircle
                            size={110}
                            value={89}
                            thickness={2}
                            classNames="text-primary-500"
                          />
                          <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                            89%
                          </span>
                        </div>
                        <div className="font-sans">
                          <p className="font-medium text-muted-800 dark:text-muted-100">
                            Air quality
                          </p>
                          <p className="text-xs text-muted-400">
                            Refers to air purity
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center text-center">
                        <div className="relative">
                          <ProgressCircle
                            size={110}
                            value={23}
                            thickness={2}
                            classNames="text-primary-400"
                          />
                          <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                            23%
                          </span>
                        </div>
                        <div className="font-sans">
                          <p className="font-medium text-muted-800 dark:text-muted-100">
                            Dust
                          </p>
                          <p className="text-xs text-muted-400">
                            Refers to dust levels
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center text-center">
                        <div className="relative">
                          <ProgressCircle
                            size={110}
                            value={85}
                            thickness={2}
                            classNames="text-primary-300"
                          />
                          <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-medium text-muted-800 dark:text-muted-100">
                            85%
                          </span>
                        </div>
                        <div className="font-sans">
                          <p className="font-medium text-muted-800 dark:text-muted-100">
                            Sunlight
                          </p>
                          <p className="text-xs text-muted-400">
                            Refers to lightiness
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
              <div className="col-span-12 md:col-span-5">
                <div className="flex flex-col gap-6">
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="flex items-center gap-2 p-6"
                  >
                    <Icon
                      height={28}
                      width={28}
                      icon="ph:rainbow-duotone"
                      className="text-primary-500"
                    />
                    <div className="font-sans">
                      <h4 className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Microwave
                      </h4>
                      <p className="text-xs text-muted-400">
                        11:30 am - 15 minutes
                      </p>
                    </div>
                    <div className="ms-auto">
                      <ToggleSwitch
                        color="success"
                        className="scale-[0.8]"
                        defaultChecked
                      />
                    </div>
                  </Card>
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="flex items-center gap-2 p-6"
                  >
                    <Icon
                      height={28}
                      width={28}
                      icon="ph:television-duotone"
                      className="text-primary-500"
                    />
                    <div className="font-sans">
                      <h4 className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Television
                      </h4>
                      <p className="text-xs text-muted-400">
                        10:30 am - 2 hours
                      </p>
                    </div>
                    <div className="ms-auto">
                      <ToggleSwitch
                        color="success"
                        className="scale-[.8]"
                        defaultChecked
                      />
                    </div>
                  </Card>
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="flex items-center gap-2 p-6"
                  >
                    <Icon
                      height={28}
                      width={28}
                      icon="ph:lamp-duotone"
                      className="text-muted-400"
                    />
                    <div className="font-sans">
                      <h4 className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Lamps
                      </h4>
                      <p className="text-xs text-muted-400">Off for 4 hours</p>
                    </div>
                    <div className="ms-auto">
                      <ToggleSwitch color="success" className="scale-[.8]" />
                    </div>
                  </Card>
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="flex items-center gap-2 p-6"
                  >
                    <Icon
                      height={28}
                      width={28}
                      icon="ph:monitor-duotone"
                      className="text-primary-500"
                    />
                    <div className="font-sans">
                      <h4 className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Home Cinema
                      </h4>
                      <p className="text-xs text-muted-400">
                        3 hours 12 minutes
                      </p>
                    </div>
                    <div className="ms-auto">
                      <ToggleSwitch
                        color="success"
                        className="scale-[0.8]"
                        defaultChecked
                      />
                    </div>
                  </Card>
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="flex items-center gap-2 p-6"
                  >
                    <Icon
                      height={28}
                      width={28}
                      icon="ph:speaker-hifi-duotone"
                      className="text-primary-500"
                    />
                    <div className="font-sans">
                      <h4 className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                        Wifi Speakers
                      </h4>
                      <p className="text-xs text-muted-400">
                        9:30 am - 32 minutes
                      </p>
                    </div>
                    <div className="ms-auto">
                      <ToggleSwitch
                        color="success"
                        className="scale-[0.8]"
                        defaultChecked
                      />
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 flex flex-col gap-6 lg:col-span-4 ltablet:col-span-4">
            <Button color="primary" className="!h-12 w-full">
              <Icon height={14} width={14} icon="ion:plus" />
              <span className="ms-2">Add New Room</span>
            </Button>

            <Card shape="smooth" color="contrast">
              <div className="flex items-center justify-between border-b border-muted-200 p-5 dark:border-muted-800">
                <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                  Summary
                </h4>
                <p className="font-sans text-sm text-muted-400">10:23 am</p>
              </div>
              <div className="p-5">
                <div className="mb-2 flex items-center text-center">
                  <Icon
                    height={40}
                    width={40}
                    icon="teenyicons:home-solid"
                    className="shrink-0 flex-grow text-muted-300 dark:text-muted-800"
                  />
                  <div className="grow">
                    <span className="block font-sans text-xs text-muted-400">
                      Temperature
                    </span>
                    <span className="block font-sans text-3xl font-bold leading-tight text-muted-800 dark:text-muted-100">
                      23°
                    </span>
                  </div>
                  <div className="grow">
                    <span className="block font-sans text-xs text-muted-400">
                      Devices on
                    </span>
                    <span className="block font-sans text-3xl font-bold leading-tight text-muted-800 dark:text-muted-100">
                      9
                    </span>
                  </div>
                </div>
                <p className="my-4 font-sans text-sm text-muted-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Expectoque quid ad id, quod.
                </p>
                <div className="mb-4 font-sans">
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-sm text-muted-400">Condition</p>
                    <p className="text-sm text-primary-500">Good</p>
                  </div>
                  <Progress value={75} size="sm" />
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-warning-500 bg-warning-500/10 px-4 py-3">
                  <Icon
                    height={24}
                    width={24}
                    icon="ph:lightning-duotone"
                    className="text-warning-500"
                  />
                  <p className="text-sm text-warning-500">
                    Your electric power is unstable
                  </p>
                  <button className="ms-auto flex h-9 w-9 items-center justify-center rounded-full border-none bg-none transition-colors duration-300 hover:bg-warning-500/20">
                    <Icon
                      height={14}
                      width={14}
                      icon="lucide:x"
                      className="text-warning-500"
                    />
                  </button>
                </div>
              </div>
            </Card>

            <div className="w-full rounded-xl bg-gradient-to-br from-indigo-600 to-blue-300 p-4 font-sans">
              <div className="mb-2 p-2">
                <div className="text-center text-lg">
                  <div className="flex items-center justify-center gap-1 leading-tight text-white">
                    <Icon icon="mdi:map-marker" className="h-5 w-5" />
                    <span>Paris</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm leading-tight text-muted-200">
                    Fri 12 October 10:23 am
                  </div>
                </div>
              </div>
              <div className="mb-1 p-1">
                <div className="flex">
                  <div className="flex flex-1 items-end justify-center text-center text-7xl text-white">
                    <Icon icon="fa6-solid:cloud" className="h-16 w-16" />
                    <span>31°</span>
                  </div>
                </div>
              </div>
              <div className="mb-2 p-2">
                <div className="text-center">
                  <div className="text-lg leading-tight text-white">
                    34°/26° Feels like 36°
                  </div>
                  <div className="text-lg font-medium leading-tight text-white">
                    Cloudy
                  </div>
                </div>
              </div>
              <div className="mb-1 text-xs text-white">Today</div>
              <div className="mb-2 flex rounded-xl bg-indigo-200 bg-opacity-20 p-2">
                <div className="flex-1 text-center text-white ">
                  <div className="text-xs">8:30 am</div>
                  <div className="flex justify-center">
                    <Icon icon="solar:cloud-bold" />
                  </div>
                  <div className="text-xs">27°</div>
                </div>
                <div className="flex-1 text-center text-white">
                  <div className="text-xs">11:30 am</div>
                  <div className="flex justify-center">
                    <Icon icon="solar:cloud-sun-2-bold" />
                  </div>
                  <div className="text-xs">29°</div>
                </div>
                <div className="flex-1 text-center text-white">
                  <div className="text-xs">3:30 pm</div>
                  <div className="flex justify-center">
                    <Icon icon="solar:cloud-sun-2-bold" />
                  </div>
                  <div className="text-xs">27°</div>
                </div>
                <div className="flex-1 text-center text-white">
                  <div className="text-xs">7:30 pm</div>
                  <div className="flex justify-center">
                    <Icon icon="solar:cloud-bolt-bold" />
                  </div>
                  <div className="text-xs">26°</div>
                </div>
              </div>
            </div>

            <ListWidget title="Family members">
              <ListWidgetItem
                title="Andrew Frost"
                text="All permissions"
                avatar="/img/avatars/6.svg"
                href="#"
              />
              <ListWidgetItem
                title="Mary Frost"
                text="All permissions"
                avatar="/img/avatars/22.svg"
                href="#"
              />
              <ListWidgetItem
                title="Maggie Frost"
                text="Limited permissions"
                avatar="/img/avatars/9.svg"
                href="#"
              />
              <ListWidgetItem
                title="Lana Frost"
                text="Limited permissions"
                avatar="/img/avatars/12.svg"
                href="#"
              />
            </ListWidget>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default DomoticDashboard;
