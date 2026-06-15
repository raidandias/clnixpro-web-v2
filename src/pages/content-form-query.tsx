import React from 'react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';

import OperatorDropdown from '@/components/pages/form/OperatorDropdown';

import { Icon } from '@iconify/react';

const QueryForm = () => {
  return (
    <Layout title="Query Form" color="muted">
      <main id="form-wrapper">
        <form action="" className="mx-auto w-full max-w-4xl">
          <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
            <Card color="contrast">
              <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800 md:px-8">
                <div>
                  <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                    Query builder
                  </h2>
                  <p className="text-sm text-muted-400">
                    Build your custom query
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <IconButton type="button" size="sm" color="muted">
                    <Icon icon="mingcute:sparkles-2-fill" className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 divide-x divide-muted-200 dark:divide-muted-800 md:grid-cols-12">
                <div className="col-span-12">
                  <div className="p-4 md:p-6">
                    <div className="space-y-3 rounded-lg border border-muted-200 p-4 dark:border-muted-800">
                      <div className="flex flex-col gap-3 md:flex-row md:items-center">
                        <div className="flex grow flex-col gap-3 rounded-lg border border-muted-300 bg-muted-50 p-3 dark:border-muted-800 dark:bg-muted-900/70 md:h-14 md:flex-row  md:items-center md:p-0">
                          <div className="flex h-full cursor-grab items-center justify-center border-muted-300 px-3 dark:border-muted-800 md:border-e">
                            <Icon
                              icon="ph:dots-six-vertical"
                              className="h-5 w-5 text-muted-500"
                            />
                          </div>
                          <div className="grow">
                            <Select
                              options={[
                                'Expected Amount',
                                'Forecasted Amount',
                                'Expected Sales',
                                'Expected Revenue',
                                'Expected Profit',
                                'Fiscal Year',
                              ]}
                            />
                          </div>
                          <div className="flex items-center justify-end md:justify-start">
                            <OperatorDropdown />
                          </div>
                          <div className="w-full md:w-40">
                            <Input type="number" placeholder="Ex: 175000" />
                          </div>
                          <button
                            type="button"
                            className="flex h-full items-center justify-center rounded-e-lg border-muted-300 px-3 text-muted-500 transition-colors duration-300 hover:!bg-danger-500/20 hover:!text-danger-500 dark:border-muted-800 md:ms-auto md:border-s"
                          >
                            <Icon icon="ph:trash" className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3 md:flex-row md:items-center">
                        <div className="flex grow flex-col gap-3 rounded-lg border border-muted-300 bg-muted-50 p-3 dark:border-muted-800 dark:bg-muted-900/70 md:h-14 md:flex-row md:items-center md:p-0">
                          <div className="flex h-full items-center justify-center border-muted-300 px-3 dark:border-muted-800 md:border-e">
                            <Icon
                              icon="ph:dots-six-vertical"
                              className="h-5 w-5 text-muted-500"
                            />
                          </div>
                          <div className="grow">
                            <Select
                              options={[
                                'Operation Status',
                                'Transaction Status',
                                'Approval Status',
                              ]}
                            />
                          </div>
                          <div className="flex items-center justify-end md:justify-start">
                            <OperatorDropdown />
                          </div>
                          <div className="w-full md:w-40">
                            <Select
                              options={[
                                'Pending',
                                'Complete',
                                'Blocked',
                                'Cancelled',
                              ]}
                            />
                          </div>
                          <button
                            type="button"
                            className="flex h-full items-center justify-center rounded-e-lg border-muted-300 px-3 text-muted-500 transition-colors duration-300 hover:!bg-danger-500/20 hover:!text-danger-500 dark:border-muted-800 md:ms-auto md:border-s"
                          >
                            <Icon icon="ph:trash" className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3 md:flex-row md:items-center">
                        <div className="w-full md:w-24">
                          <Select
                            size="sm"
                            shape="full"
                            options={['Or', 'And', 'Unless']}
                          />
                        </div>
                        <div className="flex grow flex-col gap-3 rounded-lg border border-muted-300 bg-muted-50 p-3 dark:border-muted-800 dark:bg-muted-900/70 md:h-14 md:flex-row md:items-center md:p-0">
                          <div className="flex h-full cursor-grab items-center justify-center border-muted-300 px-3 dark:border-muted-800 md:border-e">
                            <Icon
                              icon="ph:dots-six-vertical"
                              className="h-5 w-5 text-muted-500"
                            />
                          </div>
                          <div className="grow">
                            <Select
                              options={[
                                'Last modified date',
                                'Forecasted Amount',
                                'Expected Sales',
                                'Expected Revenue',
                                'Expected Profit',
                                'Fiscal Year',
                              ]}
                            />
                          </div>
                          <div className="flex items-center justify-end md:justify-start">
                            <OperatorDropdown />
                          </div>
                          <div className="w-full md:w-auto">
                            <Select
                              icon="ion:calendar-outline"
                              options={[
                                'Today',
                                'Yesterday',
                                'Last week',
                                'Last month',
                                'Last year',
                              ]}
                            />
                          </div>
                          <button
                            type="button"
                            className="flex h-full items-center justify-center rounded-e-lg border-muted-300 px-3 text-muted-500 transition-colors duration-300 hover:!bg-danger-500/20 hover:!text-danger-500 dark:border-muted-800 md:ms-auto md:border-s"
                          >
                            <Icon icon="ph:trash" className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <button
                          type="button"
                          className="!mt-6 flex items-center gap-2 text-primary-500 underline-offset-4 hover:underline"
                        >
                          <Icon icon="lucide:plus" className="h-5 w-5" />
                          <span className="font-mediup text-sm">
                            Add condition
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-3 border-t border-muted-200 p-4 dark:border-muted-800 md:flex-row md:items-center md:px-6">
                <div className="flex gap-2">
                  <Button type="button" className="w-full md:w-auto">
                    <Icon icon="lucide:plus-circle" className="h-4 w-4" />
                    <span>Add Rule</span>
                  </Button>
                  <Button type="button" className="w-full md:w-auto">
                    <Icon icon="lucide:folder-plus" className="h-4 w-4" />
                    <span>Add Inner Group</span>
                  </Button>
                </div>
                <div>
                  <Button
                    type="submit"
                    color="primary"
                    className="w-full md:w-auto"
                  >
                    <span>Run Query</span>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default QueryForm;
