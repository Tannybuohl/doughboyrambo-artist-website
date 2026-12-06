export interface Track {
  id: string;
  title: string;
  duration: string;
  pictureId: string;
  coverUrl: string;
  revId?: string;
  plays?: string;
  reactions?: string;
  released?: string;
  note?: string;
  collectionId?: string;
  collectionName?: string;
  bandlabUrl: string;
}

export interface AlbumTrackEntry {
  number: string;
  title: string;
  duration: string;
  trackId: string;
}

export interface AlbumRelease {
  id: string;
  collectionId: string;
  title: string;
  type: 'EP' | 'Album';
  trackCount: number;
  releaseDate: string;
  coverPictureId: string;
  coverUrl: string;
  bandlabUrl: string;
  tracks: AlbumTrackEntry[];
}

export interface SocialLink {
  id: 'instagram' | 'youtube' | 'spotify' | 'appleMusic' | 'bandlab' | 'unitedmasters' | 'airbit';
  name: string;
  handleOrLabel: string;
  url: string;
}

export const ARTIST_IMAGES = {
  profile: 'https://bl-prod-images.azureedge.net/v1.0/users/980f53fd-0177-4bb5-a116-f7636f891301/',
  banner: 'https://bl-prod-images.azureedge.net/v1.0/userbackgrounds/83b398ba-c44b-4d04-9a61-db02e09d005a/',
};

export const songCoverUrl = (pictureId: string) =>
  `https://bl-prod-images.azureedge.net/v1.0/songs/${pictureId}/`;

export const ARTIST_PROFILE = {
  name: 'DoughBoyRambo',
  wordmark: 'DOUGHBOYRAMBO',
  bandlabHandle: '@darealgloryboy',
  bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  locationShort: 'Decatur, GA',
  locationFull: 'Decatur, GA 30030, USA',
  locationCityStateCountry: 'Decatur, GA, USA',
  verifiedOnBandLab: true,
  joinedBandLab: '10 Oct 2024',
  followers: '142',
  following: '83',
  totalPlays: '13.5K',
  totalTracks: 18,
  totalReleases: 2,
  spotifyMonthlyListeners: '1',
  genres: ['Pop', 'Hip Hop', 'Trap', 'Punk'],
  talents: ['Vocalist', 'Songwriter'],
  quote:
    'Make sure u follow me on all my Socials & through all other platforms i\'d appreciate it',
  influences: [
    'Young Thug',
    'YoungBoy Never Broke Again',
    'Trippie Redd',
    'XXXTentacion',
    'YNW Melly',
    'Lil Uzi Vert',
    'Juice WRLD',
    'King Von',
    'Playboi Carti',
  ],
  timeline: [
    {
      date: '10 Oct 2024',
      title: 'Joined BandLab (@darealgloryboy)',
      detail: 'Launched official BandLab catalog from Decatur, GA.',
    },
    {
      date: '24 Jun 2026',
      title: 'Genesis EP',
      detail: '5-track EP release including "To be honest" (110 reactions, 4.91K plays).',
    },
    {
      date: '07 Nov 2026',
      title: '"How im coming (Studio Mix)" Re-Release',
      detail: '6.25K plays · 66 reactions · Re-released from Genesis EP.',
    },
    {
      date: '29 Nov 2026',
      title: 'Dark Sovereign Ep (Vol 1)',
      detail: '8-track album release featuring "jiggy" (2.54K plays, 18 reactions).',
    },
  ],
};

export const GENESIS_COLLECTION_ID = '4b3656ad-ee6f-f111-ac9d-6045bd2d91c7';
export const DARK_SOVEREIGN_COLLECTION_ID = '0d207b75-ffeb-f111-b1a1-000d3a42e277';

export const TRACKS: Track[] = [
  {
    id: 'how-im-coming',
    title: 'How im coming (Studio Mix)',
    duration: '2:09',
    pictureId: 'c44ca2f2-c73b-453c-8863-cd12f2640b5c',
    coverUrl: songCoverUrl('c44ca2f2-c73b-453c-8863-cd12f2640b5c'),
    revId: '9ad593f4-f42b-41db-8282-43a9f6c0baa7',
    plays: '6.25K plays',
    reactions: '66 reactions',
    released: '07 Nov 2026',
    note: 'THIS IS A RE-RELEASE FROM THE PREVIOUS EP GENESIS',
    collectionId: GENESIS_COLLECTION_ID,
    collectionName: 'Genesis EP',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'to-be-honest',
    title: 'To be honest',
    duration: '2:31',
    pictureId: '1cc84abc-0ad1-43af-8ec2-1cff82b893d9',
    coverUrl: songCoverUrl('1cc84abc-0ad1-43af-8ec2-1cff82b893d9'),
    revId: '715f563c-13d1-4a6b-8ad7-4c848cfda657',
    plays: '4.91K plays',
    reactions: '110 reactions',
    released: '24 Jun 2026',
    collectionId: GENESIS_COLLECTION_ID,
    collectionName: 'Genesis EP',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'jiggy',
    title: 'jiggy',
    duration: '1:47',
    pictureId: 'a07e9203-142c-43e3-b6f3-92c50853e09db',
    coverUrl: songCoverUrl('a07e9203-142c-43e3-b6f3-92c50853e09db'),
    revId: 'eafa56e2-0627-4a63-afeb-25058c0cd453',
    plays: '2.54K plays',
    reactions: '18 reactions',
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'overly-poppin',
    title: 'OverlyPoppin (Studio Mix)',
    duration: '2:11',
    pictureId: '18ece3b7-c30e-471e-89ee-7097c2c633c6',
    coverUrl: songCoverUrl('18ece3b7-c30e-471e-89ee-7097c2c633c6'),
    released: '24 Jun 2026',
    collectionId: GENESIS_COLLECTION_ID,
    collectionName: 'Genesis EP',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'know-what-i-know',
    title: 'Know What I know (Explicit)',
    duration: '2:19',
    pictureId: '3a83c930-f9fd-4c8c-99c1-013657dfe407',
    coverUrl: songCoverUrl('3a83c930-f9fd-4c8c-99c1-013657dfe407'),
    revId: 'f618db3b-373c-f011-a5f1-6045bd2f3017',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'to-be-honest-remix',
    title: 'To be Honest Ft. Remy (Remix)',
    duration: '2:31',
    pictureId: '440c7610-7b5f-4528-bb37-4a375b342c1f',
    coverUrl: songCoverUrl('440c7610-7b5f-4528-bb37-4a375b342c1f'),
    revId: 'b4687dce-03d7-4aca-aabb-ce653dcd7aa7',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'know-what-i-know-slowed',
    title: 'DoughBoyRambo - Know What I know (Slowed Version) (Explicit)',
    duration: '3:06',
    pictureId: 'eaef28bd-b243-4812-b563-ac50f54c5c5',
    coverUrl: songCoverUrl('eaef28bd-b243-4812-b563-ac50f54c5c5'),
    revId: 'e483a5c6-3b3c-f011-a5f1-6045bd2f3017',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'jiggy-reversed-slowed',
    title: 'Jiggy (Reversed & slowed)',
    duration: '2:23',
    pictureId: 'a96d02b8-0bc1-4d0a-b96f-be30699b6999',
    coverUrl: songCoverUrl('a96d02b8-0bc1-4d0a-b96f-be30699b6999'),
    revId: '8b8fd67c-1ffb-444e-8244-4219660a28c6',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'anonymous',
    title: 'Anonymous! (Explicit)',
    duration: '2:03',
    pictureId: '0318aae4-d190-4581-8bd9-79a9ba6f2ebb',
    coverUrl: songCoverUrl('0318aae4-d190-4581-8bd9-79a9ba6f2ebb'),
    revId: '34a9b256-c77c-f011-b480-000d3aa44c65',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'dark-sovereign-intro',
    title: 'Dark Sovereign (Intro)',
    duration: '2:00',
    pictureId: 'fae717da-a172-45e3-bc01-88d3a6e56263',
    coverUrl: songCoverUrl('fae717da-a172-45e3-bc01-88d3a6e56263'),
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'talking-shit',
    title: 'Talking Shit (Freestyle)',
    duration: '1:57',
    pictureId: '7473a9aa-af19-444a-81d5-4ae5624d786a',
    coverUrl: songCoverUrl('7473a9aa-af19-444a-81d5-4ae5624d786a'),
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'back-on-my-bullshit',
    title: 'Back on My Bullshit (Studio Mix)',
    duration: '1:50',
    pictureId: '05d9166a-0e2d-49a8-8ddd-66975f1a21c5',
    coverUrl: songCoverUrl('05d9166a-0e2d-49a8-8ddd-66975f1a21c5'),
    released: '24 Jun 2026',
    collectionId: GENESIS_COLLECTION_ID,
    collectionName: 'Genesis EP',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'payday',
    title: 'Payday',
    duration: '2:04',
    pictureId: 'ff0a8f0d-6be4-4c86-8701-f3de179189ff',
    coverUrl: songCoverUrl('ff0a8f0d-6be4-4c86-8701-f3de179189ff'),
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'be-prepared',
    title: 'Be Prepared',
    duration: '2:07',
    pictureId: '50a2d2c5-cc24-48cf-900b-fb5fb7526731',
    coverUrl: songCoverUrl('50a2d2c5-cc24-48cf-900b-fb5fb7526731'),
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'keep-going',
    title: 'Keep Going (Studio mix)',
    duration: '2:05',
    pictureId: '1d351114-76a1-49dd-bf5d-9d7f5bf59536',
    coverUrl: songCoverUrl('1d351114-76a1-49dd-bf5d-9d7f5bf59536'),
    released: '24 Jun 2026',
    collectionId: GENESIS_COLLECTION_ID,
    collectionName: 'Genesis EP',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'mystery',
    title: '?Mystery?',
    duration: '1:56',
    pictureId: '83eae0d41-f13c-4d50-a31e-a0d47bda557',
    coverUrl: songCoverUrl('83eae0d41-f13c-4d50-a31e-a0d47bda557'),
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'hellspawn',
    title: 'HellSpawn',
    duration: '1:57',
    pictureId: '356bc29f-c82e-4f32-840c-69083a98536d',
    coverUrl: songCoverUrl('356bc29f-c82e-4f32-840c-69083a98536d'),
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'hellraising',
    title: 'HellRaising',
    duration: '2:00',
    pictureId: 'eabf973d-eb3d-490f-b8e6-3c714f55c8aa',
    coverUrl: songCoverUrl('eabf973d-eb3d-490f-b8e6-3c714f55c8aa'),
    released: '29 Nov 2026',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    collectionName: 'Dark Sovereign Ep (Vol 1)',
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
  },
];

export const FEATURED_TRACK = TRACKS[0]; // How im coming (Studio Mix)

export const TOP_FOUR_TRACKS = [
  TRACKS[0], // How im coming (Studio Mix)
  TRACKS[1], // To be honest
  TRACKS[2], // jiggy
  TRACKS[4], // Know What I know (Explicit)
];

export const ALBUM_RELEASES: AlbumRelease[] = [
  {
    id: 'dark-sovereign-vol-1',
    collectionId: DARK_SOVEREIGN_COLLECTION_ID,
    title: 'Dark Sovereign Ep (Vol 1)',
    type: 'Album',
    trackCount: 8,
    releaseDate: '29 Nov 2026',
    coverPictureId: 'fae717da-a172-45e3-bc01-88d3a6e56263',
    coverUrl: songCoverUrl('fae717da-a172-45e3-bc01-88d3a6e56263'),
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
    tracks: [
      { number: '01', title: 'Dark Sovereign (Intro)', duration: '2:00', trackId: 'dark-sovereign-intro' },
      { number: '02', title: 'Be Prepared', duration: '2:07', trackId: 'be-prepared' },
      { number: '03', title: 'jiggy', duration: '1:47', trackId: 'jiggy' },
      { number: '04', title: 'Talking Shit (Freestyle)', duration: '1:57', trackId: 'talking-shit' },
      { number: '05', title: 'HellSpawn', duration: '1:57', trackId: 'hellspawn' },
      { number: '06', title: 'HellRaising', duration: '2:00', trackId: 'hellraising' },
      { number: '07', title: '?Mystery?', duration: '1:56', trackId: 'mystery' },
      { number: '08', title: 'Payday', duration: '2:04', trackId: 'payday' },
    ],
  },
  {
    id: 'genesis-ep',
    collectionId: GENESIS_COLLECTION_ID,
    title: 'Genesis EP',
    type: 'EP',
    trackCount: 5,
    releaseDate: '24 Jun 2026',
    coverPictureId: '1cc84abc-0ad1-43af-8ec2-1cff82b893d9',
    coverUrl: songCoverUrl('1cc84abc-0ad1-43af-8ec2-1cff82b893d9'),
    bandlabUrl: 'https://www.bandlab.com/darealgloryboy',
    tracks: [
      { number: '01', title: 'To be honest', duration: '2:31', trackId: 'to-be-honest' },
      { number: '02', title: 'Keep going', duration: '2:03', trackId: 'keep-going' },
      { number: '03', title: 'How im coming', duration: '2:07', trackId: 'how-im-coming' },
      { number: '04', title: 'Overly Poppin', duration: '2:10', trackId: 'overly-poppin' },
      { number: '05', title: 'Back on my Bullshit', duration: '1:50', trackId: 'back-on-my-bullshit' },
    ],
  },
];

export const VERIFIED_SOCIALS: SocialLink[] = [
  {
    id: 'bandlab',
    name: 'BandLab',
    handleOrLabel: '@darealgloryboy',
    url: 'https://www.bandlab.com/darealgloryboy',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    handleOrLabel: 'DoughBoyRambo',
    url: 'https://open.spotify.com/artist/3HKksDODxYmCA9jC4iR4mz',
  },
  {
    id: 'appleMusic',
    name: 'Apple Music',
    handleOrLabel: 'Official Release',
    url: 'https://music.apple.com/album/6810445692',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handleOrLabel: '@doughboyrambo',
    url: 'https://www.youtube.com/@doughboyrambo',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handleOrLabel: '@doughboyrambo',
    url: 'https://www.instagram.com/doughboyrambo',
  },
  {
    id: 'unitedmasters',
    name: 'UnitedMasters',
    handleOrLabel: 'gortima',
    url: 'https://unitedmasters.com/a/gortima',
  },
  {
    id: 'airbit',
    name: 'Airbit',
    handleOrLabel: 'theceo10k',
    url: 'https://www.airbit.com/theceo10k',
  },
];

export const TRACK_BY_ID = new Map(TRACKS.map((t) => [t.id, t]));
