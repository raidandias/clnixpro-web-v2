import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocSlots from '@/components/documentation/DocSlots';
import DocNavigation from '@/components/documentation/DocNavigation';

import AvatarSizes from '@/documentation/elements/avatar/avatar-sizes';
import AvatarSizesExample from '@/documentation/elements/avatar/avatar-sizes-example';
import AvatarFake from '@/documentation/elements/avatar/avatar-fake';
import AvatarFakeExample from '@/documentation/elements/avatar/avatar-fake-example';
import AvatarShapeRounded from '@/documentation/elements/avatar/avatar-shape-rounded';
import AvatarShapeRoundedExample from '@/documentation/elements/avatar/avatar-shape-rounded-example';
import AvatarShapeCurved from '@/documentation/elements/avatar/avatar-shape-curved';
import AvatarShapeCurvedExample from '@/documentation/elements/avatar/avatar-shape-curved-example';
import AvatarMaskHex from '@/documentation/elements/avatar/avatar-mask-hex';
import AvatarMaskHexExample from '@/documentation/elements/avatar/avatar-mask-hex-example';
import AvatarMaskHexed from '@/documentation/elements/avatar/avatar-mask-hexed';
import AvatarMaskHexedExample from '@/documentation/elements/avatar/avatar-mask-hexed-example';
import AvatarMaskBlob from '@/documentation/elements/avatar/avatar-mask-blob';
import AvatarMaskBlobExample from '@/documentation/elements/avatar/avatar-mask-blob-example';
import AvatarMaskDeca from '@/documentation/elements/avatar/avatar-mask-deca';
import AvatarMaskDecaExample from '@/documentation/elements/avatar/avatar-mask-deca-example';
import AvatarMaskDiamond from '@/documentation/elements/avatar/avatar-mask-diamond';
import AvatarMaskDiamondExample from '@/documentation/elements/avatar/avatar-mask-diamond-example';
import AvatarSlot from '@/documentation/elements/avatar/avatar-slot';
import AvatarSlotExample from '@/documentation/elements/avatar/avatar-slot-example';
import AvatarGroup from '@/documentation/elements/avatar/avatar-group';
import AvatarGroupExample from '@/documentation/elements/avatar/avatar-group-example';
import AvatarProps from '@/documentation/elements/avatar/avatar-props';
import AvatarGroupProps from '@/documentation/elements/avatar/avatar-group-props';
import AvatarSlots from '@/documentation/elements/avatar/avatar-slots';

const Avatar = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Avatars',
      href: '#',
    },
  ];
  return (
    <Layout title="Avatar" color="muted">
      <DocContainer title="Avatars" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Sizes"
          code={AvatarSizesExample}
          type={{
            name: 'size',
            values: ['xxxs', 'xxs', 'xs', 'sm', 'md', 'lg', 'xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars play an essential role in modern web applications. They
              are used to represent users or any visual entity in a graphical
              way. They are also used to display the status of a user or entity.
              Avatars can have different sizes using the <code>size</code> prop.
            </p>
          </div>
          <AvatarSizes />
        </DocViewer>

        <DocViewer
          title="Fake avatar"
          code={AvatarFakeExample}
          type={{
            name: 'size',
            values: ['xxxs', 'xxs', 'xs', 'sm', 'md', 'lg', 'xl'],
            default: 'md',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              When an image is not provided, avatars turn into fake avatars. Use
              the <code>text</code> prop to insert some text inside the avatar
              and the color prop if you want to give it a color other than the
              default one.
            </p>
          </div>
          <AvatarFake />
        </DocViewer>

        <DocViewer
          title="Rounded shape"
          code={AvatarShapeRoundedExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'full',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can have different shapes using the <code>shape</code>{' '}
              prop. The shape scales as much as possible with the avatar sizes.
              Below are examples of the <code>rounded</code> shape.
            </p>
          </div>
          <AvatarShapeRounded />
        </DocViewer>

        <DocViewer
          title="Curved shape"
          code={AvatarShapeCurvedExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'full',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can have different shapes using the <code>shape</code>{' '}
              prop. The shape scales as much as possible with the avatar sizes.
              Below are examples of the <code>curved</code> shape.
            </p>
          </div>
          <AvatarShapeCurved />
        </DocViewer>

        <DocViewer
          title="Hex mask"
          code={AvatarMaskHexExample}
          type={{
            name: 'mask',
            values: ['hex', 'hexed', 'blob', 'deca', 'diamond'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can have different svg masks using the <code>mask</code>{' '}
              prop. Please note that the mask prop is only available for the{' '}
              <code>straight</code> shape. Below are examples of the{' '}
              <code>hex</code> mask.
            </p>
          </div>
          <AvatarMaskHex />
        </DocViewer>

        <DocViewer
          title="Hexed mask"
          code={AvatarMaskHexedExample}
          type={{
            name: 'mask',
            values: ['hex', 'hexed', 'blob', 'deca', 'diamond'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can have different svg masks using the <code>mask</code>{' '}
              prop. Please note that the mask prop is only available for the{' '}
              <code>straight</code> shape. Below are examples of the{' '}
              <code>hexed</code> mask.
            </p>
          </div>
          <AvatarMaskHexed />
        </DocViewer>

        <DocViewer
          title="Blob mask"
          code={AvatarMaskBlobExample}
          type={{
            name: 'mask',
            values: ['hex', 'hexed', 'blob', 'deca', 'diamond'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can have different svg masks using the <code>mask</code>{' '}
              prop. Please note that the mask prop is only available for the{' '}
              <code>straight</code> shape. Below are examples of the{' '}
              <code>blob</code> mask.
            </p>
          </div>
          <AvatarMaskBlob />
        </DocViewer>

        <DocViewer
          title="Deca mask"
          code={AvatarMaskDecaExample}
          type={{
            name: 'mask',
            values: ['hex', 'hexed', 'blob', 'deca', 'diamond'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can have different svg masks using the <code>mask</code>{' '}
              prop. Please note that the mask prop is only available for the{' '}
              <code>straight</code> shape. Below are examples of the{' '}
              <code>deca</code> mask.
            </p>
          </div>
          <AvatarMaskDeca />
        </DocViewer>

        <DocViewer
          title="Diamond mask"
          code={AvatarMaskDiamondExample}
          type={{
            name: 'mask',
            values: ['hex', 'hexed', 'blob', 'deca', 'diamond'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can have different svg masks using the <code>mask</code>{' '}
              prop. Please note that the mask prop is only available for the{' '}
              <code>straight</code> shape. Below are examples of the{' '}
              <code>diamond</code> mask.
            </p>
          </div>
          <AvatarMaskDiamond />
        </DocViewer>

        <DocViewer
          title="Avatar slot"
          code={AvatarSlotExample}
          type={{
            name: 'children',
            values: ['React.ReactNode'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars have a slot that you can use to display additional
              elements like badges, dots, or even sub-avatars. The example below
              shows slot usage to display a custom avatar badge.
            </p>
          </div>
          <AvatarSlot />
        </DocViewer>

        <DocViewer
          title="Avatar group"
          code={AvatarGroupExample}
          type={{
            name: 'avatars',
            values: ['AvatarProps[]'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Avatars can be shown in an avatar group using the{' '}
              <code>AvatarGroup</code> component. This component takes a list of
              avatars as input and renders them in a compact group. Use the{' '}
              <code>limit</code> prop to determine how much avatars you want to
              show.
            </p>
          </div>
          <AvatarGroup />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all avatar props."
          props={AvatarProps}
        />
        <DocSlots
          title="Slots"
          subtitle="Contains all avatar slots."
          slots={AvatarSlots}
        />
        <DocProps
          title="Group props"
          subtitle="Contains all avatar group props."
          props={AvatarGroupProps}
        />

        <DocNavigation
          prevHref="/documentation/master-layouts"
          prevLabel="Master layouts"
          nextHref="/documentation/button"
          nextLabel="Buttons"
        />
      </DocContainer>
    </Layout>
  );
};

export default Avatar;
