import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocNavigation from '@/components/documentation/DocNavigation';

import PlayerBase from '@/documentation/elements/player/player-base';
import PlayerBaseExample from '@/documentation/elements/player/player-base-example';
import PlayerInternal from '@/documentation/elements/player/player-internal';
import PlayerInternalExample from '@/documentation/elements/player/player-internal-example';
import PlayerLight from '@/documentation/elements/player/player-light';
import PlayerLightExample from '@/documentation/elements/player/player-light-example';
import Props from '@/documentation/elements/player/player-props';
import DocLink from '@/components/documentation/DocLink';

const Player = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Player',
      href: '#',
    },
  ];
  return (
    <Layout title="Player" color="muted">
      <DocContainer title="Player" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="External player"
          code={PlayerBaseExample}
          type={{
            name: 'url',
            values: ['string'],
            default: 'undefined',
            required: true,
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Every web application needs to have a solution to display videos
              in a pleasant and efficient manner. The following player is an
              implementation of the{' '}
              <DocLink href="https://github.com/CookPete/react-player">
                React Player
              </DocLink>{' '}
              library. Simply add an external url to the <code>url</code> prop
              to play a video from the supported providers.
            </p>
          </div>
          <PlayerBase />
        </DocViewer>

        <DocViewer
          title="Internal player"
          code={PlayerInternalExample}
          type={{
            name: 'controls',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              React player can also play local HTML videos. You will need
              controls as well to be able to navigate the video. To add
              controls, add the <code>controls</code> prop to the player
              component.
            </p>
          </div>
          <PlayerInternal />
        </DocViewer>

        <DocViewer
          title="Light player"
          code={PlayerLightExample}
          type={{
            name: 'light',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              When providing an external url, you might want that video not to
              be loaded on the spot. You can use the <code>light</code> prop to
              add an additional loading layer that only fetches the thumbnail
              before the play button is clicked.
            </p>
          </div>
          <PlayerLight />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Most used player props."
          props={Props}
        >
          <p className="text-sm text-muted-400">
            All <code>react-player</code> props and API can be found on the
            official{' '}
            <DocLink href="https://github.com/cookpete/react-player">
              Github repository
            </DocLink>
          </p>
        </DocProps>

        <DocNavigation
          prevHref="/documentation/marquee"
          prevLabel="Marquee slider"
          nextHref="/documentation/swiper"
          nextLabel="React swiper"
        />
      </DocContainer>
    </Layout>
  );
};

export default Player;
