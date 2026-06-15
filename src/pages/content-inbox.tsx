import React from 'react';
import { MailboxContextProvider } from '@/context/MailboxContext';

import Layout from '@/layouts/Default';
import InboxMessages from '@/components/pages/mailinbox/InboxMessages';
import InboxOverlay from '@/components/pages/mailinbox/InboxOverlay';
import MailSidebar from '@/components/pages/mailinbox/MailSidebar';
import MessageDetails from '@/components/pages/mailinbox/MessageDetails';

const MailInbox = () => {
  return (
    <Layout title="Inbox" fullwidth horizontal>
      <MailboxContextProvider>
        <main className="absolute start-0 top-0 h-full w-full border-t border-muted-200 bg-white pt-[60px] dark:border-muted-800 dark:bg-muted-950">
          <div className="relative h-full w-full border-t border-muted-200 dark:border-muted-800">
            <MailSidebar />
            <InboxMessages />
            <InboxOverlay />
            <MessageDetails />
          </div>
        </main>
      </MailboxContextProvider>
    </Layout>
  );
};

export default MailInbox;
