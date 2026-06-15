import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import InputFileFieldState from '@/documentation/elements/input-file-field/input-file-field-state';
import InputFileFieldStateExample from '@/documentation/elements/input-file-field/input-file-field-state-example';
import InputFileProfileState from '@/documentation/elements/input-file-profile/input-file-profile-state';
import InputFileProfileStateExample from '@/documentation/elements/input-file-profile/input-file-profile-state-example';
import InputFileSingle from '@/documentation/elements/input-file/input-file-single';
import InputFileSingleExample from '@/documentation/elements/input-file/input-file-single-example';
import InputFileMultiple from '@/documentation/elements/input-file/input-file-multiple';
import InputFileMultipleExample from '@/documentation/elements/input-file/input-file-multiple-example';
import InputFileShapes from '@/documentation/elements/input-file/input-file-shapes';
import InputFileShapesExample from '@/documentation/elements/input-file/input-file-shapes-example';
import InputFileColors from '@/documentation/elements/input-file/input-file-colors';
import InputFileColorsExample from '@/documentation/elements/input-file/input-file-colors-example';
import FieldProps from '@/documentation/elements/input-file-field/input-file-field-props';
import ProfileProps from '@/documentation/elements/input-file-profile/input-file-profile-props';
import UploaderProps from '@/documentation/elements/input-file/input-file-props';

const inputFile = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'File input',
      href: '#',
    },
  ];
  const url = '/api/upload';
  return (
    <Layout title="File input" color="muted">
      <DocContainer title="File input" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="File Field"
          code={InputFileFieldStateExample}
          type={{
            name: 'acceptedFileTypes',
            values: ['string | string[]'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The field input file component allows users to select and upload a
              single file. It can be any type of file. You can define the
              accepted file types by using the <code>acceptedFileTypes</code>{' '}
              prop.
            </p>
          </div>
          <InputFileFieldState />
        </DocViewer>

        <DocViewer
          title="File Profile"
          code={InputFileProfileStateExample}
          type={{
            name: 'preview',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The profile input file component allows users to select and upload
              a single profile picture and display a preview of it. The
              available sizes are <code>lg</code> and <code>xl</code>.
            </p>
          </div>
          <InputFileProfileState />
        </DocViewer>

        <DocViewer
          title="Uploader Single"
          code={InputFileSingleExample}
          type={{
            name: 'allowMultiple',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The input file component allows users to select and upload files.
              By default the file input only allows to upload a single file.
            </p>
          </div>
          <InputFileSingle />
        </DocViewer>

        <DocViewer
          title="Uploader Multiple"
          code={InputFileMultipleExample}
          type={{
            name: 'allowMultiple',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              The input file component allows users to select and upload files.
              By default the file input only allows to upload a single file. To
              allow uploading multiple files, use the <code>allowMultiple</code>{' '}
              prop on the input file component.
            </p>
          </div>
          <InputFileMultiple />
        </DocViewer>

        <DocViewer
          title="Uploader Shapes"
          code={InputFileShapesExample}
          type={{
            name: 'shape',
            values: ['straight', 'rounded', 'smooth', 'curved', 'full'],
            default: 'smooth',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Input files can have different shapes. Use the <code>shape</code>{' '}
              prop to change the component shape. The default shape is the{' '}
              <code>smooth</code> shape.
            </p>
          </div>
          <InputFileShapes />
        </DocViewer>

        <DocViewer
          title="Uploader Colors"
          code={InputFileColorsExample}
          type={{
            name: 'color',
            values: ['default', 'contrast', 'muted', 'mutedContrast'],
            default: 'contrast',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Input files can have different colors. Use the <code>color</code>{' '}
              prop to change the component color. The default color is the{' '}
              <code>contrast</code> color.
            </p>
          </div>
          <InputFileColors />
        </DocViewer>

        <DocProps
          title="Field Props"
          subtitle="Contains all input file field props."
          props={FieldProps}
        />

        <DocProps
          title="Profile Props"
          subtitle="Contains all input file profile props."
          props={ProfileProps}
        />

        <DocProps
          title="Uploader Props"
          subtitle="Contains all input file props."
          props={UploaderProps}
        />

        <DocNavigation
          prevHref="/documentation/toggle-switch-advanced"
          prevLabel="Advanced switches"
          nextHref="/documentation/range-slider"
          nextLabel="React slider"
        />
      </DocContainer>
    </Layout>
  );
};

export default inputFile;
