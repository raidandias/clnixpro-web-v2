import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import MinimalLayout from '@/layouts/Minimal';
import MinimalHeader from '@/components/widgets/MinimalHeader';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Input from '@/components/elements/form/input/Input';
import Progress from '@/components/elements/base/progress/Progress';
import Select from '@/components/elements/form/select/Select';
import Textarea from '@/components/elements/form/textarea/Textarea';

export default function AuthWizard() {
  const steps = 5;
  const [step, setStep] = useState(1);

  function getProgress() {
    switch (step) {
      case 1:
        return 0;
      case 2:
        return 25;
      case 3:
        return 50;
      case 4:
        return 75;
      case 5:
        return 100;
      default:
        return 0;
    }
  }
  return (
    <MinimalLayout title="Wizard" color="muted">
      <main className="relative min-h-screen">
        <MinimalHeader />
        <div className="absolute inset-x-0 top-24 z-10 mx-auto max-w-xs md:max-w-md lg:top-20 lg:max-w-lg ltablet:max-w-md">
          <div className="relative flex w-full">
            <Progress size="sm" color="primary" value={getProgress()} />
            <button
              type="button"
              className={`absolute -start-2 -top-4 flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white transition-colors duration-300 dark:bg-muted-950
                ${
                  step >= 1
                    ? 'border-primary-500 text-primary-500'
                    : 'border-muted-200 text-muted-400 dark:border-muted-800'
                }
              `}
              onClick={() => setStep(1)}
            >
              <Icon icon="ph:user-duotone" className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`absolute -top-4 start-[calc(25%_-_1.25rem)] flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white dark:bg-muted-950
              ${
                step >= 2
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
              }
              `}
              onClick={() => setStep(2)}
            >
              <Icon icon="ph:crown-duotone" className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`absolute -top-4 start-[calc(50%_-_1.25rem)] flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white dark:bg-muted-950
              ${
                step >= 3
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
              }
              `}
              onClick={() => setStep(3)}
            >
              <Icon icon="ph:sketch-logo-duotone" className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`absolute -top-4 start-[calc(75%_-_1.25rem)] flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white dark:bg-muted-950
              ${
                step >= 4
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
              }
              `}
              onClick={() => setStep(4)}
            >
              <Icon icon="ph:subtract-duotone" className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`absolute -end-2 -top-4 flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white dark:bg-muted-950
              ${
                step >= 5
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
              }
              `}
            >
              <Icon icon="ph:flag-duotone" className="h-4 w-4" />
            </button>
          </div>
        </div>
        <form
          action="#"
          method="POST"
          className="relative mx-auto flex min-h-screen max-w-4xl flex-col items-stretch pt-36"
        >
          {step === 1 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Create an Account
                </h2>
                <p className="text-sm text-muted-400">
                  Start by providing credentials to create your account
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-lg rounded px-8 pb-8">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      icon="lucide:user"
                      color="default"
                      placeholder="Ex: John"
                      label="First Name"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      icon="lucide:user"
                      color="default"
                      placeholder="Ex: Doe"
                      label="Last Name"
                    />
                  </div>
                  <div className="col-span-12">
                    <Input
                      icon="lucide:mail"
                      label="Email address"
                      placeholder="ex: johndoe@gmail.com"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      type="password"
                      icon="lucide:lock"
                      color="default"
                      placeholder=""
                      label="Password"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      type="password"
                      icon="lucide:lock"
                      color="default"
                      placeholder=""
                      label="Confirm Password"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <Button
                    type="button"
                    color="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => setStep(2)}
                  >
                    Continue
                  </Button>
                </div>
                <hr className="my-6 border-t border-muted-200 dark:border-muted-800" />
                <div className="text-center">
                  <p className="mt-8 space-x-2 font-sans text-sm leading-5 text-muted-600 dark:text-muted-400">
                    <span>Having any trouble?</span>
                    <Link
                      href="#"
                      className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                    >
                      Contact us
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          {step === 2 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Select a Role
                </h2>
                <p className="text-sm text-muted-400">
                  Pick one of the following roles to continue
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-3xl rounded px-4 pb-8 md:px-8">
                <div className="px-8">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-ux"
                        defaultChecked
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/2.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon icon="logos:figma" className="h-5 w-5" />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          UI/UX Designer
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-backend"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/16.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon icon="logos:python" className="h-5 w-5" />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Backend Developer
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-frontend"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/25.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon
                                icon="logos:svelte-icon"
                                className="h-5 w-5"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Frontend Developer
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-fullstack"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/10.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon icon="logos:c-sharp" className="h-5 w-5" />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Fullstack Developer
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-mobile"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/23.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon icon="logos:flutter" className="h-5 w-5" />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Mobile Developer
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-architect"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/15.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon
                                icon="logos:kubernetes"
                                className="h-5 w-5"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Solution Architect
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-paas"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/13.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon
                                icon="logos:docker-icon"
                                className="h-5 w-5"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          PaaS Specialist
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-qa"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/20.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon icon="logos:eslint" className="h-5 w-5" />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          QA Engineer
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-database"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/14.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon
                                icon="logos:supabase-icon"
                                className="h-5 w-5"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Database Specialist
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-project"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/22.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon
                                icon="logos:asana-icon"
                                className="h-5 w-5"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Project Manager
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-product"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/18.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon icon="logos:taiga" className="h-5 w-5" />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Product Manager
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-marketing"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/21.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <Icon
                                icon="logos:google-ads"
                                className="h-5 w-5"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Marketing Specialist
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mx-auto mt-12 max-w-sm">
                    <div className="flex w-full gap-4">
                      <Button
                        type="button"
                        size="lg"
                        className="w-full"
                        onClick={() => setStep(1)}
                      >
                        Go Back
                      </Button>
                      <Button
                        type="button"
                        color="primary"
                        size="lg"
                        className="w-full"
                        onClick={() => setStep(3)}
                      >
                        Continue
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          {step === 3 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Pick some skills
                </h2>
                <p className="text-sm text-muted-400">
                  Pick some skills within the following categories
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-4xl space-y-10 rounded px-8 pb-8">
                <div className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <h3 className="mb-1 font-sans font-medium text-muted-800 dark:text-muted-100">
                      UI/UX
                    </h3>
                    <p className="font-sans text-sm text-muted-500 dark:text-muted-400 md:max-w-[190px]">
                      UI/UX design related skills and knowledge
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="border-b border-muted-200 px-4 pb-4 font-sans text-xs text-muted-800 dark:border-muted-800 dark:text-muted-100">
                      UI/UX skills
                    </h3>
                    <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                      <div className="group relative">
                        <input
                          type="checkbox"
                          name="ux_figma"
                          id="ux-figma"
                          className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        />
                        <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                          <Icon icon="logos:figma" className="h-5 w-5" />
                          <span>Figma</span>
                          <Button type="button" size="sm" className="ms-auto">
                            Select
                          </Button>
                          <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                            <Icon
                              icon="ph:check-circle-duotone"
                              className="h-6 w-6 text-success-500"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="ux_sketch"
                            id="ux-sketch"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:sketch" className="h-5 w-5" />
                            <span>Sketch</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="ux_xd"
                            id="ux-xd"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:adobe-xd" className="h-5 w-5" />
                            <span>Adobe XD</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="ux_illustrator"
                            id="ux-illustrator"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:adobe-illustrator"
                              className="h-5 w-5"
                            />
                            <span>Adobe Illustrator</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="ux_zeplin"
                            id="ux-zeplin"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:zeplin" className="h-5 w-5" />
                            <span>Zeplin</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <h3 className="mb-1 font-sans font-medium text-muted-800 dark:text-muted-100">
                      Frontend
                    </h3>
                    <p className="font-sans text-sm text-muted-500 dark:text-muted-400 md:max-w-[190px]">
                      Frontend development related skills and knowledge
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="border-b border-muted-200 px-4 pb-4 font-sans text-xs text-muted-800 dark:border-muted-800 dark:text-muted-100">
                      Frontend skills
                    </h3>
                    <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                      <div className="group relative">
                        <input
                          type="checkbox"
                          name="frontend_react"
                          id="frontend-react"
                          className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        />
                        <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                          <Icon icon="logos:react" className="h-5 w-5" />
                          <span>React</span>
                          <Button type="button" size="sm" className="ms-auto">
                            Select
                          </Button>
                          <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                            <Icon
                              icon="ph:check-circle-duotone"
                              className="h-6 w-6 text-success-500"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="frontend_vue"
                            id="frontend-vue"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:vue" className="h-5 w-5" />
                            <span>Vue</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="frontend_angular"
                            id="frontend-angular"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:angular-icon"
                              className="h-5 w-5"
                            />
                            <span>Angular</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="frontend_svelte"
                            id="frontend-svelte"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:svelte-icon"
                              className="h-5 w-5"
                            />
                            <span>Svelte</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="frontend_next"
                            id="frontend-next"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:nextjs-icon"
                              className="h-5 w-5"
                            />
                            <span>Next.js</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="frontend_nuxt"
                            id="frontend-nuxt"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:nuxt-icon" className="h-5 w-5" />
                            <span>Nuxt</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <h3 className="mb-1 font-sans font-medium text-muted-800 dark:text-muted-100">
                      Backend
                    </h3>
                    <p className="font-sans text-sm text-muted-500 dark:text-muted-400 md:max-w-[190px]">
                      Backend development related skills and knowledge
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="border-b border-muted-200 px-4 pb-4 font-sans text-xs text-muted-800 dark:border-muted-800 dark:text-muted-100">
                      Backend skills
                    </h3>
                    <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                      <div className="group relative">
                        <input
                          type="checkbox"
                          name="backend_python"
                          id="backend-python"
                          className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        />
                        <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                          <Icon icon="logos:python" className="h-5 w-5" />
                          <span>Python</span>
                          <Button type="button" size="sm" className="ms-auto">
                            Select
                          </Button>
                          <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                            <Icon
                              icon="ph:check-circle-duotone"
                              className="h-6 w-6 text-success-500"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="backend_node"
                            id="backend-node"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:nodejs-icon"
                              className="h-5 w-5"
                            />
                            <span>Node.js</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="backend_csharp"
                            id="backend-csharp"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:c-sharp" className="h-5 w-5" />
                            <span>C#</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="backend_laravel"
                            id="backend-laravel"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:laravel" className="h-5 w-5" />
                            <span>Laravel</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="backend_rust"
                            id="backend-rust"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:rust" className="h-5 w-5" />
                            <span>Rust</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="backend_ruby"
                            id="backend-ruby"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:ruby" className="h-5 w-5" />
                            <span>Ruby</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <h3 className="mb-1 font-sans font-medium text-muted-800 dark:text-muted-100">
                      Infrastructure
                    </h3>
                    <p className="font-sans text-sm text-muted-500 dark:text-muted-400 md:max-w-[190px]">
                      Infrastructure related skills and knowledge
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="border-b border-muted-200 px-4 pb-4 font-sans text-xs text-muted-800 dark:border-muted-800 dark:text-muted-100">
                      Infrastructure skills
                    </h3>
                    <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                      <div className="group relative">
                        <input
                          type="checkbox"
                          name="infra_docker"
                          id="infra-docker"
                          className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        />
                        <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                          <Icon icon="logos:docker-icon" className="h-5 w-5" />
                          <span>Docker</span>
                          <Button type="button" size="sm" className="ms-auto">
                            Select
                          </Button>
                          <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                            <Icon
                              icon="ph:check-circle-duotone"
                              className="h-6 w-6 text-success-500"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col divide-y divide-muted-200 dark:divide-muted-800">
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="infra_kubernetes"
                            id="infra-kubernetes"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon icon="logos:kubernetes" className="h-5 w-5" />
                            <span>Kubernetes</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="infra_terraform"
                            id="infra-terraform"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:terraform-icon"
                              className="h-5 w-5"
                            />
                            <span>Terraform</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="infra_supabase"
                            id="infra-supabase"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:supabase-icon"
                              className="h-5 w-5"
                            />
                            <span>Supabase</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="group relative">
                          <input
                            type="checkbox"
                            name="infra_heroku"
                            id="infra-heroku"
                            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-muted-600 transition-colors duration-300 peer-hover:bg-muted-100 dark:text-muted-400 dark:peer-hover:bg-muted-800 peer-checked:[&>button]:hidden peer-checked:[&>div]:!flex">
                            <Icon
                              icon="logos:heroku-icon"
                              className="h-5 w-5"
                            />
                            <span>Heroku</span>
                            <Button type="button" size="sm" className="ms-auto">
                              Select
                            </Button>
                            <div className="ms-auto hidden h-8 w-12 items-center justify-center">
                              <Icon
                                icon="ph:check-circle-duotone"
                                className="h-6 w-6 text-success-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mx-auto !mt-16 max-w-sm">
                  <div className="flex w-full gap-4">
                    <Button
                      type="button"
                      size="lg"
                      className="w-full"
                      onClick={() => setStep(3)}
                    >
                      Go Back
                    </Button>
                    <Button
                      type="button"
                      color="primary"
                      size="lg"
                      className="w-full"
                      onClick={() => setStep(4)}
                    >
                      Continue
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          {step === 4 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Tell us more about you
                </h2>
                <p className="text-sm text-muted-400">
                  Add some relevant information about you
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-lg rounded px-8 pb-8">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      icon="ph:gender-neuter-duotone"
                      label="Gender"
                      options={['Male', 'Female', 'Other', "Won't say"]}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      icon="ph:coffee-duotone"
                      label="Purpose"
                      options={[
                        'Learning',
                        'Business',
                        'Training',
                        "Won't say",
                      ]}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      icon="ph:suitcase-duotone"
                      label="Position type"
                      options={['Freelance', 'Owner', 'Associate', 'Employee']}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      icon="ph:timer-duotone"
                      label="Availability"
                      options={['Full-Time', 'Partial-Time', 'Custom']}
                    />
                  </div>
                  <div className="col-span-12">
                    <Textarea
                      label="Short bio"
                      placeholder="A few lines about you..."
                      rows={5}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex w-full gap-4">
                    <Button
                      type="button"
                      size="lg"
                      className="w-full"
                      onClick={() => setStep(3)}
                    >
                      Go Back
                    </Button>
                    <Button
                      type="button"
                      color="primary"
                      size="lg"
                      className="w-full"
                      onClick={() => setStep(5)}
                    >
                      Finish
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          {step === 5 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Looks like you&lsquo;re all set
                </h2>
                <p className="text-sm text-muted-400">
                  Thank you for creating an account with us
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-lg rounded px-8 pb-8">
                <Card color="contrast" className="p-6 text-center font-sans">
                  <IconBox
                    icon="ph:check-circle-duotone"
                    variant="pastel"
                    color="success"
                    className="mx-auto mb-4"
                  />
                  <h3 className="mb-1 text-lg font-light text-muted-800 dark:text-muted-100">
                    Account created
                  </h3>
                  <p className="text-sm text-muted-500 dark:text-muted-400">
                    Great, you&lsquo;ve sucessfully created your account. You
                    can immediately start creating projects and tasks.
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <ButtonLink
                      href="/dashboard-finance"
                      color="primary"
                      className="w-full"
                    >
                      Go to Dashboard
                    </ButtonLink>
                  </div>
                </Card>
              </div>
            </div>
          ) : (
            ''
          )}
        </form>
      </main>
    </MinimalLayout>
  );
}
