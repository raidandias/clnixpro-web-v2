import React, { useState, type FormEvent } from 'react';
import { Icon } from '@iconify/react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import DatePicker from '@/components/elements/form/datepicker/DatePicker';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';
import Textarea from '@/components/elements/form/textarea/Textarea';
import Tooltip from '@/components/elements/base/tooltips/Tooltip';

const looseToNumber = (value: any) => {
  if (typeof value === 'string' && value.endsWith('.')) {
    return value;
  }
  const n = Number.parseFloat(value);
  return Number.isNaN(n) ? value : n;
};

const TrackerForm = () => {
  const [loading, setLoading] = useState(false);
  const [trackingData, setTrackingData] = useState<{
    balance: number;
    income: number;
    expenses: number;
    transactions: {
      amount?: number;
      date: Date;
      label: 'Income' | 'Expense' | string;
      description: string;
    }[];
  }>({
    balance: 2300.46,
    income: 0,
    expenses: 0,
    transactions: [],
  });
  const [newTransaction, setNewTransaction] = useState<{
    amount?: number;
    date: Date;
    label: 'Income' | 'Expense' | string;
    description: string;
  }>({
    amount: 0,
    date: new Date(),
    label: 'Income',
    description: '',
  });
  const addTransaction = () => {
    setLoading(true);
    setTimeout(() => {
      if (newTransaction.amount === 0) return;
      const newTrackingData = { ...trackingData };
      newTrackingData.transactions.push(newTransaction);
      if (newTransaction.label === 'Income') {
        newTrackingData.income += newTransaction.amount || 0;
        newTrackingData.balance += newTransaction.amount || 0;
      } else {
        newTrackingData.expenses += newTransaction.amount || 0;
        newTrackingData.balance -= newTransaction.amount || 0;
      }
      setTrackingData(newTrackingData);
      setNewTransaction({
        amount: 0.0,
        date: new Date(),
        label: 'Income',
        description: '',
      });
      setLoading(false);
    }, 800);
  };
  const removeTransaction = (index: number) => {
    setLoading(true);
    setTimeout(() => {
      const newTrackingData = { ...trackingData };
      if (newTrackingData.transactions[index].label === 'Income') {
        newTrackingData.income -=
          newTrackingData.transactions[index].amount || 0;
        newTrackingData.balance -=
          newTrackingData.transactions[index].amount || 0;
      } else {
        newTrackingData.expenses -=
          newTrackingData.transactions[index].amount || 0;
        newTrackingData.balance +=
          newTrackingData.transactions[index].amount || 0;
      }
      newTrackingData.transactions.splice(index, 1);
      setTrackingData(newTrackingData);
      setLoading(false);
    }, 800);
  };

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
      setNewTransaction({
        amount: 0.0,
        date: new Date(),
        label: 'Income',
        description: '',
      });
      setIsLoading(false);
      notify();
    }
  }

  const notify = () => toast.success('Tracking history saved!');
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
          className="mx-auto grid w-full max-w-xl grid-cols-12 gap-6"
        >
          <div className="col-span-12">
            <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
              <Card color="contrast">
                <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-800">
                  <div>
                    <h2 className="font-sans text-base font-normal leading-tight text-muted-800 dark:text-muted-100">
                      Expense Tracker
                    </h2>
                    <p className="text-sm text-muted-400">
                      Save your income and expenses
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconButton type="button" size="sm" color="muted">
                      <Icon icon="lucide:arrow-left" className="h-4 w-4" />
                    </IconButton>
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-4 p-6">
                  <div className="col-span-12">
                    <div className="rounded-lg bg-muted-100 p-4 dark:bg-muted-900">
                      <div className="flex flex-col divide-y divide-muted-200 rounded-lg border border-muted-200 bg-white text-center dark:divide-muted-800 dark:border-muted-800 dark:bg-muted-950 md:flex-row md:divide-x md:divide-y-0">
                        <div className="my-2 flex-1 py-3">
                          <h3 className="mb-1 text-sm uppercase leading-tight text-muted-500 dark:text-muted-400">
                            Income
                          </h3>
                          <span className="text-lg font-semibold text-success-500 ">
                            ${trackingData.income.toFixed(2).toLocaleString()}
                          </span>
                        </div>
                        <div className="my-2 flex-1 py-3">
                          <h3 className="mb-1 text-sm uppercase leading-tight text-muted-500 dark:text-muted-400">
                            Balance
                          </h3>
                          <span className="text-lg font-semibold text-muted-800 dark:text-muted-100">
                            ${trackingData.balance.toFixed(2).toLocaleString()}
                          </span>
                        </div>
                        <div className="my-2 flex-1 py-3">
                          <h3 className="mb-1 text-sm uppercase leading-tight text-muted-500 dark:text-muted-400">
                            Expenses
                          </h3>
                          <span className="text-lg font-semibold text-danger-500">
                            ${trackingData.expenses.toFixed(2).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-12">
                    {trackingData.transactions.length > 0 ? (
                      <div className="relative">
                        <h3 className="text-xs font-semibold uppercase text-muted-400">
                          History
                        </h3>
                        <div className="mt-3 pb-4">
                          <ul>
                            {trackingData.transactions.map(
                              (transaction, index) => (
                                <li
                                  key={index}
                                  className="flex items-center gap-3 border-b border-muted-200 py-3 dark:border-muted-800"
                                >
                                  {transaction.label === 'Income' ? (
                                    <Icon
                                      icon="lucide:trending-up"
                                      className="h-5 w-5 text-success-500"
                                    />
                                  ) : (
                                    <Icon
                                      icon="lucide:trending-down"
                                      className="h-5 w-5 text-danger-500"
                                    />
                                  )}
                                  <div>
                                    <p className="text-sm leading-tight text-muted-800 dark:text-muted-100">
                                      {transaction.label}
                                    </p>
                                    <p className="text-xs text-muted-400">
                                      {transaction.description}
                                    </p>
                                  </div>
                                  <p className="me-2 ms-auto text-end text-base text-muted-800 dark:text-muted-100">
                                    <span className="block text-xs lowercase leading-snug text-muted-400">
                                      {transaction.date.toLocaleDateString()}
                                    </span>
                                    <span className="block text-sm">
                                      {transaction.label === 'Income'
                                        ? '+'
                                        : '-'}{' '}
                                      $
                                      {transaction.amount
                                        ?.toFixed(2)
                                        .toLocaleString()}
                                    </span>
                                  </p>
                                  <Tooltip content="Remove">
                                    <IconButton
                                      type="button"
                                      shape="full"
                                      size="sm"
                                      loading={loading}
                                      onClick={() => {
                                        removeTransaction(index);
                                      }}
                                    >
                                      <Icon
                                        icon="lucide:x"
                                        className="h-3 w-3"
                                      />
                                    </IconButton>
                                  </Tooltip>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      ''
                    )}
                  </div>

                  <div className="col-span-12">
                    <div className="rounded-lg border border-transparent bg-muted-50 p-4 dark:bg-muted-900 md:border-muted-200 md:p-6 md:dark:border-muted-800">
                      <div className="grid grid-cols-12 gap-3">
                        <div className="col-span-12">
                          <Select
                            label="Transaction type"
                            options={['Income', 'Expense']}
                            value={newTransaction.label}
                            onChange={(e) =>
                              setNewTransaction({
                                ...newTransaction,
                                label: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="col-span-12 md:col-span-4">
                          <Input
                            label="Amount"
                            placeholder="Ex: 2600"
                            value={newTransaction.amount}
                            onChange={(e) =>
                              setNewTransaction({
                                ...newTransaction,
                                amount: looseToNumber(e.target.value),
                              })
                            }
                          />
                        </div>
                        <div className="col-span-12 md:col-span-8">
                          <DatePicker
                            label="Date"
                            icon="ion:calendar-outline"
                            placeholder="When was it?"
                            minDate={newTransaction.date}
                            onChange={(e) =>
                              setNewTransaction({
                                ...newTransaction,
                                date: new Date(
                                  (e.target as HTMLInputElement).value,
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="col-span-12">
                          <Textarea
                            label="Description"
                            placeholder="Short description..."
                            rows={2}
                            value={newTransaction.description}
                            onChange={(e) =>
                              setNewTransaction({
                                ...newTransaction,
                                description: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="col-span-12">
                          <Button
                            type="button"
                            className="w-full"
                            color="muted"
                            loading={loading}
                            onClick={addTransaction}
                          >
                            <span>Add Transaction</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 border-t border-muted-200 p-4 dark:border-muted-800 md:px-6">
                  <Button
                    type="submit"
                    color="primary"
                    loading={isLoading}
                    className="w-full"
                  >
                    <span>Save History</span>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default TrackerForm;
