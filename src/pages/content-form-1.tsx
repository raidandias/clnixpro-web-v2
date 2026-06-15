import React, { useState, type FormEvent } from 'react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';
import Textarea from '@/components/elements/form/textarea/Textarea';
import Radio from '@/components/elements/form/radio//Radio';
import InputFileField from '@/components/elements/form/input-file-field/InputFileField';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

import { Icon } from '@iconify/react';

const HorizontalForm = () => {
  //Form fields state
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    company: '',
    role: '',
    department: '',
    email: '',
    phone: '',
    gender: 'male',
    notes: '',
    internalNotes: '',
    notifications: true,
    contactType: 'freelancer',
    file: '',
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

  const notify = () => toast.success('Contact successfully created!');
  return (
    <Layout title="Horizontal Form" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main id="form-wrapper">
        <form onSubmit={onSubmit} className="mx-auto w-full max-w-6xl">
          <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
            <Card color="contrast">
              <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
                <div>
                  <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                    Horizontal Form
                  </h2>
                  <p className="text-sm text-muted-400">Create a new contact</p>
                </div>
                <div className="flex items-center gap-2">
                  <IconButton type="button" size="sm">
                    <Icon icon="mingcute:classify-2-fill" className="h-4 w-4" />
                  </IconButton>
                  <IconButton type="button" size="sm">
                    <Icon
                      icon="mingcute:fingerprint-fill"
                      className="h-4 w-4"
                    />
                  </IconButton>
                  <IconButton type="button" size="sm" color="muted">
                    <Icon icon="mingcute:sparkles-2-fill" className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 divide-x divide-muted-200 dark:divide-muted-800 md:grid-cols-12">
                <div className="col-span-12 lg:col-span-7 ltablet:col-span-6">
                  <div className="p-6 md:p-8">
                    <div className="relative space-y-4">
                      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
                        <div className="flex place-items-stretch items-center lg:justify-end">
                          <p className="text-sm text-muted-500 dark:text-muted-400 lg:text-end">
                            Full Name
                          </p>
                        </div>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:col-span-4">
                          <Input
                            icon="mingcute:user-3-fill"
                            placeholder="Ex: John"
                            name="firstName"
                            value={formState.firstName}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                firstName: e.target.value,
                              })
                            }
                          />
                          <Input
                            icon="mingcute:user-3-fill"
                            placeholder="Ex: Doe"
                            name="lastName"
                            value={formState.lastName}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                lastName: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
                        <div className="flex place-items-stretch items-center lg:justify-end">
                          <p className="text-sm text-muted-500 dark:text-muted-400 lg:text-end">
                            Company
                          </p>
                        </div>
                        <div className="grid flex-grow-[5] grid-cols-1 gap-3 md:grid-cols-2 lg:col-span-4">
                          <Input
                            icon="mingcute:building-1-fill"
                            placeholder="Ex: Acme Inc"
                            name="company"
                            value={formState.company}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                company: e.target.value,
                              })
                            }
                          />
                          <Input
                            icon="mingcute:suitcase-fill"
                            placeholder="Ex: Software Engineer"
                            name="role"
                            value={formState.role}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                role: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
                        <div className="flex place-items-stretch items-center lg:justify-end">
                          <p className="text-sm text-muted-500 dark:text-muted-400 lg:text-end">
                            Department
                          </p>
                        </div>
                        <div className="grid flex-grow-[5] grid-cols-1 gap-3 md:grid-cols-2 lg:col-span-4">
                          <Select
                            options={[
                              {
                                label: 'Engineering',
                                value: 'engineering',
                              },
                              {
                                label: 'Business Development',
                                value: 'business-development',
                              },
                              { label: 'Marketing', value: 'marketing' },
                              { label: 'Sales', value: 'sales' },
                            ]}
                            value={formState.department}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                department: e.target.value,
                              })
                            }
                          />
                          <Input
                            icon="mingcute:mail-fill"
                            placeholder="Email Address"
                            name="email"
                            value={formState.email}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                email: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-5  lg:gap-6">
                        <div className="flex place-items-stretch items-center lg:justify-end">
                          <p className="text-sm text-muted-500 dark:text-muted-400 lg:text-end">
                            Gender
                          </p>
                        </div>
                        <div className="flex items-center gap-2 lg:col-span-4">
                          <Radio
                            color="primary"
                            label="Male"
                            checked={formState.gender === 'male'}
                            onChange={() => {
                              setFormState({
                                ...formState,
                                gender: 'male',
                              });
                            }}
                          />
                          <Radio
                            color="primary"
                            label="Female"
                            name="contact_gender"
                            checked={formState.gender === 'female'}
                            onChange={() => {
                              setFormState({
                                ...formState,
                                gender: 'female',
                              });
                            }}
                          />
                          <Radio
                            color="primary"
                            label="Other"
                            name="contact_gender"
                            checked={formState.gender === 'other'}
                            onChange={() => {
                              setFormState({
                                ...formState,
                                gender: 'other',
                              });
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
                        <div className="flex place-items-stretch items-center lg:justify-end">
                          <p className="text-sm text-muted-500 dark:text-muted-400 lg:text-end">
                            Phone number
                          </p>
                        </div>
                        <div className="lg:col-span-4">
                          <Input
                            addon="+44"
                            placeholder="Your phone number"
                            name="phone"
                            value={formState.phone}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                phone: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
                        <div className="flex place-items-start items-start lg:justify-end">
                          <p className="text-sm text-muted-500 dark:text-muted-400 lg:text-end">
                            Notes
                          </p>
                        </div>
                        <div className="lg:col-span-4">
                          <Textarea
                            placeholder="Some quick notes about this contact..."
                            value={formState.notes}
                            onChange={(e) => {
                              setFormState({
                                ...formState,
                                notes: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
                        <div className="flex place-items-stretch items-center lg:justify-end"></div>

                        <div className="lg:col-span-4">
                          <ToggleSwitch
                            id="switch-notifications"
                            label="Notifications"
                            sublabel="Receive general notifications"
                            color="primary"
                            checked={formState.notifications}
                            onChange={() => {
                              setFormState({
                                ...formState,
                                notifications: !formState.notifications,
                              });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-5 ltablet:col-span-6">
                  <div className="flex h-full flex-col gap-6 p-6 md:p-8">
                    <div className="rounded-lg border border-muted-200 p-4 dark:border-muted-800">
                      <Card color="mutedContrast" className="space-y-3 p-6">
                        <div className="flex items-center">
                          <Radio
                            color="primary"
                            label="Freelancer"
                            checked={formState.contactType === 'freelancer'}
                            onChange={() => {
                              setFormState({
                                ...formState,
                                contactType: 'freelancer',
                              });
                            }}
                          />
                          <div className="ms-auto">
                            <span className="text-sm font-medium text-muted-600 dark:text-muted-400">
                              Custom payouts
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Radio
                            color="primary"
                            label="Employee"
                            checked={formState.contactType === 'employee'}
                            onChange={() => {
                              setFormState({
                                ...formState,
                                contactType: 'employee',
                              });
                            }}
                          />
                          <div className="ms-auto">
                            <span className="text-sm font-medium text-muted-600 dark:text-muted-400">
                              Monthly payouts
                            </span>
                          </div>
                        </div>
                      </Card>
                    </div>
                    <div className="relative">
                      <Textarea
                        label="Internal Notes"
                        color="muted"
                        placeholder="Some internal notes that won't be public..."
                        rows={5}
                        value={formState.internalNotes}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            internalNotes: e.target.value,
                          });
                        }}
                      />
                    </div>
                    <div className="relative">
                      <InputFileField
                        id="fileAttachment"
                        label="Attach File"
                        value={formState.file}
                        onChange={(e) => {
                          const files = (e.target as HTMLInputElement).files;
                          setFormState({
                            ...formState,
                            file: files ? files[0].name : '',
                          });
                        }}
                      />
                    </div>
                    <div className="mt-auto flex w-full items-center gap-4">
                      <ButtonLink href="#" size="lg" className="w-full">
                        Cancel
                      </ButtonLink>
                      <Button
                        type="submit"
                        loading={isLoading}
                        color="primary"
                        variant="solid"
                        shadow="primary"
                        size="lg"
                        className="w-full"
                      >
                        Create Contact
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default HorizontalForm;
