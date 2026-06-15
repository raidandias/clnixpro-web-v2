import React from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';

import ChannelCard from '@/components/pages/forum/ChannelCard';

const Forum = () => {
  return (
    <Layout title="Forum Channel" color="muted">
      <main id="forum">
        <div className="mx-auto w-full ">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Forum
            </h2>

            <Button variant="solid" color="default">
              <Icon icon="lucide:plus" />
              <span>New Topic</span>
            </Button>
          </div>
          <div className="mt-5 rounded-lg border border-muted-200 bg-muted-100 p-2.5 dark:border-muted-800 dark:bg-muted-950">
            <div className="relative rounded-md border border-muted-200 bg-white p-2.5 dark:border-muted-800 dark:bg-muted-900/60 md:p-5 ">
              <div className="mb-4 flex items-center">
                <h3 className="font-sans text-xl font-light text-muted-400">
                  Announcements
                </h3>

                <DropdownAction orientation="end" className="ms-auto">
                  <ActionItem
                    icon="ph:note-duotone"
                    text="View Topic"
                    subtext="Open this topic"
                  />
                  <ActionItem
                    icon="ph:pencil-duotone"
                    text="Edit"
                    subtext="Edit this topic"
                  />
                  <ActionItem
                    icon="ph:lock-duotone"
                    text="Lock"
                    subtext="Lock this topic"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Delete"
                    subtext="Delete this topic"
                  />
                </DropdownAction>
              </div>

              <div className="my-5 flex flex-col gap-3">
                <ChannelCard
                  icon="ph:globe-hemisphere-east-duotone"
                  name="Company Annoucements"
                  about="Dedicated channel for company annoucements and heads up."
                  newMessageCount={3}
                  topicsCount={49}
                  contributors={[
                    '/img/avatars/25.svg',
                    '/img/avatars/16.svg',
                    '/img/avatars/10.svg',
                    '/img/avatars/4.svg',
                    '/img/avatars/14.svg',
                  ]}
                />
                <ChannelCard
                  icon="ph:users-three-duotone"
                  name="Team Annoucements"
                  about="Dedicated channel for team annoucements."
                  topicsCount={12}
                  contributors={[
                    '/img/avatars/2.svg',
                    '/img/avatars/6.svg',
                    '/img/avatars/9.svg',
                    '/img/avatars/11.svg',
                    '/img/avatars/14.svg',
                    '/img/avatars/15.svg',
                    '/img/avatars/19.svg',
                    '/img/avatars/20.svg',
                    '/img/avatars/6.svg',
                  ]}
                />
                <ChannelCard
                  icon="ph:handshake-duotone"
                  name="Partners Annoucements"
                  about="Dedicated channel for partners annoucements and news."
                  topicsCount={27}
                  contributors={['/img/avatars/23.svg', '/img/avatars/20.svg']}
                />
              </div>
            </div>
          </div>
          <div className="mt-5 rounded-lg border border-muted-200 bg-muted-100 p-2.5 dark:border-muted-800 dark:bg-muted-950">
            <div className="relative rounded-md border border-muted-200 bg-white p-2.5 dark:border-muted-800 dark:bg-muted-900/60 md:p-5 ">
              <div className="mb-4 flex items-center">
                <h3 className="font-sans text-xl font-light text-muted-400">
                  Human Resources
                </h3>

                <DropdownAction orientation="end" className="ms-auto">
                  <ActionItem
                    icon="ph:note"
                    text="View Topic"
                    subtext="Open this topic"
                  />
                  <ActionItem
                    icon="ph:pencil-duotone"
                    text="Edit"
                    subtext="Edit this topic"
                  />
                  <ActionItem
                    icon="ph:lock-duotone"
                    text="Lock"
                    subtext="Lock this topic"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Delete"
                    subtext="Delete this topic"
                  />
                </DropdownAction>
              </div>

              <div className="channels my-5 flex flex-col gap-3">
                <ChannelCard
                  icon="ph:timer-duotone"
                  name="Timesheets"
                  about="Any questions about timesheets? All answers are here."
                  newMessageCount={22}
                  topicsCount={92}
                  contributors={[
                    '/img/avatars/5.svg',
                    '/img/avatars/21.svg',
                    '/img/avatars/6.svg',
                    '/img/avatars/6.svg',
                  ]}
                />
                <ChannelCard
                  icon="ph:wine-duotone"
                  name="Vacations"
                  about="Post your vacation requests in here. Only HR employees can see your
                  posts."
                  topicsCount={294}
                  contributors={[
                    '/img/avatars/3.svg',
                    '/img/avatars/2.svg',
                    '/img/avatars/6.svg',
                  ]}
                />
                <ChannelCard
                  icon="ph:leaf-duotone"
                  name="Freelancers"
                  about="Found an interesting profile? This is where you should post it."
                  topicsCount={119}
                  newMessageCount={7}
                  contributors={['/img/avatars/24.svg', '/img/avatars/20.svg']}
                />
                <ChannelCard
                  icon="ph:chart-donut-duotone"
                  name="Recruitment"
                  about="Discussion about the internal recruitment process."
                  topicsCount={51}
                  contributors={[
                    '/img/avatars/13.svg',
                    '/img/avatars/17.svg',
                    '/img/avatars/16.svg',
                    '/img/avatars/12.svg',
                    '/img/avatars/11.svg',
                    '/img/avatars/8.svg',
                    '/img/avatars/4.svg',
                    '/img/avatars/5.svg',
                    '/img/avatars/3.svg',
                    '/img/avatars/9.svg',
                  ]}
                />
              </div>
            </div>
          </div>
          <div className="mt-5 rounded-lg border border-muted-200 bg-muted-100 p-2.5 dark:border-muted-800 dark:bg-muted-950">
            <div className="relative rounded-md border border-muted-200 bg-white p-2.5 dark:border-muted-800 dark:bg-muted-900/60 md:p-5 ">
              <div className="mb-4 flex items-center">
                <h3 className="font-sans text-xl font-light text-muted-400">
                  Payments
                </h3>

                <DropdownAction orientation="end" className="ms-auto">
                  <ActionItem
                    icon="ph:note"
                    text="View Topic"
                    subtext="Open this topic"
                  />
                  <ActionItem
                    icon="ph:pencil"
                    text="Edit"
                    subtext="Edit this topic"
                  />
                  <ActionItem
                    icon="ph:lock-duotone"
                    text="Lock"
                    subtext="Lock this topic"
                  />
                  <ActionItem
                    icon="ph:trash-duotone"
                    text="Delete"
                    subtext="Delete this topic"
                  />
                </DropdownAction>
              </div>

              <div className="channels my-5 flex flex-col gap-3">
                <ChannelCard
                  icon="ph:crown-duotone"
                  name="About Payments"
                  about="Any questions about payments? find the answers in this section."
                  topicsCount={134}
                  contributors={['/img/avatars/14.svg', '/img/avatars/19.svg']}
                />
                <ChannelCard
                  icon="ph:coin-duotone"
                  name="Cash Payments"
                  about="Ask about what's to know for cash payments in this section."
                  topicsCount={42}
                  contributors={[
                    '/img/avatars/20.svg',
                    '/img/avatars/12.svg',
                    '/img/avatars/3.svg',
                    '/img/avatars/4.svg',
                  ]}
                />
                <ChannelCard
                  icon="ph:credit-card-duotone"
                  name="Credit Card Payments"
                  about="Ask about what's to know for credit card payments in this
                  section."
                  topicsCount={72}
                  contributors={['/img/avatars/23.svg', '/img/avatars/24.svg']}
                />
                <ChannelCard
                  icon="ph:wallet-duotone"
                  name="E-Wallet Payments"
                  about="Ask about what's to know for E-Wallet payments in this section."
                  topicsCount={29}
                  contributors={[
                    '/img/avatars/10.svg',
                    '/img/avatars/2.svg',
                    '/img/avatars/9.svg',
                  ]}
                />
                <ChannelCard
                  icon="ph:detective-duotone"
                  name="Cryptocurrency Payments"
                  about="Ask about what's to know for Cryptocurrency payments in this
                  section."
                  topicsCount={143}
                  contributors={[
                    '/img/avatars/8.svg',
                    '/img/avatars/16.svg',
                    '/img/avatars/2.svg',
                    '/img/avatars/4.svg',
                    '/img/avatars/7.svg',
                    '/img/avatars/9.svg',
                    '/img/avatars/12.svg',
                    '/img/avatars/14.svg',
                    '/img/avatars/15.svg',
                    '/img/avatars/21.svg',
                    '/img/avatars/22.svg',
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Forum;
