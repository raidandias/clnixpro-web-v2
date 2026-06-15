import React from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';

const ContentPlaceholder = () => {
  const router = useRouter();
  return (
    <Layout title="Placeholder" color="muted">
      <main className="flex items-center justify-center">
        <div className="pt-8 text-center">
          <Image
            width={540}
            height={303}
            src="/img/illustrations/placeholder.svg"
            alt=""
            className="mx-auto block dark:hidden md:max-w-2xl"
          />
          <Image
            width={540}
            height={303}
            src="/img/illustrations/placeholder-dark.svg"
            alt=""
            className="mx-auto hidden dark:block md:max-w-2xl"
          />
          <h3 className="mb-2 font-sans text-xl font-medium leading-snug text-muted-800 dark:text-muted-100">
            Feature not available
          </h3>
          <p className="mx-auto mb-4 text-base text-muted-500 md:max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nondum
            autem explanatum satis, erat, quid maxime natura vellet.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              color="primary"
              className="min-w-[2rem]"
              onClick={() => router.back()}
            >
              Take me Back
            </Button>
            <ButtonLink href="#" className="min-w-[2rem]">
              Ask for Help
            </ButtonLink>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ContentPlaceholder;
