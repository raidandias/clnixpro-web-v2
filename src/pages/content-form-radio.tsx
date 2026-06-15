import React, { useState, type FormEvent } from 'react';
import { Icon } from '@iconify/react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Input from '@/components/elements/form/input/Input';
import RadioHeadless from '@/components/elements/form/radio/RadioHeadless';

const RadioForm = () => {
  const [formState, setFormState] = useState({
    workFlowName: '',
    workflowType: 'new',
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

  const notify = () => toast.success('Workflow successfully created!');
  return (
    <Layout title="Radio Form" color="muted">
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
          className="mx-auto grid w-full max-w-xl grid-cols-12 gap-6"
        >
          <div className="col-span-12">
            <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
              <Card color="contrast" className="flex flex-col">
                <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800">
                  <div>
                    <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                      New Workflow
                    </h2>
                    <p className="text-sm text-muted-400">
                      Create a workflow or start from template
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconButton size="sm" color="muted">
                      <Icon icon="lucide:arrow-left" className="h-4 w-4" />
                    </IconButton>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-x-4 gap-y-3 p-6">
                  <div className="col-span-12">
                    <Input
                      label="Workflow Name"
                      color="muted"
                      icon="mingcute:settings-1-fill"
                      placeholder="Ex: Validation process"
                      value={formState.workFlowName}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          workFlowName: e.target.value,
                        })
                      }
                    />

                    <hr className="border-tborder-muted-200 mb-4 mt-6 dark:border-muted-800" />
                  </div>
                  <div className="col-span-12">
                    <div className="mb-6">
                      <div className="mb-3">
                        <h3 className="font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                          New
                        </h3>
                      </div>
                      <div>
                        <RadioHeadless
                          checked={formState.workflowType === 'new'}
                          onChange={(e) => {
                            setFormState({
                              ...formState,
                              workflowType: 'new',
                            });
                          }}
                        >
                          <Card
                            color="default"
                            className="p-4 peer-checked:!border-primary-500 md:p-5 peer-checked:[&>div>div>div>div]:!border-primary-500"
                          >
                            <div className="flex gap-3">
                              <IconBox
                                color="primary"
                                variant="pastel"
                                icon="tdesign:git-merge"
                                size="xs"
                              />
                              <div>
                                <p className="mb-1 font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                                  New Workflow
                                </p>
                                <p className="text-xs text-muted-400">
                                  Build a new workflow from scratch
                                </p>
                              </div>
                              <div className="ms-auto">
                                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-muted-200 dark:bg-muted-900">
                                  <div className="h-4 w-4 rounded-full border-4 border-transparent bg-white dark:bg-muted-700"></div>
                                </div>
                              </div>
                            </div>
                          </Card>
                        </RadioHeadless>
                      </div>
                    </div>
                    <div>
                      <div className="mb-3">
                        <h3 className="font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                          Templates
                        </h3>
                      </div>
                      <div className="space-y-3">
                        <RadioHeadless
                          checked={
                            formState.workflowType === 'standard-approval'
                          }
                          onChange={(e) => {
                            setFormState({
                              ...formState,
                              workflowType: 'standard-approval',
                            });
                          }}
                        >
                          <Card
                            color="default"
                            className="p-4 peer-checked:!border-success-500 md:p-5 peer-checked:[&>div>div>div>div]:!border-success-500"
                          >
                            <div className="flex gap-3">
                              <IconBox
                                color="success"
                                variant="pastel"
                                icon="lucide:check-circle-2"
                                size="xs"
                              />
                              <div>
                                <p className="mb-1 font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                                  Standard Approval
                                </p>
                                <p className="text-xs text-muted-400">
                                  Build an approval workflow
                                </p>
                              </div>
                              <div className="ms-auto">
                                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-muted-200 dark:bg-muted-900">
                                  <div className="h-4 w-4 rounded-full border-4 border-transparent bg-white dark:bg-muted-700"></div>
                                </div>
                              </div>
                            </div>
                          </Card>
                        </RadioHeadless>
                        <RadioHeadless
                          checked={formState.workflowType === 'process-audit'}
                          onChange={(e) => {
                            setFormState({
                              ...formState,
                              workflowType: 'process-audit',
                            });
                          }}
                        >
                          <Card
                            color="default"
                            className="p-4 peer-checked:!border-warning-500 md:p-5 peer-checked:[&>div>div>div>div]:!border-warning-500"
                          >
                            <div className="flex gap-3">
                              <IconBox
                                color="warning"
                                variant="pastel"
                                icon="lucide:alert-octagon"
                                size="xs"
                              />
                              <div>
                                <p className="mb-1 font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                                  Process Audit
                                </p>
                                <p className="text-xs text-muted-400">
                                  Build a process audit workflow
                                </p>
                              </div>
                              <div className="ms-auto">
                                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-muted-200 dark:bg-muted-900">
                                  <div className="h-4 w-4 rounded-full border-4 border-transparent bg-white dark:bg-muted-700"></div>
                                </div>
                              </div>
                            </div>
                          </Card>
                        </RadioHeadless>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end border-t border-muted-200 p-4 dark:border-muted-800 md:px-6">
                  <div className="flex gap-2">
                    <Button type="button" className="w-28 flex-1">
                      <span>Cancel</span>
                    </Button>
                    <Button
                      type="submit"
                      loading={isLoading}
                      color="primary"
                      className="w-28 flex-1"
                    >
                      <span>Create</span>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default RadioForm;
