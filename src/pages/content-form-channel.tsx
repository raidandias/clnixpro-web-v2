import React, { useState, type FormEvent } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import ListBox from '@/components/elements/form/listbox/Listbox';
import Input from '@/components/elements/form/input/Input';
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

const ChannelForm = () => {
  const [selectedAgent, setSelectedAgent] = useState(people[0]);
  const [selectedTeam, setSelectedTeam] = useState(teams[0]);
  const [formState, setFormState] = useState({
    name: '',
    id: '',
    description: '',
    moderator: selectedAgent,
    team: selectedTeam,
    access: 'private',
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

  const notify = () => toast.success('Channel successfully created!');
  return (
    <Layout title="Channel Form" color="muted">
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
                      Create Channel
                    </h2>
                    <p className="text-sm text-muted-400">
                      Add a new channel to your server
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
                    <Input
                      label="Channel Name"
                      icon="mingcute:telegram-fill"
                      placeholder="Ex: Marketing Automation"
                      value={formState.name}
                      onChange={(e) => {
                        const generatedId = e.target.value
                          .split(' ')
                          .join('-')
                          .toLowerCase();
                        setFormState({
                          ...formState,
                          name: e.target.value,
                          id: generatedId,
                        });
                      }}
                    />
                  </div>
                  <div className="col-span-12">
                    <Input
                      label="Channel Id"
                      icon="mingcute:drink-fill"
                      placeholder="marketing-automation"
                      value={formState.id}
                      readOnly
                    />
                  </div>
                  <div
                    className={`col-span-12 ${
                      formState.access === 'public' ? '' : 'md:col-span-6'
                    }`}
                  >
                    <ListBox
                      selected={selectedAgent}
                      setSelected={setSelectedAgent}
                      items={people}
                      shape="smooth"
                      label="Moderator"
                      classNames="z-[4]"
                    ></ListBox>
                  </div>
                  <div
                    className={`col-span-12 md:col-span-6 ${
                      formState.access === 'public' ? 'hidden' : ''
                    }`}
                  >
                    <ListBox
                      selected={selectedTeam}
                      setSelected={setSelectedTeam}
                      items={teams}
                      shape="smooth"
                      label="Select a Team"
                      classNames="z-[4]"
                    ></ListBox>
                  </div>
                  <div className="col-span-12 md:col-span-6"></div>
                  <div className="col-span-12">
                    <ToggleSwitch
                      id="channel-access"
                      label="Public channel"
                      sublabel="By making this channel public, all teams
                            will have access to it."
                      color="primary"
                      checked={formState.access === 'public'}
                      onChange={() =>
                        setFormState({
                          ...formState,
                          access:
                            formState.access === 'public'
                              ? 'private'
                              : 'public',
                        })
                      }
                    />
                  </div>
                  <div className="col-span-12">
                    <Textarea
                      label="Description"
                      placeholder="Write somethig about this channel, how it works, what is the purpose or anything relevant..."
                      value={formState.description}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          description: e.target.value,
                        })
                      }
                    />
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

export default ChannelForm;
