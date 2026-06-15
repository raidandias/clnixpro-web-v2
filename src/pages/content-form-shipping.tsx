import React, { useState, useEffect, type FormEvent } from 'react';
import { Icon } from '@iconify/react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

const ShippingForm = () => {
  const [formState, setFormState] = useState({
    senderFullName: '',
    senderAddress: '',
    senderZipCode: '',
    senderCity: '',
    receiverFullName: '',
    receiverAddress: '',
    receiverZipCode: '',
    receiverCity: '',
    defaultAddress: false,
  });
  useEffect(() => {}, [formState]);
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

  const notify = () => toast.success('Shipping label saved!');
  return (
    <Layout title="Query Form" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main id="form-wrapper">
        <form
          onSubmit={onSubmit}
          className="mx-auto grid w-full max-w-5xl grid-cols-12 gap-6"
        >
          <div className="col-span-12 rounded-2xl border border-transparent md:col-span-7 lg:border-muted-200 lg:p-4 lg:dark:border-muted-800 ltablet:border-muted-200 ltablet:p-4 ltablet:dark:border-muted-800">
            <Card color="contrast">
              <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800">
                <div>
                  <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                    Shipping
                  </h2>
                  <p className="text-sm text-muted-400">
                    Create shipping label
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <IconButton type="button" size="sm" color="muted">
                    <Icon icon="lucide:arrow-left" className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 divide-x divide-muted-200 dark:divide-muted-800 md:grid-cols-12">
                <div className="col-span-12">
                  <div className="flex">
                    <div className="flex flex-1 items-center gap-2 overflow-hidden py-5 ps-5 text-muted-700 dark:text-muted-100">
                      <Icon icon="ph:truck-duotone" className="h-5 w-5" />
                      <h2 className="inline text-xl font-normal leading-none">
                        Sender
                      </h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-12 gap-2 px-5">
                    <div className="col-span-12">
                      <Input
                        color="muted"
                        placeholder="Full Name"
                        value={formState.senderFullName}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            senderFullName: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="col-span-12">
                      <Input
                        color="muted"
                        placeholder="Address"
                        value={formState.senderAddress}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            senderAddress: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <Input
                        color="muted"
                        placeholder="Zip Code"
                        value={formState.senderZipCode}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            senderZipCode: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-9">
                      <Input
                        color="muted"
                        placeholder="City"
                        value={formState.senderCity}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            senderCity: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="col-span-12">
                      <div className="flex items-center pt-3">
                        <ToggleSwitch
                          id="switch-default"
                          label="Default"
                          sublabel="Save as default address"
                          color="primary"
                          defaultChecked
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="my-8 px-6">
                <hr className="border-t border-muted-200 dark:border-muted-800" />
              </div>
              <div className="grid grid-cols-1 gap-6 divide-x divide-muted-200 dark:divide-muted-800 md:grid-cols-12">
                <div className="col-span-12">
                  <div className="flex">
                    <div className="flex flex-1 items-center gap-2 overflow-hidden pb-5 ps-5 text-muted-700 dark:text-muted-100">
                      <Icon icon="ph:package-duotone" className="h-5 w-5" />
                      <h2 className="inline text-xl font-normal leading-none">
                        Receiver
                      </h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-12 gap-2 px-5 pb-8">
                    <div className="col-span-12">
                      <Input
                        color="muted"
                        placeholder="Full Name"
                        value={formState.receiverFullName}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            receiverFullName: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="col-span-12">
                      <Input
                        color="muted"
                        placeholder="Address"
                        value={formState.receiverAddress}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            receiverAddress: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <Input
                        color="muted"
                        placeholder="Zip Code"
                        value={formState.receiverZipCode}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            receiverZipCode: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-9">
                      <Input
                        color="muted"
                        placeholder="City"
                        value={formState.receiverCity}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            receiverCity: e.target.value,
                          });
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end border-t border-muted-200 p-4 dark:border-muted-800 md:px-6">
                <div className="flex gap-2">
                  <Button type="button" className="flex-1">
                    <span>Cancel</span>
                  </Button>
                  <Button
                    type="submit"
                    loading={isLoading}
                    color="primary"
                    className="flex-1"
                  >
                    <span>Save Label</span>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
          <div className="col-span-12 hidden flex-col gap-6 md:col-span-5 md:block">
            <div className="rounded-2xl border border-transparent lg:border-muted-200 lg:p-4 lg:dark:border-muted-800 ltablet:border-muted-200 ltablet:p-4 ltablet:dark:border-muted-800">
              <Card color="contrast" className="mb-6 p-6 lg:mb-0 ltablet:mb-0">
                <h3 className="mb-6 text-muted-800 dark:text-muted-100">
                  Sender Info
                </h3>
                <div>
                  <ul className="space-y-4">
                    <li>
                      <span className="block text-xs font-medium uppercase text-muted-400">
                        Full Name
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.senderFullName ? (
                          formState.senderFullName
                        ) : (
                          <span>No name provided</span>
                        )}
                      </p>
                    </li>
                    <li>
                      <span className="mb-1 block text-xs font-medium uppercase text-muted-400">
                        Address
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.senderAddress ? (
                          formState.senderAddress
                        ) : (
                          <span>No address provided</span>
                        )}
                      </p>
                    </li>
                    <li>
                      <span className="mb-1 block text-xs font-medium uppercase text-muted-400">
                        Zipcode
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.senderZipCode ? (
                          formState.senderZipCode
                        ) : (
                          <span>No zip code provided</span>
                        )}
                      </p>
                    </li>
                    <li>
                      <span className="mb-1 block text-xs font-medium uppercase text-muted-400">
                        City
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.senderCity ? (
                          formState.senderCity
                        ) : (
                          <span>No city provided</span>
                        )}
                      </p>
                    </li>
                  </ul>
                </div>
              </Card>
            </div>
            <div className="rounded-2xl border border-transparent lg:border-muted-200 lg:p-4 lg:dark:border-muted-800 ltablet:border-muted-200 ltablet:p-4 ltablet:dark:border-muted-800">
              <Card color="contrast" className="p-6">
                <h3 className="mb-6 text-muted-800 dark:text-muted-100">
                  Receiver Info
                </h3>
                <div>
                  <ul className="space-y-4">
                    <li>
                      <span className="mb-1 block text-xs font-medium uppercase text-muted-400">
                        Full Name
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.receiverFullName ? (
                          formState.receiverFullName
                        ) : (
                          <span>No name provided</span>
                        )}
                      </p>
                    </li>
                    <li>
                      <span className="mb-1 block text-xs font-medium uppercase text-muted-400">
                        Address
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.receiverAddress ? (
                          formState.receiverAddress
                        ) : (
                          <span>No address provided</span>
                        )}
                      </p>
                    </li>
                    <li>
                      <span className="mb-1 block text-xs font-medium uppercase text-muted-400">
                        Zipcode
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.receiverZipCode ? (
                          formState.receiverZipCode
                        ) : (
                          <span>No zip code provided</span>
                        )}
                      </p>
                    </li>
                    <li>
                      <span className="mb-1 block text-xs font-medium uppercase text-muted-400">
                        City
                      </span>
                      <p className="text-sm text-muted-500 dark:text-muted-300">
                        {formState.receiverCity ? (
                          formState.receiverCity
                        ) : (
                          <span>No city provided</span>
                        )}
                      </p>
                    </li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default ShippingForm;
