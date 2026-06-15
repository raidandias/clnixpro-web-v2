import React from 'react';
import LandingBox from './LandingBox';

const LandingBenefits = () => {
  return (
    <div className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            We back you up
          </p>
          <h2 className="mx-auto mb-4 font-sans text-3xl font-light leading-tight text-muted-800 dark:text-white">
            Customer satisfaction
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            We are here to help you. We have a dedicated support team and a
            community of developers to help you with any issue you might have.
            Discover our automated Github access from your cssninja account.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3 ptablet:grid-cols-2">
          <LandingBox
            character="/img/illustrations/characters/character-1.svg"
            title="Support portal"
            icon="clarity:help-solid-badged"
            href="https://cssninja.io/faq/support"
          >
            Running into issues? We have a dedicated support portal where you
            can open a ticket and get help from our support team.
          </LandingBox>
          <LandingBox
            character="/img/illustrations/characters/character-2.svg"
            title="Github access"
            icon="fa6-brands:github"
            href="https://cssninja.io/faq/github-access"
          >
            We built Github automation that allows you to access to our private
            repositories, for the products you&lsquo;ve purchased from us.
          </LandingBox>
          <LandingBox
            character="/img/illustrations/characters/character-3.svg"
            title="Community"
            icon="fa6-brands:discord"
            href="https://go.cssninja.io/discord"
          >
            We have a thrilling Discord community where you can discuss your
            work and get help from our community of customers and developers.
          </LandingBox>
        </div>
      </div>
    </div>
  );
};

export default LandingBenefits;
