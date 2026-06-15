import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import MessageShapes from '@/documentation/elements/message/message-shapes';
import MessageShapesExample from '@/documentation/elements/message/message-shapes-example';
import MessageColors from '@/documentation/elements/message/message-colors';
import MessageColorsExample from '@/documentation/elements/message/message-colors-example';
import MessageIcon from '@/documentation/elements/message/message-icon';
import MessageIconExample from '@/documentation/elements/message/message-icon-example';
import MessageSlot from '@/documentation/elements/message/message-slot';
import MessageSlotExample from '@/documentation/elements/message/message-slot-example';
import Props from '@/documentation/elements/message/message-props';
import Slots from '@/documentation/elements/message/message-slots';

const Messages = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Messages',
      href: '#',
    },
  ];
  return (
    <Layout title="Messages" color="muted">
      <DocContainer title="Messages" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Shapes"
          code={MessageShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Messages are used to communicate important information or feedback
              to the user. It is designed to grab the user&lsquo;s attention and
              convey a specific message in a clear and concise manner. Messages
              can have different shapes. Use the <code>shape</code> prop to
              change the message shape.
            </p>
          </div>
          <MessageShapes />
        </DocViewer>

        <DocViewer
          title="Colors"
          code={MessageColorsExample}
          type={{
            name: 'shape',
            values: [
              'default',
              'contrast',
              'muted',
              'mutedContrast',
              'primary',
              'info',
              'success',
              'warning',
              'danger',
            ],
            default: 'default',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Messages can have different colors. Use the <code>color</code>{' '}
              prop to change the message color.
            </p>
          </div>
          <MessageColors />
        </DocViewer>

        <DocViewer
          title="Icon"
          code={MessageIconExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Messages can have icons attached to them. Use the{' '}
              <code>icon</code> prop to insert an icon inside the message.
            </p>
          </div>
          <MessageIcon />
        </DocViewer>

        <DocViewer
          title="Slot"
          code={MessageSlotExample}
          type={{
            name: 'children',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Messages can have custom content instead of the regular icon and
              label. When you enable the message default <code>children</code>{' '}
              slot, the <code>label</code> and <code>icon</code> props are
              ignored.
            </p>
          </div>
          <MessageSlot />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all message props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all message slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/loader"
          prevLabel="Loaders"
          nextHref="/documentation/modal"
          nextLabel="Modal dialogs"
        />
      </DocContainer>
    </Layout>
  );
};

export default Messages;
