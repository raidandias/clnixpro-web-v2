import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon, type IconifyIcon } from '@iconify/react';

import msWordIcon from '@iconify/icons-file-icons/microsoft-word';
import illustratorIcon from '@iconify/icons-simple-icons/adobeillustrator';
import jpegIcon from '@iconify/icons-simple-icons/jpeg';
import zipIcon from '@iconify/icons-mdi/folder';

import Card from '@/components/elements/base/card/Card';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import { files } from '@/data/project';

const fileTypes: Record<
  'Word' | 'Illustrator' | 'Zip' | 'Jpeg',
  { icon: IconifyIcon; name: string }
> = {
  Word: { icon: msWordIcon, name: 'Word File' },
  Illustrator: { icon: illustratorIcon, name: 'Illustrator File' },
  Zip: { icon: zipIcon, name: 'Zip File' },
  Jpeg: { icon: jpegIcon, name: 'JPEG File' },
};

const ProjectFilesWrapper = () => {
  return (
    <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
      <Card shape="smooth" color="contrast">
        {files.map((file, index) => (
          <div
            key={index}
            className="flex items-center border-t border-muted-200 p-5 first:border-none dark:border-muted-800"
          >
            <div className="me-4">
              <div className="relative block h-12 w-12">
                <Image
                  height={48}
                  width={48}
                  className="h-auto w-full rounded-full"
                  src={file.image}
                  alt="user photo"
                />
                <div className="absolute -bottom-1 -end-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-muted-200 dark:border-muted-950 dark:bg-muted-800">
                  <Icon
                    icon={fileTypes[file.fileType].icon}
                    className="h-3 w-3 text-muted-800 dark:text-muted-100"
                  />
                </div>
              </div>
            </div>
            <div className="flex-shrink flex-grow basis-auto">
              <div className="font-sans">
                <Link
                  className="block text-base font-normal text-muted-800 hover:text-primary-500 dark:text-muted-100 dark:hover:text-primary-500"
                  href="#"
                >
                  {file.title}
                </Link>
                <span className="flex items-center text-xs text-muted-400">
                  <span>{file.size}</span>
                  <span className="px-1">·</span>
                  <span>{fileTypes[file.fileType].name}</span>
                </span>
              </div>
            </div>
            <div className="relative">
              <DropdownAction orientation="end">
                <ActionItem
                  icon="ph:cloud-arrow-down-duotone"
                  text="Download"
                  subtext="Download this file"
                />
                <ActionItem
                  icon="ph:cloud-arrow-up-duotone"
                  text="Upload"
                  subtext="Upload new version"
                />

                <ActionItem
                  icon="ph:circles-three-plus-duotone"
                  text="Share"
                  subtext="Share with other people"
                />
              </DropdownAction>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};

export default ProjectFilesWrapper;
