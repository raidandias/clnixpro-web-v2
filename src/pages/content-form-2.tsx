import React, { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import InputMask from 'react-input-mask';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';

const VerticalForm = () => {
  //Form fields state
  const [formState, setFormState] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
    email: '',
    paymentMethod: 'card',
  });

  //Other states
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  //Submit form handler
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

  const notify = () => toast.success('Success! Redirecting you shortly');
  return (
    <Layout title="Form" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <div id="form-wrapper">
        <div className="relative mx-auto max-w-5xl">
          <form onSubmit={onSubmit} className="grid grid-cols-12 gap-6">
            <div className="order-2 col-span-12 lg:order-1 lg:col-span-7 ltablet:order-1 ltablet:col-span-7">
              <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                <Card color="contrast" className="overflow-hidden">
                  <div className="relative p-4">
                    <Image
                      className="h-40 w-full rounded-lg object-cover object-center"
                      src="/img/ui/12.png"
                      width={460}
                      height={180}
                      alt="Pay background"
                    />
                    <div className="absolute -bottom-6 end-0 start-0 z-[1] mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                      <Avatar
                        src="/img/avatars/2.svg"
                        size="xl"
                        className="scale-90"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <div className="px-8 pb-6">
                      <div className="mb-6 mt-8 text-center">
                        <h2 className="mb-2 text-xl font-medium leading-snug text-muted-800 dark:text-muted-100">
                          Javascript Fundamentals
                        </h2>
                        <div className="mx-auto max-w-md text-sm text-muted-500 dark:text-muted-400">
                          This course is designed with hands-on exercises,
                          real-world examples, and expert guidance to ensure you
                          gain practical experience alongside theoretical
                          knowledge
                        </div>
                      </div>

                      <div className="mx-auto mb-6 flex max-w-sm justify-center">
                        <div className="relative flex w-full gap-2 rounded-lg bg-muted-100 p-2 dark:bg-muted-800">
                          <Button
                            type="button"
                            color={
                              formState.paymentMethod === 'card'
                                ? 'primary'
                                : 'contrast'
                            }
                            className="w-full"
                            onClick={() =>
                              setFormState({
                                ...formState,
                                paymentMethod: 'card',
                              })
                            }
                          >
                            Credit Card
                          </Button>
                          <Button
                            type="button"
                            color={
                              formState.paymentMethod === 'paypal'
                                ? 'primary'
                                : 'contrast'
                            }
                            className="w-full"
                            onClick={() =>
                              setFormState({
                                ...formState,
                                paymentMethod: 'paypal',
                              })
                            }
                          >
                            PayPal
                          </Button>
                        </div>
                      </div>

                      <div>
                        <div className="space-y-4">
                          {/* <div>
                            <InputMask
                              mask="9999 9999 9999 9999"
                              value={formState.cardNumber}
                              onChange={(e) => {
                                setFormState({
                                  ...formState,
                                  cardNumber: e.target.value,
                                });
                              }}
                            >
                              <Input
                                label="Card Number"
                                icon="mingcute:bank-card-fill"
                                placeholder="Ex: 4242 4242 4242 4242"
                                name="card_number"
                              />
                            </InputMask>
                          </div> */}
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="relative">
                              <InputMask
                                mask="99/9999"
                                value={formState.cardExpiry}
                                onChange={(e) => {
                                  setFormState({
                                    ...formState,
                                    cardExpiry: e.target.value,
                                  });
                                }}
                              >
                                <Input
                                  label="Expiry Date"
                                  icon="mingcute:calendar-fill"
                                  placeholder="MM/YYYY"
                                  name="card_expiry"
                                />
                              </InputMask>
                            </div>
                            <div className="relative">
                              <InputMask
                                mask="999"
                                value={formState.cardCvc}
                                onChange={(e) => {
                                  setFormState({
                                    ...formState,
                                    cardCvc: e.target.value,
                                  });
                                }}
                              >
                                <Input
                                  label="CVC"
                                  icon="mingcute:lock-fill"
                                  placeholder="Ex: 367"
                                  name="card_cvc"
                                />
                              </InputMask>
                            </div>
                          </div> */}
                          <div>
                            <Input
                              label="Name on Card"
                              icon="mingcute:user-3-fill"
                              placeholder="Ex: John Doe"
                              name="card_name"
                              value={formState.cardName}
                              onChange={(e) => {
                                setFormState({
                                  ...formState,
                                  cardName: e.target.value,
                                });
                              }}
                            />
                          </div>
                          <div>
                            <Input
                              label="Email Address"
                              icon="mingcute:mail-fill"
                              placeholder="Ex: johndoe@gmail.com"
                              name="email"
                              value={formState.email}
                              onChange={(e) => {
                                setFormState({
                                  ...formState,
                                  email: e.target.value,
                                });
                              }}
                            />
                          </div>
                        </div>
                        <div className="mt-6">
                          <div>
                            <Button
                              type="submit"
                              loading={isLoading}
                              size="lg"
                              color="primary"
                              className="w-full"
                            >
                              Pay with{' '}
                              {formState.paymentMethod === 'card'
                                ? 'Card'
                                : 'Paypal'}{' '}
                              - $89.00
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
            <div className="order-1 col-span-12 lg:order-2 lg:col-span-5 ltablet:order-2 ltablet:col-span-5">
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                  <Card color="contrast" className="px-6 py-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center space-x-2">
                        <Link href="#">
                          <Avatar src="/img/avatars/2.svg" size="sm">
                            <div className="absolute bottom-0 end-0 flex h-5 w-5 items-center justify-center rounded-full bg-white">
                              <div className="flex h-4 w-4 items-center justify-center">
                                <Icon
                                  icon="circle-flags:it"
                                  className="h-4 w-4"
                                />
                              </div>
                            </div>
                          </Avatar>
                          <span className="sr-only">Avatar</span>
                        </Link>
                        <div>
                          <h3 className="font-sans font-medium leading-6 text-muted-800 dark:text-muted-100">
                            Maya Piretti
                          </h3>
                          <p className="font-sans text-xs text-muted-400">
                            Course Instructor
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button size="sm" color="contrast">
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                  <Card color="contrast" className="p-6 md:p-8">
                    <div className="mb-6">
                      <h3 className="text-muted-800 dark:text-muted-100">
                        Course Benefits
                      </h3>
                    </div>
                    <div className="pb-3">
                      <ul className="space-y-4">
                        <li className="flex gap-4">
                          <Icon
                            icon="lucide:check"
                            className="mt-1 h-4 w-4 max-w-xs shrink-0 text-success-500"
                          />
                          <p className="text-sm text-muted-600 dark:text-muted-400">
                            A well written course that goes over the
                            fundamentals of Javascript.
                          </p>
                        </li>
                        <li className="flex gap-4">
                          <Icon
                            icon="lucide:check"
                            className="mt-1 h-4 w-4 shrink-0 text-success-500"
                          />
                          <p className="max-w-xs text-sm text-muted-600 dark:text-muted-400">
                            Code samples and examples are provided to help you
                            get started.
                          </p>
                        </li>
                        <li className="flex gap-4">
                          <Icon
                            icon="lucide:check"
                            className="mt-1 h-4 w-4 shrink-0 text-success-500"
                          />
                          <p className="max-w-xs text-sm text-muted-600 dark:text-muted-400">
                            Theoric and practical knowledge.
                          </p>
                        </li>
                        <li className="flex gap-4">
                          <Icon
                            icon="lucide:check"
                            className="mt-1 h-4 w-4 shrink-0 text-success-500"
                          />
                          <p className="max-w-xs text-sm text-muted-600 dark:text-muted-400">
                            Fast learning curve
                          </p>
                        </li>
                      </ul>
                    </div>
                  </Card>
                </div>

                <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                  <Card color="mutedContrast" className="p-6 md:p-8">
                    <div className="mb-6">
                      <h3>Platform Benefits</h3>
                    </div>
                    <div className="pb-3">
                      <ul className="space-y-4">
                        <li className="flex gap-4">
                          <Icon
                            icon="lucide:check"
                            className="mt-1 h-4 w-4 shrink-0 text-success-500"
                          />
                          <p className="max-w-xs text-sm text-muted-600 dark:text-muted-400">
                            24/7 support portal
                          </p>
                        </li>
                        <li className="flex gap-4">
                          <Icon
                            icon="lucide:check"
                            className="mt-1 h-4 w-4 shrink-0 text-success-500"
                          />
                          <p className="max-w-xs text-sm text-muted-600 dark:text-muted-400">
                            14-Day money back guarantee
                          </p>
                        </li>
                        <li className="flex gap-4">
                          <Icon
                            icon="lucide:check"
                            className="mt-1 h-4 w-4 shrink-0 text-success-500"
                          />
                          <p className="max-w-xs text-sm text-muted-600 dark:text-muted-400">
                            Lifetime updates
                          </p>
                        </li>
                      </ul>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default VerticalForm;
