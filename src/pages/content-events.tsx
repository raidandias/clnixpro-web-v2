import React from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';

import SubeventCard from '@/components/pages/social/events/SubeventCard';
import Tile from '@/components/pages/social/events/Tile';

import { events } from '@/data/events';

const Events = () => {
  return (
    <Layout title="Events" color="muted">
      <main id="events-wrapper">
        <div className="my-6 flex flex-col items-center gap-3 text-center md:flex-row md:text-start">
          <Avatar size="md" src="/img/avatars/3.svg" alt="user photo" />
          <div className="font-sans">
            <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
              Hello, Clark
            </h2>
            <p className="text-base text-muted-400">
              Let&lsquo;s take a look at your events
            </p>
          </div>
          <div className="md:ms-auto">
            <Button color="default" className="">
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Create Event</span>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-4">
            <div className="block">
              <Tile color="danger" category="Corporate Events" eventCount={7} />
            </div>
            <div className="block">
              <Tile color="primary" category="Tech Events" eventCount={13} />
            </div>
            <div className="block">
              <Tile color="success" category="Business Events" eventCount={3} />
            </div>
            <div className="block">
              <Tile color="warning" category="Team Events" eventCount={21} />
            </div>
          </div>
        </div>
        <div className="mt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 ltablet:grid-cols-4">
            {events.map((subEvent, index) => (
              <div key={index} className="block">
                <SubeventCard event={subEvent} color={subEvent.color} />
              </div>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Events;
