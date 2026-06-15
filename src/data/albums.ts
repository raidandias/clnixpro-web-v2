interface Track {
  id: string;
  title: string;
  duration: string;
  album: {
    id: string;
    title: string;
    cover: string;
    year?: string;
  };
  artist: {
    name: string;
    picture: string;
  };
  stats: {
    listenCount: string;
    listened: boolean;
    likeCount: string;
    liked: boolean;
    playing?: boolean;
  };
}

interface Album {
  id: string;
  title: string;
  cover: string;
  year?: string;
  track: {
    id: string;
    title: string;
    duration: string;
  };
  artist: {
    name: string;
    picture: string;
  };
}

export const albums: Album[] = [
  {
    id: '1',
    title: 'Heaven & Hell',
    cover: '/img/illustrations/albums/disc-3.png',
    year: '2010',
    track: {
      id: '1',
      title: 'Heaven & Hell',
      duration: '5:15',
    },
    artist: {
      name: 'John Markstrom',
      picture: '/img/avatars/18.svg',
    },
  },
  {
    id: '2',
    title: 'King Of The Hill',
    cover: '/img/illustrations/albums/disc-7.png',
    year: '2018',
    track: {
      id: '1',
      title: 'King Of The Hill',
      duration: '7:46',
    },
    artist: {
      name: 'The Cooks',
      picture: '/img/avatars/18.svg',
    },
  },
  {
    id: '3',
    title: 'Bring It On',
    cover: '/img/illustrations/albums/disc-8.png',
    year: '2018',
    track: {
      id: '1',
      title: 'Disco Party',
      duration: '3:11',
    },
    artist: {
      name: 'Funky Band',
      picture: '/img/avatars/18.svg',
    },
  },
  {
    id: '4',
    title: 'Cold Metal',
    cover: '/img/illustrations/albums/disc-1.png',
    year: '2019',
    track: {
      id: '1',
      title: 'Ravenfrost',
      duration: '4:47',
    },
    artist: {
      name: 'Arcade Fire',
      picture: '/img/avatars/18.svg',
    },
  },
  {
    id: '5',
    title: 'Jazz Music',
    cover: '/img/illustrations/albums/disc-10.png',
    year: '2022',
    track: {
      id: '1',
      title: 'Chill and Relax',
      duration: '7:28',
    },
    artist: {
      name: 'Smoky Vibes',
      picture: '/img/avatars/18.svg',
    },
  },
  {
    id: '6',
    title: 'Technodrome',
    cover: '/img/illustrations/albums/disc-5.png',
    year: '2003',
    track: {
      id: '1',
      title: 'Electrosnap',
      duration: '3:21',
    },
    artist: {
      name: 'Tekster',
      picture: '/img/avatars/18.svg',
    },
  },
  {
    id: '7',
    title: 'Bristtleback',
    cover: '/img/illustrations/albums/disc-2.png',
    year: '2010',
    track: {
      id: '1',
      title: 'Take Me With You',
      duration: '3:49',
    },
    artist: {
      name: 'Blue Sky',
      picture: '/img/avatars/18.svg',
    },
  },
  {
    id: '8',
    title: 'Bring It To Life',
    cover: '/img/illustrations/albums/disc-9.png',
    year: '2023',
    track: {
      id: '1',
      title: 'Frankenslammer',
      duration: '4:41',
    },
    artist: {
      name: 'Roverdo',
      picture: '/img/avatars/18.svg',
    },
  },
];

export const genres = [
  {
    id: '1',
    name: 'Hard Rock',
    slug: 'hard-rock',
  },
  {
    id: '2',
    name: 'Minimal',
    slug: 'minimal',
  },
  {
    id: '3',
    name: 'Electro',
    slug: 'electro',
  },
  {
    id: '4',
    name: 'House',
    slug: 'house',
  },
  {
    id: '5',
    name: 'Hip-Hop',
    slug: 'hip-hop',
  },
  {
    id: '6',
    name: 'Jazz',
    slug: 'jazz',
  },
  {
    id: '7',
    name: 'Classical',
    slug: 'classical',
  },
  {
    id: '8',
    name: 'Flamenco',
    slug: 'flamenco',
  },
  {
    id: '9',
    name: 'Pop Music',
    slug: 'pop-music',
  },
  {
    id: '10',
    name: 'Reggae',
    slug: 'reggae',
  },
  {
    id: '11',
    name: 'Progressive Rock',
    slug: 'progressive-rock',
  },
  {
    id: '12',
    name: 'Symphonic',
    slug: 'symphonic',
  },
  {
    id: '13',
    name: 'Hardcore',
    slug: 'hardcore',
  },
  {
    id: '14',
    name: 'Drum & Bass',
    slug: 'drum-bass',
  },
  {
    id: '15',
    name: 'World Music / Folklore',
    slug: 'world-music-folklore',
  },
  {
    id: '16',
    name: 'Fusion',
    slug: 'fusion',
  },
  {
    id: '17',
    name: 'Dance Beat',
    slug: 'dance-beat',
  },
  {
    id: '18',
    name: 'New Age',
    slug: 'new-age',
  },
  {
    id: '19',
    name: 'Techno',
    slug: 'techno',
  },
  {
    id: '20',
    name: 'Traditional',
    slug: 'traditional',
  },
  {
    id: '21',
    name: 'Funk',
    slug: 'funk',
  },
];

export const topTracks: Track[] = [
  {
    id: '1',
    title: 'Time Traveler',
    duration: '6:12',
    album: {
      id: '1',
      title: 'Time Traveler',
      cover: '/img/illustrations/albums/disc-4.png',
      year: '2017',
    },
    artist: {
      name: 'Infinite Loop',
      picture: '/img/avatars/18.svg',
    },
    stats: {
      listenCount: '23.7k',
      listened: false,
      likeCount: '12.2k',
      liked: false,
      playing: false,
    },
  },
  {
    id: '2',
    title: "Good Ol' Town",
    duration: '3:32',
    album: {
      id: '1',
      title: 'Back To The Roots',
      cover: '/img/illustrations/albums/disc-6.png',
      year: '2009',
    },
    artist: {
      name: 'Mike Miller',
      picture: '/img/avatars/18.svg',
    },
    stats: {
      listenCount: '11k',
      listened: true,
      likeCount: '6.3k',
      liked: true,
      playing: false,
    },
  },
  {
    id: '3',
    title: 'Heaven & Hell',
    duration: '4:15',
    album: {
      id: '1',
      title: 'Heaven & Hell',
      cover: '/img/illustrations/albums/disc-3.png',
      year: '2010',
    },
    artist: {
      name: 'John Markstrom',
      picture: '/img/avatars/18.svg',
    },
    stats: {
      listenCount: '9.8k',
      listened: false,
      likeCount: '7.2k',
      liked: false,
      playing: true,
    },
  },
  {
    id: '4',
    title: 'King Of The Hill',
    duration: '7:32',
    album: {
      id: '1',
      title: 'In Thy We Trust',
      cover: '/img/illustrations/albums/disc-7.png',
      year: '2017',
    },
    artist: {
      name: 'The Cooks',
      picture: '/img/avatars/18.svg',
    },
    stats: {
      listenCount: '22.8k',
      listened: false,
      likeCount: '11.3k',
      liked: false,
      playing: false,
    },
  },
  {
    id: '5',
    title: 'The year of the tiger',
    duration: '4:15',
    album: {
      id: '1',
      title: 'The Suburbs',
      cover: '/img/illustrations/albums/disc-9.png',
      year: '2010',
    },
    artist: {
      name: 'Arcade Fire',
      picture: '/img/avatars/18.svg',
    },
    stats: {
      listenCount: '5.4k',
      listened: false,
      likeCount: '4.3k',
      liked: false,
      playing: false,
    },
  },
];
