import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import DropdownActionStart from '@/documentation/elements/dropdown/dropdown-action-start';
import DropdownActionStartExample from '@/documentation/elements/dropdown/dropdown-action-start-example';
import DropdownActionEnd from '@/documentation/elements/dropdown/dropdown-action-end';
import DropdownActionEndExample from '@/documentation/elements/dropdown/dropdown-action-end-example';
import DropdownActionStartIcon from '@/documentation/elements/dropdown/dropdown-action-start-icon';
import DropdownActionStartIconExample from '@/documentation/elements/dropdown/dropdown-action-start-icon-example';
import DropdownActionEndIcon from '@/documentation/elements/dropdown/dropdown-action-end-icon';
import DropdownActionEndIconExample from '@/documentation/elements/dropdown/dropdown-action-end-icon-example';
import DropdownActionStartImage from '@/documentation/elements/dropdown/dropdown-action-start-image';
import DropdownActionStartImageExample from '@/documentation/elements/dropdown/dropdown-action-start-image-example';
import DropdownActionEndImage from '@/documentation/elements/dropdown/dropdown-action-end-image';
import DropdownActionEndImageExample from '@/documentation/elements/dropdown/dropdown-action-end-image-example';
import DropdownActionHeaderTitle from '@/documentation/elements/dropdown/dropdown-action-header-title';
import DropdownActionHeaderTitleExample from '@/documentation/elements/dropdown/dropdown-action-header-title-example';
import DropdownActionHeaderLink from '@/documentation/elements/dropdown/dropdown-action-header-link';
import DropdownActionHeaderLinkExample from '@/documentation/elements/dropdown/dropdown-action-header-link-example';
import DropdownActionToggleIcon from '@/documentation/elements/dropdown/dropdown-action-toggle-icon';
import DropdownActionToggleIconExample from '@/documentation/elements/dropdown/dropdown-action-toggle-icon-example';
import DropdownActionToggleImage from '@/documentation/elements/dropdown/dropdown-action-toggle-image';
import DropdownActionToggleImageExample from '@/documentation/elements/dropdown/dropdown-action-toggle-image-example';
import Props from '@/documentation/elements/dropdown/dropdown-props';
import Slots from '@/documentation/elements/dropdown/dropdown-slots';

const Dropdown = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Dropdowns',
      href: '#',
    },
  ];
  return (
    <Layout title="Dropdown" color="muted">
      <DocContainer title="Dropdowns" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Start orientation"
          code={DropdownActionStartExample}
          type={{
            name: 'orientation',
            values: ['start', 'end'],
            default: 'start',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdowns are a common element inside web application. They are a
              great way to save space and display multiple menu items. Dropdowns
              can have different orientations using the <code>orientation</code>{' '}
              prop. Below is an example with a <code>start</code> orientation.
            </p>
          </div>
          <DropdownActionStart />
        </DocViewer>

        <DocViewer
          title="End orientation"
          code={DropdownActionEndExample}
          type={{
            name: 'orientation',
            values: ['start', 'end'],
            default: 'start',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdowns are a common element inside web application. They are a
              great way to save space and display multiple menu items. Dropdowns
              can have different orientations using the <code>orientation</code>{' '}
              prop. Below is an example with an <code>end</code> orientation.
            </p>
          </div>
          <DropdownActionEnd />
        </DocViewer>

        <DocViewer
          title="Start icon"
          code={DropdownActionStartIconExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdown items can have icons attached to them. Use the item{' '}
              <code>icon</code> prop to define an icon to display next to the
              text.
            </p>
          </div>
          <DropdownActionStartIcon />
        </DocViewer>

        <DocViewer
          title="End icon"
          code={DropdownActionEndIconExample}
          type={{
            name: 'icon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdown items can have icons attached to them. Use the item{' '}
              <code>icon</code> prop to define an icon to display next to the
              text.
            </p>
          </div>
          <DropdownActionEndIcon />
        </DocViewer>

        <DocViewer
          title="Start images"
          code={DropdownActionStartImageExample}
          type={{
            name: 'image',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdown items can have images attached to them. Use the item{' '}
              <code>image</code> slot to insert an image to display next to the
              text.
            </p>
          </div>
          <DropdownActionStartImage />
        </DocViewer>

        <DocViewer
          title="End images"
          code={DropdownActionEndImageExample}
          type={{
            name: 'image',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdown items can have images attached to them. Use the item{' '}
              <code>image</code> slot to insert an image to display next to the
              text.
            </p>
          </div>
          <DropdownActionEndImage />
        </DocViewer>

        <DocViewer
          title="Header title"
          code={DropdownActionHeaderTitleExample}
          type={{
            name: 'title',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdown menus can have a title displayed on top of dropdown
              items. Use the <code>title</code> prop to display a title inside
              the dropdown menu.
            </p>
          </div>
          <DropdownActionHeaderTitle />
        </DocViewer>

        <DocViewer
          title="Header link"
          code={DropdownActionHeaderLinkExample}
          type={{
            name: 'showAll',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdown menus can have a header link displayed on top of dropdown
              items. Use the <code>showAll</code> prop to display a link inside
              the dropdown menu.
            </p>
          </div>
          <DropdownActionHeaderLink />
        </DocViewer>

        <DocViewer
          title="Toggle icon"
          code={DropdownActionToggleIconExample}
          type={{
            name: 'toggleIcon',
            values: ['string | IconifyIcon'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdowns can have a custom toggle icon. Instead of the default
              one, you can use anyone that fits your purpose by using the{' '}
              <code>toggleIcon</code> prop.
            </p>
          </div>
          <DropdownActionToggleIcon />
        </DocViewer>

        <DocViewer
          title="Toggle image"
          code={DropdownActionToggleImageExample}
          type={{
            name: 'toggleImage',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Dropdowns can have a custom toggle image. Instead of the default
              one, you can use anyone that fits your purpose by using the{' '}
              <code>toggleImage</code> prop.
            </p>
          </div>
          <DropdownActionToggleImage />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all dropdown props."
          props={Props}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all dropdown slots."
          slots={Slots}
        />

        <DocNavigation
          prevHref="/documentation/card"
          prevLabel="Cards"
          nextHref="/documentation/iconbox"
          nextLabel="Icon boxes"
        />
      </DocContainer>
    </Layout>
  );
};

export default Dropdown;
