import React, { useState, useEffect, type FormEvent } from 'react';
import { Icon } from '@iconify/react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import ListBox from '@/components/elements/form/listbox/Listbox';
import Select from '@/components/elements/form/select/Select';
import Textarea from '@/components/elements/form/textarea/Textarea';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

const people = [
  { name: 'Wade Cooper', image: '/img/avatars/3.svg' },
  { name: 'Arlene Mccoy', image: '/img/avatars/24.svg' },
  { name: 'Devon Webb', image: '/img/avatars/16.svg' },
  { name: 'Tom Cook', image: '/img/avatars/15.svg' },
  { name: 'Tanya Fox', image: '/img/avatars/2.svg' },
  { name: 'Hellen Schmidt', image: '/img/avatars/25.svg' },
];

const teams = [
  { name: 'Nitro', image: '/img/icons/logos/nitro.svg' },
  { name: 'Okano', image: '/img/icons/logos/okano.svg' },
  { name: 'Slicer', image: '/img/icons/logos/slicer.svg' },
  { name: 'Flashlite', image: '/img/icons/logos/flashlite.svg' },
  { name: 'Clover', image: '/img/icons/logos/clover.svg' },
];

const AutomateForm = () => {
  const [selectedAgent, setSelectedAgent] = useState(people[0]);
  const [selectedTeam, setSelectedTeam] = useState(teams[0]);
  const [request, setRequest] = useState({
    channel: 'agent',
    agent: selectedAgent,
    team: selectedTeam,
    message: '',
    customerAction: 'Initial message',
    nextStep: 'Book appointment',
  });

  useEffect(() => {
    setRequest((r) => ({ ...r, agent: selectedAgent }));
  }, [selectedAgent]);

  useEffect(() => {
    setRequest((r) => ({ ...r, team: selectedTeam }));
  }, [selectedTeam]);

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

  const notify = () => toast.success('Automated response created!');
  return (
    <Layout title="Automate Form" color="muted">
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
                      Automate Response
                    </h2>
                    <p className="text-sm text-muted-400">
                      Define an automated behaviour
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconButton type="button" size="sm" color="muted">
                      <Icon icon="lucide:arrow-left" className="h-4 w-4" />
                    </IconButton>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-x-4 gap-y-3 p-6">
                  <div className="col-span-12">
                    <ToggleSwitch
                      id="request-assignment"
                      label="Assign to a team"
                      sublabel="Assign this request to a team of agents"
                      color="primary"
                      checked={request.channel === 'team'}
                      onChange={() =>
                        setRequest({
                          ...request,
                          channel:
                            request.channel === 'agent' ? 'team' : 'agent',
                        })
                      }
                    />
                  </div>
                  <div
                    className={`col-span-12 ${
                      request.channel === 'agent' ? '' : 'hidden'
                    }`}
                  >
                    <ListBox
                      selected={selectedAgent}
                      setSelected={setSelectedAgent}
                      items={people}
                      shape="smooth"
                      label="Assign to an Agent"
                      classNames="z-10"
                    ></ListBox>
                  </div>
                  <div
                    className={`col-span-12 ${
                      request.channel === 'team' ? '' : 'hidden'
                    }`}
                  >
                    <ListBox
                      selected={selectedTeam}
                      setSelected={setSelectedTeam}
                      items={teams}
                      shape="smooth"
                      label="Assign to a Team"
                      classNames="z-10"
                    ></ListBox>
                  </div>
                  <div className="col-span-12">
                    <Textarea
                      color="muted"
                      label="Automated Message"
                      placeholder="This is an automated message that will be sent to the customer"
                      rows={3}
                      value={request.message}
                      onChange={(e) =>
                        setRequest({
                          ...request,
                          message: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      label="Customer Action"
                      options={[
                        'Initial message',
                        'Second message',
                        'Escalation',
                        'Refund request',
                      ]}
                      value={request.customerAction}
                      onChange={(e) =>
                        setRequest({
                          ...request,
                          customerAction: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      label="Next Step"
                      options={[
                        'Book appointment',
                        'Online demo',
                        'Help Center',
                        'Redirection',
                      ]}
                      value={request.nextStep}
                      onChange={(e) =>
                        setRequest({
                          ...request,
                          nextStep: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="col-span-12">
                    <div className="rounded-lg bg-muted-100 p-4 dark:bg-muted-900">
                      <Card color="contrast" className="">
                        <div className="flex w-full items-center gap-2 p-4">
                          <Avatar
                            src={
                              request.channel === 'agent'
                                ? request.agent.image
                                : request.team.image
                            }
                            size="xxs"
                          />
                          <div className="relative">
                            <p className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                              {request.channel === 'agent'
                                ? request.agent.name
                                : request.team.name + ' (Team)'}
                            </p>
                            <p className="text-xs text-muted-400">
                              Has been assigned to your request
                            </p>
                          </div>
                          <div className="ms-auto">
                            <Button size="sm" color="muted">
                              Message
                            </Button>
                          </div>
                        </div>
                        <div className="border-t border-muted-200 p-4 dark:border-muted-800">
                          <p className="text-sm text-muted-500 dark:text-muted-400">
                            {request.message
                              ? request.message
                              : 'This is a preview of how the message will look like...'}
                          </p>
                        </div>
                      </Card>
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

export default AutomateForm;
