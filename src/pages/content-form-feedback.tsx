import React, { useState, type FormEvent } from 'react';
import { Icon } from '@iconify/react';
import { Toaster, toast } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import RadioHeadless from '@/components/elements/form/radio/RadioHeadless';
import Textarea from '@/components/elements/form/textarea/Textarea';
import Tag from '@/components/elements/base/tag/Tag';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';

const FeedbackForm = () => {
  const [formState, setFormState] = useState({
    rating: 0,
    review: '',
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

  const notify = () => toast.success('Thanks for your feedback!');
  return (
    <Layout title="Feedback Form" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <div className="mx-auto max-w-3xl flex-col items-center">
        <div className="relative mt-10">
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800"
          >
            <Card color="contrast" className="relative p-8 md:p-12">
              <div className="absolute inset-x-0 -top-8 mx-auto h-24 w-24">
                <Avatar
                  src="/img/avatars/3.svg"
                  size="xl"
                  className="shadow-xl"
                />
              </div>
              <div className="mt-10 space-y-1 text-center font-sans">
                <h3 className="text-xl font-light text-muted-800 dark:text-muted-100">
                  Hey Clark, how would you rate our service?
                </h3>
                <p className="text-sm text-muted-400">
                  Take the time to give us your honest review
                </p>
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 1}
                    onChange={() => setFormState({ ...formState, rating: 1 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>1</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 2}
                    onChange={() => setFormState({ ...formState, rating: 2 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>2</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 3}
                    onChange={() => setFormState({ ...formState, rating: 3 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>3</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 4}
                    onChange={() => setFormState({ ...formState, rating: 4 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>4</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 5}
                    onChange={() => setFormState({ ...formState, rating: 5 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>5</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 6}
                    onChange={() => setFormState({ ...formState, rating: 6 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>6</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 7}
                    onChange={() => setFormState({ ...formState, rating: 7 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>7</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 8}
                    onChange={() => setFormState({ ...formState, rating: 8 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>8</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 9}
                    onChange={() => setFormState({ ...formState, rating: 9 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>9</span>
                    </div>
                  </RadioHeadless>
                </div>
                <div className="group">
                  <RadioHeadless
                    checked={formState.rating === 10}
                    onChange={() => setFormState({ ...formState, rating: 10 })}
                  >
                    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-muted-50 font-bold text-muted-600 transition-colors duration-200 group-hover:bg-muted-100 group-hover:text-muted-800 peer-checked:!bg-primary-500 peer-checked:!text-white dark:bg-muted-900 dark:text-muted-500 dark:group-hover:bg-muted-800 dark:group-hover:text-muted-100">
                      <span>10</span>
                    </div>
                  </RadioHeadless>
                </div>
              </div>
              <div className="mx-auto mt-8 max-w-lg">
                <div className="relative">
                  <Textarea
                    rows={4}
                    placeholder="Write a new review..."
                    value={formState.review}
                    onChange={(event) =>
                      setFormState({ ...formState, review: event.target.value })
                    }
                  />
                  <Button
                    type="submit"
                    loading={isLoading}
                    color="primary"
                    size="lg"
                    className="w-full"
                  >
                    Submit Review
                  </Button>
                </div>
                <div className="text-center">
                  <p className="mt-6 font-sans text-sm text-muted-400">
                    Your review should be at leat 10 characters
                  </p>
                  <a
                    href="#"
                    className="mt-6 font-sans text-sm text-primary-500 underline-offset-4 hover:underline"
                  >
                    I don&lsquo;t want to do this now
                  </a>
                </div>
              </div>
            </Card>
          </form>
          <div className="my-8 flex justify-between border-t border-muted-200 pt-6 font-sans dark:border-muted-800">
            <p className="text-lg font-light text-muted-400">4 reviews</p>
            <Tag shape="full" className="flex items-center">
              <span>Average:</span>
              <Icon icon="uiw:star-on" className="h-3 w-3 text-yellow-400" />
              <span className="font-semibold">9.3</span>
            </Tag>
          </div>
          <div className="space-y-6 pb-10">
            <Card color="contrast" className="p-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <Avatar src="/img/avatars/15.svg" size="md" />
                <div className="flex max-w-lg flex-col font-sans">
                  <h4 className="mb-2 text-base font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>9 out of 10</span>
                  </h4>
                  <p className="font-sans text-sm text-muted-400">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nobis aliter videtur, recte secusne, postea; In schola
                    desinis. Sint modo partes vitae beatae. Duo Reges:
                    constructio interrete.
                  </p>
                  <h4 className="mt-2 text-sm font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>Josh Meyers</span>
                  </h4>
                  <p className="font-sans text-xs text-muted-400">
                    written on October 12, 2023
                  </p>
                </div>
                <div className="ms-auto">
                  <ToolTip content="Report review">
                    <IconButton type="button" variant="pastel" color="warning">
                      <Icon icon="ph:flag-banner-duotone" className="h-5 w-5" />
                    </IconButton>
                  </ToolTip>
                </div>
              </div>
            </Card>
            <Card color="contrast" className="p-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <Avatar src="/img/avatars/10.svg" size="md" />
                <div className="flex max-w-lg flex-col font-sans">
                  <h4 className="mb-2 text-base font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>10 out of 10</span>
                  </h4>
                  <p className="font-sans text-sm text-muted-400">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nobis aliter videtur, recte secusne, postea; In schola
                    desinis. Sint modo partes vitae beatae. Duo Reges:
                    constructio interrete.
                  </p>
                  <h4 className="mt-2 text-sm font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>Kendra Wilson</span>
                  </h4>
                  <p className="font-sans text-xs text-muted-400">
                    written on October 9, 2023
                  </p>
                </div>
                <div className="ms-auto">
                  <ToolTip content="Report review">
                    <IconButton type="button" variant="pastel" color="warning">
                      <Icon icon="ph:flag-banner-duotone" className="h-5 w-5" />
                    </IconButton>
                  </ToolTip>
                </div>
              </div>
            </Card>
            <Card color="contrast" className="p-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <Avatar src="/img/avatars/24.svg" size="md" />
                <div className="flex max-w-lg flex-col font-sans">
                  <h4 className="mb-2 text-base font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>8 out of 10</span>
                  </h4>
                  <p className="font-sans text-sm text-muted-400">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nobis aliter videtur, recte secusne, postea; In schola
                    desinis. Sint modo partes vitae beatae. Duo Reges:
                    constructio interrete.
                  </p>
                  <h4 className="mt-2 text-sm font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>Anna Lopez</span>
                  </h4>
                  <p className="font-sans text-xs text-muted-400">
                    written on October 5, 2023
                  </p>
                </div>
                <div className="ms-auto">
                  <ToolTip content="Report review">
                    <IconButton type="button" variant="pastel" color="warning">
                      <Icon icon="ph:flag-banner-duotone" className="h-5 w-5" />
                    </IconButton>
                  </ToolTip>
                </div>
              </div>
            </Card>
            <Card color="contrast" className="p-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <Avatar src="/img/avatars/25.svg" size="md" />
                <div className="flex max-w-lg flex-col font-sans">
                  <h4 className="mb-2 text-base font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>10 out of 10</span>
                  </h4>
                  <p className="font-sans text-sm text-muted-400">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nobis aliter videtur, recte secusne, postea; In schola
                    desinis. Sint modo partes vitae beatae. Duo Reges:
                    constructio interrete.
                  </p>
                  <h4 className="mt-2 text-sm font-light leading-tight text-muted-800 dark:text-muted-100">
                    <span>Melany Smith</span>
                  </h4>
                  <p className="font-sans text-xs text-muted-400">
                    written on October 3, 2023
                  </p>
                </div>
                <div className="ms-auto">
                  <ToolTip content="Report review">
                    <IconButton type="button" variant="pastel" color="warning">
                      <Icon icon="ph:flag-banner-duotone" className="h-5 w-5" />
                    </IconButton>
                  </ToolTip>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FeedbackForm;
