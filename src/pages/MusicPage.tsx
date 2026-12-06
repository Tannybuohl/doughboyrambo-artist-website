import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ALBUM_RELEASES,
  ARTIST_PROFILE,
  DARK_SOVEREIGN_COLLECTION_ID,
  FEATURED_TRACK,
  GENESIS_COLLECTION_ID,
  TRACKS,
  VERIFIED_SOCIALS,
} from '../data/artistData';
import { BandLabPlayer } from '../components/BandLabPlayer';
import { SplitHeadline } from '../components/SplitHeadline';
import { SocialIcon } from '../components/SocialIcons';
import { usePageMeta } from '../utils/usePageMeta';
import { usePageGsap } from '../utils/useGsapReveal';

type CatalogFilter = 'all' | 'singles' | 'genesis' | 'dark-sovereign';

const STREAMING_IDS = new Set([
  'spotify',
  'appleMusic',
  'youtube',
  'bandlab',
  'unitedmasters',
  'airbit',
]);

export const MusicPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<CatalogFilter>('all');

  usePageMeta({
    title: 'Music — DoughBoyRambo | 18 Tracks & 2 Releases',
    description:
      'Stream all 18 tracks and 2 releases by DoughBoyRambo including How im coming (Studio Mix), Genesis EP, and Dark Sovereign Ep (Vol 1).',
  });

  usePageGsap({
    containerRef: pageRef,
    deps: [filter],
  });

  const filteredTracks = useMemo(() => {
    switch (filter) {
      case 'singles':
        return TRACKS.filter((t) => Boolean(t.revId));
      case 'genesis':
        return TRACKS.filter((t) => t.collectionId === GENESIS_COLLECTION_ID);
      case 'dark-sovereign':
        return TRACKS.filter((t) => t.collectionId === DARK_SOVEREIGN_COLLECTION_ID);
      default:
        return TRACKS;
    }
  }, [filter]);

  const genesisRelease = ALBUM_RELEASES.find((r) => r.id === 'genesis-ep')!;
  const darkSovereignRelease = ALBUM_RELEASES.find((r) => r.id === 'dark-sovereign-vol-1')!;
  const streamPlatforms = VERIFIED_SOCIALS.filter((s) => STREAMING_IDS.has(s.id));

  return (
    <div ref={pageRef} className="overflow-x-hidden">
      {/* 1. Music Page Header */}
      <section className="border-b border-[#A078FF]/18 bg-[#0B0910] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p data-hero-fade className="font-mono text-xs sm:text-sm text-[#A078FF]">
            {ARTIST_PROFILE.totalTracks} tracks · {ARTIST_PROFILE.totalReleases} releases ·{' '}
            {ARTIST_PROFILE.genres.join(' · ')}
          </p>
          <SplitHeadline
            text="MUSIC"
            as="h1"
            className="mt-3 font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-none tracking-tight text-white"
          />
          <p data-hero-fade className="mt-4 max-w-2xl text-sm sm:text-base text-[#C7BFE0]">
            Complete verified discography from {ARTIST_PROFILE.name} ({ARTIST_PROFILE.bandlabHandle})
            out of {ARTIST_PROFILE.locationCityStateCountry}. Every track plays inline via BandLab.
          </p>
        </div>
      </section>

      {/* 2. Featured Player: How im coming (Studio Mix) */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#FB4D9A]/35 bg-[#13101C] p-5 sm:p-8 space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#FB4D9A]">
                  Featured Release · {FEATURED_TRACK.released}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {FEATURED_TRACK.title}
                </h2>
                {FEATURED_TRACK.note && (
                  <p className="font-mono text-xs text-[#A078FF]">
                    {FEATURED_TRACK.note}
                  </p>
                )}
              </div>
              <p className="font-mono text-xs sm:text-sm tabular-nums text-[#C7BFE0] shrink-0">
                {FEATURED_TRACK.duration} · {FEATURED_TRACK.plays} · {FEATURED_TRACK.reactions}
              </p>
            </div>

            {FEATURED_TRACK.revId && (
              <BandLabPlayer
                playerKey="music-featured-track"
                embedType="track"
                embedId={FEATURED_TRACK.revId}
                title={FEATURED_TRACK.title}
              />
            )}
          </div>
        </div>
      </section>

      {/* 3. All-Tracks Grid (18 Tracks: 8 single player cards + 10 album track jump cards) */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs text-[#A078FF]">
                Full Catalog · {TRACKS.length} Tracks
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                All Tracks
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="group"
              aria-label="Filter catalog tracks"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#A078FF]/20 bg-[#13101C] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All (18)' },
                  { id: 'singles', label: 'Single Players (8)' },
                  { id: 'genesis', label: 'Genesis EP (5)' },
                  { id: 'dark-sovereign', label: 'Dark Sovereign (8)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    filter === tab.id
                      ? 'bg-[#A078FF] text-[#0B0910] font-semibold'
                      : 'text-[#C7BFE0] hover:text-white hover:bg-[#1A1527]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            data-stagger-grid
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredTracks.map((track) => {
              const collectionAnchor =
                track.collectionId === GENESIS_COLLECTION_ID
                  ? '#genesis-ep'
                  : '#dark-sovereign';

              return (
                <article
                  key={track.id}
                  data-stagger-item
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#A078FF]/18 bg-[#13101C] p-4 sm:p-5 transition-colors duration-200 hover:border-[#A078FF]/45"
                >
                  {track.revId ? (
                    <>
                      <BandLabPlayer
                        playerKey={`music-grid-${track.id}`}
                        embedType="track"
                        embedId={track.revId}
                        title={track.title}
                      />

                      <div className="space-y-1">
                        <h3 className="font-display text-sm sm:text-base font-semibold text-white">
                          {track.title}
                        </h3>
                        <p className="font-mono text-xs tabular-nums text-[#C7BFE0]">
                          {track.duration}
                          {track.plays ? ` · ${track.plays}` : ''}
                          {track.reactions ? ` · ${track.reactions}` : ''}
                        </p>
                        <p className="font-mono text-xs text-[#9289AE]">
                          {track.collectionName
                            ? track.collectionName
                            : 'BandLab Single'}
                          {track.released ? ` · ${track.released}` : ''}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-1.5">
                        <p className="font-mono text-xs text-[#A078FF]">
                          {track.collectionName}
                          {track.released ? ` · ${track.released}` : ''}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                          {track.title}
                        </h3>
                        <p className="font-mono text-xs tabular-nums text-[#C7BFE0]">
                          {track.duration}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-3.5">
                        <a
                          href={collectionAnchor}
                          className="text-xs font-medium text-[#A078FF] hover:text-white transition-colors whitespace-nowrap"
                        >
                          Listen in {track.collectionName} player ↓
                        </a>
                        <a
                          href={track.bandlabUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#FB4D9A] hover:underline whitespace-nowrap"
                        >
                          BandLab
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Genesis EP Section */}
      <section
        id="genesis-ep"
        data-reveal
        className="border-b border-[#A078FF]/15 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[#A078FF]">
                {genesisRelease.type} · {genesisRelease.trackCount} tracks · Released{' '}
                {genesisRelease.releaseDate}
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                {genesisRelease.title}
              </h2>
            </div>
            <a
              href={genesisRelease.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C7BFE0] hover:text-white transition-colors whitespace-nowrap"
            >
              Open on BandLab
              <ArrowUpRight className="h-4 w-4 text-[#A078FF]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <BandLabPlayer
                playerKey="music-genesis-collection"
                embedType="collection"
                embedId={genesisRelease.collectionId}
                title={genesisRelease.title}
              />
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <h3 className="font-display text-sm font-semibold text-white">
                Genesis EP Tracklist
              </h3>
              <ol className="mt-4 divide-y divide-white/8">
                {genesisRelease.tracks.map((entry) => (
                  <li
                    key={entry.trackId}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs tabular-nums text-[#9289AE] w-6 shrink-0">
                        {entry.number}
                      </span>
                      <span className="truncate text-sm font-medium text-white">
                        {entry.title}
                      </span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#C7BFE0] shrink-0">
                      {entry.duration}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Sovereign Ep (Vol 1) Section */}
      <section
        id="dark-sovereign"
        data-reveal
        className="border-b border-[#A078FF]/15 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[#FB4D9A]">
                {darkSovereignRelease.type} · {darkSovereignRelease.trackCount} tracks · Released{' '}
                {darkSovereignRelease.releaseDate}
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                {darkSovereignRelease.title}
              </h2>
            </div>
            <a
              href={darkSovereignRelease.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C7BFE0] hover:text-white transition-colors whitespace-nowrap"
            >
              Open on BandLab
              <ArrowUpRight className="h-4 w-4 text-[#FB4D9A]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <BandLabPlayer
                playerKey="music-dark-sovereign-collection"
                embedType="collection"
                embedId={darkSovereignRelease.collectionId}
                title={darkSovereignRelease.title}
              />
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <h3 className="font-display text-sm font-semibold text-white">
                Dark Sovereign Ep (Vol 1) Tracklist
              </h3>
              <ol className="mt-4 divide-y divide-white/8">
                {darkSovereignRelease.tracks.map((entry) => (
                  <li
                    key={entry.trackId}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs tabular-nums text-[#9289AE] w-6 shrink-0">
                        {entry.number}
                      </span>
                      <span className="truncate text-sm font-medium text-white">
                        {entry.title}
                      </span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#C7BFE0] shrink-0">
                      {entry.duration}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Stream Links */}
      <section data-reveal className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs text-[#A078FF]">Everywhere You Listen</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Stream DoughBoyRambo
            </h2>
          </div>

          <div
            data-stagger-grid
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {streamPlatforms.map((platform) => (
              <a
                key={platform.id}
                data-stagger-item
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5 transition-all duration-150 hover:border-[#A078FF] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1A1527] text-white">
                    <SocialIcon id={platform.id} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-white">
                      {platform.name}
                    </p>
                    <p className="truncate font-mono text-xs text-[#C7BFE0]">
                      {platform.handleOrLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FB4D9A]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
