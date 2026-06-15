import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import ModalSm from '@/documentation/elements/modal/modal-sm';
import ModalSmExample from '@/documentation/elements/modal/modal-sm-example';
import ModalMd from '@/documentation/elements/modal/modal-md';
import ModalMdExample from '@/documentation/elements/modal/modal-md-example';
import ModalLg from '@/documentation/elements/modal/modal-lg';
import ModalLgExample from '@/documentation/elements/modal/modal-lg-example';
import ModalXl from '@/documentation/elements/modal/modal-xl';
import ModalXlExample from '@/documentation/elements/modal/modal-xl-example';
import Modal2Xl from '@/documentation/elements/modal/modal-2xl';
import Modal2XlExample from '@/documentation/elements/modal/modal-2xl-example';
import Modal3Xl from '@/documentation/elements/modal/modal-3xl';
import Modal3XlExample from '@/documentation/elements/modal/modal-3xl-example';
import Props from '@/documentation/elements/modal/modal-props';
import Slots from '@/documentation/elements/modal/modal-slots';

const Modal = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Modals',
      href: '#',
    },
  ];
  return (
    <Layout title="Modal" color="muted">
      <DocContainer title="Modals" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Sm size"
          code={ModalSmExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Modal dialogs are often used to prompt the user with important
              information or display an important action. Modal dialogs can have
              different sizes using the <code>size</code> prop. Below is an
              example of a <code>sm</code> modal.
            </p>
          </div>
          <ModalSm />
        </DocViewer>

        <DocViewer
          title="Md size"
          code={ModalMdExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Modal dialogs are often used to prompt the user with important
              information or display an important action. Modal dialogs can have
              different sizes using the <code>size</code> prop. Below is an
              example of a <code>md</code> modal.
            </p>
          </div>
          <ModalMd />
        </DocViewer>

        <DocViewer
          title="Lg size"
          code={ModalLgExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Modal dialogs are often used to prompt the user with important
              information or display an important action. Modal dialogs can have
              different sizes using the <code>size</code> prop. Below is an
              example of a <code>lg</code> modal.
            </p>
          </div>
          <ModalLg />
        </DocViewer>

        <DocViewer
          title="Xl size"
          code={ModalXlExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Modal dialogs are often used to prompt the user with important
              information or display an important action. Modal dialogs can have
              different sizes using the <code>size</code> prop. Below is an
              example of a <code>xl</code> modal.
            </p>
          </div>
          <ModalXl />
        </DocViewer>

        <DocViewer
          title="2Xl size"
          code={Modal2XlExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Modal dialogs are often used to prompt the user with important
              information or display an important action. Modal dialogs can have
              different sizes using the <code>size</code> prop. Below is an
              example of a <code>2xl</code> modal.
            </p>
          </div>
          <Modal2Xl />
        </DocViewer>

        <DocViewer
          title="3Xl size"
          code={Modal3XlExample}
          type={{
            name: 'size',
            values: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Modal dialogs are often used to prompt the user with important
              information or display an important action. Modal dialogs can have
              different sizes using the <code>size</code> prop. Below is an
              example of a <code>3xl</code> modal.
            </p>
          </div>
          <Modal3Xl />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all modal props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all modal slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/message"
          prevLabel="Messages"
          nextHref="/documentation/progress"
          nextLabel="Progress bars"
        />
      </DocContainer>
    </Layout>
  );
};

export default Modal;
