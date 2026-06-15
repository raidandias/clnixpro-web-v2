import React, { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';
import RangeSlider from '@/components/elements/addons/range-slider/RangeSlider';

import ProfileWidget from '@/components/widgets/ProfileWidget';

const SupportBilling = () => {
  const [activeRate, setActiveRate] = useState('hourly');
  const [hourlyRate, setHourlyRate] = useState(80);
  const [dailyRate, setDailyRate] = useState(490);
  const [activeCard, setActiveCard] = useState(1);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null); // Clear previous errors when a new request starts

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to submit the data. Please try again.');
      }

      // Handle response if necessary
      const data = await response.json();
      // ...
    } catch (error: any) {
      // Capture the error message to display to the user
      setError(error.message);
      console.error(error);
    } finally {
      setIsLoading(false);
      notify();
    }
  }

  const notify = () => toast.success('Successfully saved!');

  return (
    <Layout title="Billing" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />

      <main id="support-billing">
        <form
          onSubmit={onSubmit}
          className="mx-auto grid w-full max-w-6xl grid-cols-12 gap-6 lg:flex-row"
        >
          <div className="order-1 col-span-12 lg:order-first lg:col-span-7 ltablet:col-span-7">
            <Card color="contrast" className="p-6 md:p-10">
              <h2 className="text-lg font-medium tracking-wider text-muted-800 dark:text-muted-100">
                Manage your plan
              </h2>
              <p className="mt-4 text-sm text-muted-500 dark:text-muted-400">
                Effective pricing plan management requires careful consideration
                of market dynamics, customer feedback, and cost structures to
                ensure competitiveness and profitability. Pick the right plan to
                start enjoying all the features and perks as soon as possible.
              </p>

              <div className="my-10 flex flex-col items-center rounded-xl border-2 border-primary-700 bg-primary-500/20 p-4 md:flex-row md:justify-between">
                <div className="flex flex-col items-center justify-center gap-5 text-center md:flex-row md:justify-start md:text-start">
                  <div className="mask mask-blob flex h-16 w-16 items-center justify-center bg-primary-500 text-white">
                    <Icon icon="ph:buildings-duotone" className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-semibold tracking-wider text-muted-700 dark:text-muted-100">
                      Business
                    </h3>
                    <Link
                      href="/content-support-pricing"
                      className="text-xs font-medium uppercase tracking-wider text-primary-700 underline-offset-4 hover:underline dark:text-primary-300"
                    >
                      change plan
                    </Link>
                  </div>
                </div>
                <div className="mt-2 md:mt-0">
                  <span className="text-muted-500 dark:text-white">$</span>{' '}
                  <span className="text-3xl text-muted-800 dark:text-white">
                    125{' '}
                  </span>{' '}
                  <span className="text-muted-500 dark:text-white">/ year</span>
                </div>
              </div>

              <div className="my-10">
                <h3 className="mb-6 text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                  Payment details
                </h3>
                <div className="w-full space-y-3">
                  <Card
                    color="contrast"
                    shadow={activeCard === 1 ? 'flat' : 'none'}
                    className={`p-4 transition-colors duration-300 `}
                  >
                    <div className="flex flex-col items-center justify-start gap-3 text-center md:flex-row md:text-start">
                      <Icon
                        icon="pepicons-print:credit-card-circle"
                        className={`h-10 w-10 transition-colors duration-300
                          ${
                            activeCard === 1
                              ? 'text-success-500'
                              : 'text-muted-400'
                          }
                        `}
                      />
                      <div>
                        <h5 className="text-sm font-medium text-muted-800 dark:text-muted-100">
                          Credit card
                        </h5>
                        <p className="text-xs text-muted-400">
                          2344 xxxx xxxx xxxx 4444
                        </p>
                      </div>
                      <div className="md:ms-auto">
                        {activeCard === 1 ? (
                          <Icon
                            icon="ph:check-circle-duotone"
                            className="h-6 w-6 text-success-500"
                          />
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            color="muted"
                            onClick={() => {
                              setActiveCard(1);
                            }}
                          >
                            Select Card
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                  <Card
                    color="contrast"
                    shadow={activeCard === 2 ? 'flat' : 'none'}
                    className={`p-4 transition-colors duration-300`}
                  >
                    <div className="flex flex-col items-center justify-start gap-3 text-center md:flex-row md:text-start">
                      <Icon
                        icon="pepicons-print:credit-card-circle"
                        className={`h-10 w-10 transition-colors duration-300
                          ${
                            activeCard === 2
                              ? 'text-success-500'
                              : 'text-muted-400'
                          }
                        `}
                      />
                      <div>
                        <h5 className="text-sm font-medium text-muted-800 dark:text-muted-100">
                          Credit card
                        </h5>
                        <p className="text-xs text-muted-400">
                          3739 xxxx xxxx xxxx 4927
                        </p>
                      </div>
                      <div className="md:ms-auto">
                        {activeCard === 2 ? (
                          <Icon
                            icon="ph:check-circle-duotone"
                            className="h-6 w-6 text-success-500"
                          />
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            color="muted"
                            onClick={() => {
                              setActiveCard(2);
                            }}
                          >
                            Select Card
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              <h3 className="mb-6 text-base font-medium tracking-wider text-muted-800 dark:text-muted-100">
                Billing details
              </h3>

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12">
                  <Input
                    type="text"
                    color="muted"
                    label="Email Address"
                    placeholder="Ex: johndoe@gmail.com"
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <Input
                    type="text"
                    color="muted"
                    label="First Name"
                    placeholder="Ex: John"
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <Input
                    type="text"
                    color="muted"
                    label="Last Name"
                    placeholder="Ex: Doe"
                  />
                </div>
                <div className="col-span-12">
                  <Input
                    type="text"
                    color="muted"
                    label="Address line 1"
                    placeholder="Ex: 23, Santa Marina Avenue"
                  />
                </div>
                <div className="col-span-12">
                  <Input
                    type="text"
                    color="muted"
                    label="Address line 2"
                    placeholder="Ex: Block 23-C, Suite G-623"
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Input
                    type="text"
                    color="muted"
                    label="City"
                    placeholder="Ex: Las Vegas"
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Input
                    type="text"
                    color="muted"
                    label="Zip Code"
                    placeholder="Ex: 92828"
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Select
                    label="Country"
                    color="muted"
                    options={[
                      'United States',
                      'Canada',
                      'France',
                      'Germany',
                      'China',
                    ]}
                  />
                </div>
              </div>
            </Card>
          </div>
          <div className="order-2 col-span-12 lg:order-last lg:col-span-5 ltablet:col-span-5">
            <div className="flex w-full flex-col justify-start gap-6">
              <ProfileWidget
                image="/img/avatars/15.svg"
                name="Josh Meyers"
                role="Software Engineer"
                type="inverted"
                stats={[
                  { name: 'Followers', data: '43K' },
                  { name: 'Following', data: '1.2K' },
                  { name: 'Tweets', data: '2791' },
                ]}
              />

              <Card color="contrast" className="p-6 lg:p-8">
                <h3 className="font-medium tracking-wider text-muted-800 dark:text-muted-100">
                  Manage your rates
                </h3>
                <p className="mt-2 text-sm text-muted-500 dark:text-muted-400">
                  Please set up your hourly or daily rate so that customers are
                  aware of how much you charge for a service.
                </p>
                <div className="my-4 flex justify-between gap-5">
                  <Button
                    type="button"
                    color={activeRate === 'hourly' ? 'primary' : 'default'}
                    className="w-full"
                    onClick={() => setActiveRate('hourly')}
                  >
                    Hourly
                  </Button>
                  <Button
                    type="button"
                    color={activeRate === 'daily' ? 'primary' : 'default'}
                    className="w-full"
                    onClick={() => setActiveRate('daily')}
                  >
                    Daily
                  </Button>
                </div>
                {activeRate === 'hourly' ? (
                  <div className="mb-4 mt-6">
                    <div>
                      <span className="text-muted-400">$</span>
                      <span className="text-2xl text-black">{hourlyRate}</span>
                      <span className="text-muted-400"> / hour</span>
                    </div>
                    <div className="mt-4">
                      <RangeSlider
                        legend
                        min={20}
                        max={340}
                        value={hourlyRate}
                        valuePrefix="$"
                        onSliderChange={(value) => setHourlyRate(value)}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mb-4 mt-6">
                    <div>
                      <span className="text-muted-400">$</span>
                      <span className="text-2xl text-black">{dailyRate}</span>
                      <span className="text-muted-400"> / day</span>
                    </div>
                    <div className="mt-4">
                      <RangeSlider
                        legend
                        min={160}
                        max={890}
                        value={dailyRate}
                        valuePrefix="$"
                        onSliderChange={(value) => setDailyRate(value)}
                      />
                    </div>
                  </div>
                )}
              </Card>

              <div className="flex gap-4">
                <ButtonLink
                  href="/content-support-pricing"
                  size="lg"
                  className="w-full"
                >
                  Cancel
                </ButtonLink>
                <Button
                  type="submit"
                  loading={isLoading}
                  size="lg"
                  color="primary"
                  className="w-full"
                >
                  Save Details
                </Button>
              </div>
            </div>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default SupportBilling;
