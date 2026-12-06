import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  ALBUM_RELEASES,
  ARTIST_IMAGES,
  ARTIST_PROFILE,
  FEATURED_TRACK,
  TOP_FOUR_TRACKS,
  VERIFIED_SOCIALS,
} from '../data/artistData';
import { BandLabPlayer } from '../components/BandLabPlayer';
import { SplitHeadline } from '../components/SplitHeadline';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { SocialIcon } from '../components/SocialIcons';
import { usePageMeta } from '../utils/usePageMeta';
import { usePageGsap } from '../utils/useGsapReveal';

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroPhotoRef = useRef<HTMLDivElement>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  usePageMeta({
    title: 'DoughBoyRambo — Official Artist Website | Decatur, GA',
    description:
      'Official website for DoughBoyRambo (@darealgloryboy) from Decatur, GA. Stream How im coming (Studio Mix), Dark Sovereign Ep (Vol 1), and Genesis EP.',
  });

  usePageGsap({
    containerRef: pageRef,
    parallaxRef: heroPhotoRef,
  });

  const latestRelease = ALBUM_RELEASES[0]; // Dark Sovereign Ep (Vol 1)
  const spotifyUrl = VERIFIED_SOCIALS.find((s) => s.id === 'spotify')?.url ?? '#';

  return (
    <div ref={pageRef} className="overflow-x-hidden">
      {/* 1. Full-screen Hero */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center border-b border-[#A078FF]/18 bg-[#0B0910] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Full-width Hero Display Header so DOUGHBOYRAMBO never clips or collides with the portrait */}
          <div className="space-y-3">
            <p
              data-hero-fade
              className="font-mono text-xs sm:text-sm tracking-wide text-[#A078FF]"
            >
              {ARTIST_PROFILE.locationShort} — Trap · Hip Hop · Punk · Pop
            </p>

            <SplitHeadline
              text="DOUGHBOYRAMBO"
              as="h1"
              className="font-display text-[clamp(1.5rem,5.5vw,4.25rem)] font-extrabold leading-[0.98] tracking-tight text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left Bio, CTAs & Featured Player Column */}
            <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <p
                  data-hero-fade
                  className="max-w-xl text-sm sm:text-base leading-relaxed text-[#C7BFE0]"
                >
                  Vocalist and songwriter from {ARTIST_PROFILE.locationFull}. Verified on
                  BandLab as {ARTIST_PROFILE.bandlabHandle} with{' '}
                  <span className="font-mono tabular-nums text-white">
                    {ARTIST_PROFILE.totalPlays}
                  </span>{' '}
                  total plays across{' '}
                  <span className="font-mono tabular-nums text-white">
                    {ARTIST_PROFILE.totalTracks}
                  </span>{' '}
                  tracks.
                </p>

                <div data-hero-fade className="flex flex-wrap items-center gap-3">
                  <a
                    href={ARTIST_PROFILE.bandlabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#A078FF] px-5 py-2.5 font-display text-xs font-semibold tracking-wider text-[#0B0910] whitespace-nowrap transition-all duration-150 hover:bg-[#b597ff] hover:-translate-y-0.5"
                  >
                    Listen on BandLab
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#A078FF]/35 bg-[#13101C] px-5 py-2.5 font-display text-xs font-semibold tracking-wider text-white whitespace-nowrap transition-all duration-150 hover:border-[#FB4D9A] hover:text-[#FB4D9A] hover:-translate-y-0.5"
                  >
                    Spotify
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Hero Featured Player: How im coming (Studio Mix) */}
              <div
                data-hero-fade
                className="rounded-2xl border border-[#A078FF]/22 bg-[#13101C] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs text-[#FB4D9A]">
                      Featured Track
                    </p>
                    <h2 className="font-display text-base sm:text-lg font-bold text-white">
                      {FEATURED_TRACK.title}
                    </h2>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-[#C7BFE0]">
                    {FEATURED_TRACK.plays} · {FEATURED_TRACK.duration} · {FEATURED_TRACK.reactions}
                  </p>
                </div>

                {FEATURED_TRACK.revId && (
                  <BandLabPlayer
                    playerKey="home-hero-featured"
                    embedType="track"
                    embedId={FEATURED_TRACK.revId}
                    title={FEATURED_TRACK.title}
                  />
                )}
              </div>
            </div>

            {/* Right Real Artist Photo Column with GSAP Parallax */}
            <div className="lg:col-span-5 flex">
              <div
                ref={heroPhotoRef}
                className="relative w-full min-h-[340px] sm:min-h-[400px] lg:min-h-full overflow-hidden rounded-2xl border border-[#A078FF]/22 bg-[#13101C]"
              >
                {!heroImgFailed ? (
                  <img
                    src={ARTIST_IMAGES.profile}
                    alt="DoughBoyRambo official artist portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <img
                    src={ARTIST_IMAGES.banner}
                    alt="DoughBoyRambo official artist banner"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0910] via-[#0B0910]/65 to-transparent p-5 sm:p-6">
                  <p className="font-display text-sm font-semibold text-white">
                    {ARTIST_PROFILE.name}
                  </p>
                  <p className="font-mono text-xs text-[#C7BFE0]">
                    {ARTIST_PROFILE.bandlabHandle} · Verified on BandLab · {ARTIST_PROFILE.locationCityStateCountry}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Strip + Marquee */}
      <section data-reveal className="bg-[#0B0910] py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">
                {ARTIST_PROFILE.followers}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#C7BFE0]">
                BandLab followers
              </p>
            </div>
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#A078FF]">
                {ARTIST_PROFILE.totalPlays}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#C7BFE0]">
                BandLab plays
              </p>
            </div>
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">
                {ARTIST_PROFILE.totalTracks}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#C7BFE0]">
                Tracks in catalog
              </p>
            </div>
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#FB4D9A]">
                {ARTIST_PROFILE.totalReleases}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#C7BFE0]">
                Official releases
              </p>
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip
        items={[
          'DOUGHBOYRAMBO',
          'DECATUR, GA 30030',
          'TRAP · HIP HOP · PUNK · POP',
          '@DAREALGLORYBOY',
          'DARK SOVEREIGN EP (VOL 1)',
          'GENESIS EP',
        ]}
      />

      {/* 3. Top Tracks (4 inline single player cards — embed on top, info below) */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[#A078FF]">Selected Singles</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Top Tracks
              </h2>
            </div>
            <Link
              to="/music"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C7BFE0] hover:text-white transition-colors whitespace-nowrap"
            >
              View all 18 tracks
              <ArrowUpRight className="h-4 w-4 text-[#FB4D9A]" aria-hidden="true" />
            </Link>
          </div>

          <div
            data-stagger-grid
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {TOP_FOUR_TRACKS.map((track) => (
              <article
                key={track.id}
                data-stagger-item
                className="flex flex-col gap-4 rounded-2xl border border-[#A078FF]/18 bg-[#13101C] p-4 sm:p-5 transition-colors duration-200 hover:border-[#A078FF]/45"
              >
                {track.revId && (
                  <BandLabPlayer
                    playerKey={`home-top-${track.id}`}
                    embedType="track"
                    embedId={track.revId}
                    title={track.title}
                  />
                )}

                <div className="space-y-1">
                  <h3 className="font-display text-base font-semibold text-white">
                    {track.title}
                  </h3>
                  <p className="font-mono text-xs tabular-nums text-[#C7BFE0]">
                    {track.duration}
                    {track.plays ? ` · ${track.plays}` : ''}
                    {track.reactions ? ` · ${track.reactions}` : ''}
                  </p>
                  {track.released && (
                    <p className="font-mono text-xs text-[#9289AE]">
                      Released {track.released}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Latest Release Spotlight: Dark Sovereign Ep (Vol 1) */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[#FB4D9A]">
                Latest Release · {latestRelease.type} · {latestRelease.trackCount} tracks · {latestRelease.releaseDate}
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {latestRelease.title}
              </h2>
            </div>
            <Link
              to="/music#dark-sovereign"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C7BFE0] hover:text-white transition-colors whitespace-nowrap"
            >
              Open full discography
              <ArrowUpRight className="h-4 w-4 text-[#A078FF]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <BandLabPlayer
                playerKey="home-latest-collection"
                embedType="collection"
                embedId={latestRelease.collectionId}
                title={latestRelease.title}
              />
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <h3 className="font-display text-sm font-semibold text-white">
                Album Tracklist ({latestRelease.trackCount} Tracks)
              </h3>
              <ol className="mt-4 divide-y divide-white/8">
                {latestRelease.tracks.map((entry) => (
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

      {/* 5. About Teaser */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#A078FF]/18 bg-[#13101C]">
              <img
                src={ARTIST_IMAGES.banner}
                alt="DoughBoyRambo studio background banner"
                referrerPolicy="no-referrer"
                className="h-64 lg:h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6 rounded-2xl border border-[#A078FF]/18 bg-[#13101C] p-6 sm:p-8">
              <div className="space-y-4">
                <p className="font-mono text-xs text-[#A078FF]">
                  In His Own Words · {ARTIST_PROFILE.locationCityStateCountry}
                </p>
                <blockquote className="font-display text-lg sm:text-2xl font-semibold leading-snug text-white">
                  “{ARTIST_PROFILE.quote}”
                </blockquote>
                <p className="text-sm leading-relaxed text-[#C7BFE0]">
                  On BandLab since {ARTIST_PROFILE.joinedBandLab}. Vocalist &amp; Songwriter
                  blending {ARTIST_PROFILE.genres.join(', ')}.
                </p>
              </div>

              <div className="space-y-3 border-t border-white/8 pt-5">
                <p className="font-mono text-xs text-[#9289AE]">Musical Influences</p>
                <p className="text-sm leading-relaxed text-[#C7BFE0]">
                  {ARTIST_PROFILE.influences.join(' · ')}
                </p>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#A078FF]/35 bg-[#1A1527] px-5 py-2.5 font-display text-xs font-semibold tracking-wider text-white transition-all duration-150 hover:border-[#A078FF] hover:-translate-y-0.5"
                  >
                    Read Full Artist Profile
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Booking Call-to-Action */}
      <section data-reveal className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-2xl border border-[#FB4D9A]/30 bg-[#13101C] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs text-[#FB4D9A]">
                Bookings &amp; Collaborations
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Connect with DoughBoyRambo
              </h2>
              <p className="text-sm sm:text-base text-[#C7BFE0]">
                Reach out directly on BandLab ({ARTIST_PROFILE.bandlabHandle}) or explore all
                seven verified streaming and social platforms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/connect#booking"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FB4D9A] px-6 py-3 font-display text-xs font-semibold tracking-wider text-white whitespace-nowrap transition-all duration-150 hover:bg-[#FB4D9A]/90 hover:-translate-y-0.5"
              >
                BOOKING INQUIRY
              </Link>
              <div className="flex items-center gap-2">
                {VERIFIED_SOCIALS.slice(0, 4).map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#A078FF]/25 bg-[#1A1527] text-[#C7BFE0] transition-colors hover:border-[#A078FF] hover:text-white"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
