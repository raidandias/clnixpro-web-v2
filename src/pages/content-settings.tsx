import React, { useState, type FormEvent } from 'react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Input from '@/components/elements/form/input/Input';
import InputFile from '@/components/elements/form/input-file/InputFile';
import Select from '@/components/elements/form/select/Select';
import Textarea from '@/components/elements/form/textarea/Textarea';

const url = '/api/upload';

const Settings = () => {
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
    <Layout title="Settings" color="muted">
      <Toaster
        position="bottom-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light leading-[1.125] text-muted-800 dark:text-muted-100">
              Profile Settings
            </h2>
          </div>
          <div>
            <ButtonLink href="/content-profile" color="muted">
              Cancel Editing
            </ButtonLink>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-16">
          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Picture
                </h3>
                <p className="max-w-xs text-sm text-muted-400">
                  Manage your profile picture or upload a new one. Having a nice
                  profile picture helps your network to grow
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
                <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
                  <div className="col-span-12">
                    <Avatar
                      size="lg"
                      shape="straight"
                      mask="blob"
                      src="/img/avatars/3.svg"
                    />
                    <InputFile
                      id="single-file-upload"
                      url={url}
                      acceptedFileTypes={['image/png', 'image/jpeg']}
                      maxFileSize={100}
                      label="Max File Size: 1MB"
                      labelAlt="Accepted File Types: png, jpeg"
                      spaced={false}
                      color="none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Personal
                </h3>
                <p className="max-w-xs text-sm text-muted-400">
                  Help us to know more about you by adding your personal
                  information, like your name and at least an email address.
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
                <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
                  <div className="col-span-12 md:col-span-6">
                    <Input label="First Name" placeholder="Ex: John" />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input label="Last Name" placeholder="Ex: Doe" />
                  </div>
                  <div className="col-span-12">
                    <Input label="Username" placeholder="Ex: TheProDev" />
                  </div>
                  <div className="col-span-12">
                    <Input
                      label="Email Address"
                      placeholder="Ex: johndoe@gmail.com"
                    />
                  </div>
                  <div className="col-span-12">
                    <Textarea
                      label="Short Bio"
                      placeholder="Write a few words about yourself..."
                      rows={6}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Professional
                </h3>
                <p className="max-w-xs text-sm text-muted-400">
                  Tell us about your professional career and experience so that
                  other people can know more about you.
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
                <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      label="Job Title"
                      placeholder="Ex: Software Engineer"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input label="Company Name" placeholder="Ex: Acme Inc" />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      icon="ph:buildings-duotone"
                      label="Industry"
                      options={[
                        'Web Design',
                        'Endineering',
                        'Marketing',
                        'Sales',
                        'Humain Resources',
                      ]}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Select
                      icon="ph:users-three-duotone"
                      label="Employees"
                      options={[
                        '1-10 employees',
                        '10-25 employees',
                        '25-50 employees',
                        '50-100 employees',
                        '100-500 employees',
                        '500+ employees',
                      ]}
                    />
                  </div>
                  <div className="col-span-12">
                    <Input
                      addon="https://"
                      label="Website"
                      placeholder="Ex: acme.co.uk"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Social Media
                </h3>
                <p className="max-w-xs text-sm text-muted-400">
                  Add your social media profiles so that people can connect with
                  you on other platforms.
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
                <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      label="Facebook URL"
                      icon="fa6-brands:facebook-f"
                      placeholder="Ex: facebook.com/johndoe"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      label="Linkedin URL"
                      icon="fa6-brands:linkedin-in"
                      placeholder="Ex: linkedin.com/johndoe"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      label="Youtube URL"
                      icon="fa6-brands:youtube"
                      placeholder="Ex: youtube.com/johndoe"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      label="Github URL"
                      icon="fa6-brands:github"
                      placeholder="Ex: github.com/johndoe"
                    />
                  </div>

                  <div className="col-span-12">
                    <div className="mt-16 flex gap-4">
                      <ButtonLink
                        color="default"
                        size="lg"
                        href="/content-profile"
                        className="w-full"
                      >
                        Cancel
                      </ButtonLink>
                      <Button
                        type="submit"
                        color="primary"
                        size="lg"
                        loading={isLoading}
                        className="w-full"
                      >
                        Save Profile
                      </Button>
                    </div>
                  </div>


                </div>
              </div>
            </div>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default Settings;
