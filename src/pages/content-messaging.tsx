import React, { useState } from 'react';
import Head from 'next/head';

import MinimalLayout from '@/layouts/Minimal';

import ChatWrapper from '@/components/pages/chat/ChatWrapper';
import ChatSidebar from '@/components/pages/chat/ChatSidebar';
import ChatBody from '@/components/pages/chat/ChatBody';
import ChatPanel from '@/components/pages/chat/ChatPanel';
import ChatOverlay from '@/components/pages/chat/ChatOverlay';

import { channels, conversations, messages } from '@/data/messaging';

export default function Messaging() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [threadOpen, setThreadOpen] = useState(true);
  return (
    <MinimalLayout title="Messaging" color="muted">
      <main className="relative min-h-screen">
        <ChatWrapper>
          <ChatSidebar
            channels={channels}
            conversations={conversations}
            mobileOpen={mobileOpen}
            onCloseButtonClick={() => {
              setMobileOpen(false);
            }}
          />
          <ChatBody
            messages={messages}
            onMobileMenuClick={() => {
              setMobileOpen(true);
            }}
            onThreadClick={() => {
              setThreadOpen(true);
            }}
          />
          <ChatPanel
            message={messages[7]}
            open={threadOpen}
            onCloseButtonClick={() => {
              setThreadOpen(false);
            }}
          />
          <ChatOverlay
            visible={mobileOpen || threadOpen}
            onOverlayClick={() => {
              setMobileOpen(false);
              setThreadOpen(false);
            }}
          />
        </ChatWrapper>
      </main>
    </MinimalLayout>
  );
}
