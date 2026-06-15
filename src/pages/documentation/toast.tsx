import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocLink from '@/components/documentation/DocLink';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import ToasterBase from '@/documentation/elements/toast/toaster';
import ToasterBaseExample from '@/documentation/elements/toast/toaster-example';
import ToastSuccess from '@/documentation/elements/toast/toast-success';
import ToastSuccessExample from '@/documentation/elements/toast/toast-success-example';
import ToastError from '@/documentation/elements/toast/toast-error';
import ToastErrorExample from '@/documentation/elements/toast/toast-error-example';
import ToastPromise from '@/documentation/elements/toast/toast-promise';
import ToastPromiseExample from '@/documentation/elements/toast/toast-promise-example';
import ToastEmoji from '@/documentation/elements/toast/toast-emoji';
import ToastEmojiExample from '@/documentation/elements/toast/toast-emoji-example';
import ToastJsx from '@/documentation/elements/toast/toast-jsx';
import ToastJsxExample from '@/documentation/elements/toast/toast-jsx-example';
import ToastCustom from '@/documentation/elements/toast/toast-custom';
import ToastCustomExample from '@/documentation/elements/toast/toast-custom-example';
import Props from '@/documentation/elements/toast/toast-props';

const Toasts = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Toasts',
      href: '#',
    },
  ];
  return (
    <Layout title="Toasts" color="muted">
      <DocContainer title="Toasts" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Toaster"
          code={ToasterBaseExample}
          type={{
            name: 'position',
            values: [
              'top-center',
              'top-right',
              'top-left',
              'bottom-center',
              'bottom-right',
              'bottom-left',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toasts display brief notifications meant to be noticed without
              disrupting a user&lsquo;s experience or requiring an action to be
              taken. The <code>Toaster</code> component acts as a wrapper and an
              options container for all toasts. It should be added in any page
              that requires toasts or at the layout level. Use the radio buttons
              below to change all toast positions on this page.
            </p>
          </div>
          <ToasterBase />
        </DocViewer>

        <DocViewer
          title="Success toast"
          code={ToastSuccessExample}
          type={{
            name: 'position',
            values: [
              'top-center',
              'top-right',
              'top-left',
              'bottom-center',
              'bottom-right',
              'bottom-left',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toasts can be used to display success messages. This toast is an
              implementation of the{' '}
              <DocLink href="https://github.com/timolins/react-hot-toast">
                react-hot-toast
              </DocLink>{' '}
              plugin. Use the <code>toast.success()</code> method to display a
              success toast.
            </p>
          </div>
          <ToastSuccess />
        </DocViewer>

        <DocViewer
          title="Error toast"
          code={ToastErrorExample}
          type={{
            name: 'position',
            values: [
              'top-center',
              'top-right',
              'top-left',
              'bottom-center',
              'bottom-right',
              'bottom-left',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toasts can be used to display errors. This toast is an
              implementation of the{' '}
              <DocLink href="https://github.com/timolins/react-hot-toast">
                react-hot-toast
              </DocLink>{' '}
              plugin. Use the <code>toast.error()</code> method to display a
              success toast.
            </p>
          </div>
          <ToastError />
        </DocViewer>

        <DocViewer
          title="Promise toast"
          code={ToastPromiseExample}
          type={{
            name: 'position',
            values: [
              'top-center',
              'top-right',
              'top-left',
              'bottom-center',
              'bottom-right',
              'bottom-left',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toasts can be used to handle promises. This toast is an
              implementation of the{' '}
              <DocLink href="https://github.com/timolins/react-hot-toast">
                react-hot-toast
              </DocLink>{' '}
              plugin. Use the <code>toast.promise()</code> method to display a
              promise toast.
            </p>
          </div>
          <ToastPromise />
        </DocViewer>

        <DocViewer
          title="Emoji toast"
          code={ToastEmojiExample}
          type={{
            name: 'position',
            values: [
              'top-center',
              'top-right',
              'top-left',
              'bottom-center',
              'bottom-right',
              'bottom-left',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toasts can use emojis as custom icons. This toast is an
              implementation of the{' '}
              <DocLink href="https://github.com/timolins/react-hot-toast">
                react-hot-toast
              </DocLink>{' '}
              plugin. Use the <code>icon</code> property to display an emoji
              toast.
            </p>
          </div>
          <ToastEmoji />
        </DocViewer>

        <DocViewer
          title="JSX content"
          code={ToastJsxExample}
          type={{
            name: 'position',
            values: [
              'top-center',
              'top-right',
              'top-left',
              'bottom-center',
              'bottom-right',
              'bottom-left',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toasts can be used to display JSX content. This toast is an
              implementation of the{' '}
              <DocLink href="https://github.com/timolins/react-hot-toast">
                react-hot-toast
              </DocLink>{' '}
              plugin. Use the toast rendering method to display a JSX content
              toast.
            </p>
          </div>
          <ToastJsx />
        </DocViewer>

        <DocViewer
          title="Custom toast"
          code={ToastCustomExample}
          type={{
            name: 'position',
            values: [
              'top-center',
              'top-right',
              'top-left',
              'bottom-center',
              'bottom-right',
              'bottom-left',
            ],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Toasts can have a completely custom layout and make use of other
              components. This toast is an implementation of the{' '}
              <DocLink href="https://github.com/timolins/react-hot-toast">
                react-hot-toast
              </DocLink>{' '}
              plugin. Use the custom toast rendering method to display a JSX
              content toast.
            </p>
          </div>
          <ToastCustom />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Most used hot toast props."
          props={Props}
        >
          <p className="text-sm text-muted-400">
            All <code>react-hot-toast</code> props and API can be found on the
            official{' '}
            <DocLink href="https://react-hot-toast.com/docs">
              documentation
            </DocLink>
          </p>
        </DocProps>

        <DocNavigation
          prevHref="/documentation/lightbox"
          prevLabel="React lightbox"
          nextHref="/documentation/marquee"
          nextLabel="React marquee"
        />
      </DocContainer>
    </Layout>
  );
};

export default Toasts;
