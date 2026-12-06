import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  ARTIST_IMAGES,
  ARTIST_PROFILE,
  VERIFIED_SOCIALS,
} from '../data/artistData';
import { SplitHeadline } from '../components/SplitHeadline';
import { SocialIcon } from '../components/SocialIcons';
import { usePageMeta } from '../utils/usePageMeta';
import { usePageGsap } from '../utils/useGsapReveal';

export const AboutPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  usePageMeta({
    title: 'About — DoughBoyRambo | Decatur, GA Vocalist & Songwriter',
    description:
      'Verified artist profile for DoughBoyRambo (@darealgloryboy) from Decatur, GA 30030, USA. Genres: Pop, Hip Hop, Trap, Punk. Musical influences and release timeline.',
  });

  usePageGsap({
    containerRef: pageRef,
    parallaxRef: portraitRef,
  });

  return (
    <div ref={pageRef} className="overflow-x-hidden">
      {/* 1. Header with Big Portrait */}
      <section className="border-b border-[#A078FF]/18 bg-[#0B0910] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7 min-w-0 flex flex-col justify-center space-y-5">
              <p data-hero-fade className="font-mono text-xs sm:text-sm text-[#A078FF]">
                Verified on BandLab · {ARTIST_PROFILE.bandlabHandle} · {ARTIST_PROFILE.locationFull}
              </p>
              <SplitHeadline
                text="ABOUT DOUGHBOYRAMBO"
                as="h1"
                className="font-display text-[clamp(1.5rem,3.3vw,3.1rem)] font-extrabold leading-[1.04] tracking-tight text-white"
              />
              <p
                data-hero-fade
                className="max-w-xl text-sm sm:text-base leading-relaxed text-[#C7BFE0]"
              >
                {ARTIST_PROFILE.talents.join(' and ')} representing{' '}
                {ARTIST_PROFILE.locationCityStateCountry}. Active on BandLab since{' '}
                {ARTIST_PROFILE.joinedBandLab}, building a catalog spanning{' '}
                {ARTIST_PROFILE.genres.join(', ')}.
              </p>
              <div data-hero-fade className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/music"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#A078FF] px-5 py-2.5 font-display text-xs font-semibold tracking-wider text-[#0B0910] whitespace-nowrap transition-all duration-150 hover:bg-[#b597ff] hover:-translate-y-0.5"
                >
                  EXPLORE DISCOGRAPHY
                </Link>
                <a
                  href={ARTIST_PROFILE.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#A078FF]/35 bg-[#13101C] px-5 py-2.5 font-display text-xs font-semibold tracking-wider text-white whitespace-nowrap transition-all duration-150 hover:border-[#FB4D9A] hover:-translate-y-0.5"
                >
                  BandLab Profile
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div
                ref={portraitRef}
                className="w-full min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-2xl border border-[#A078FF]/22 bg-[#13101C]"
              >
                {!portraitFailed ? (
                  <img
                    src={ARTIST_IMAGES.profile}
                    alt="DoughBoyRambo portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={ARTIST_IMAGES.banner}
                    alt="DoughBoyRambo banner"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bio */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#FB4D9A]">Artist Profile</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                Decatur Roots
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base leading-relaxed text-[#C7BFE0]">
                DoughBoyRambo is an independent vocalist and songwriter based in Decatur, Georgia
                (30030, USA). Since joining BandLab on {ARTIST_PROFILE.joinedBandLab} under{' '}
                {ARTIST_PROFILE.bandlabHandle}, he has released {ARTIST_PROFILE.totalTracks}{' '}
                tracks across two projects — <span className="text-white">Genesis EP</span> and{' '}
                <span className="text-white">Dark Sovereign Ep (Vol 1)</span> — accumulating{' '}
                <span className="font-mono tabular-nums text-white">
                  {ARTIST_PROFILE.totalPlays}
                </span>{' '}
                plays on BandLab.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-white/10 pt-6">
                <div>
                  <p className="font-mono text-xs text-[#9289AE]">Talents</p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    {ARTIST_PROFILE.talents.join(' · ')}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#9289AE]">Genres</p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    {ARTIST_PROFILE.genres.join(' · ')}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#9289AE]">Location</p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    {ARTIST_PROFILE.locationFull}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. His Own Words Quote */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#A078FF]/22 bg-[#13101C] p-6 sm:p-10">
            <p className="font-mono text-xs text-[#A078FF]">
              His Own Words · {ARTIST_PROFILE.name}
            </p>
            <blockquote className="mt-4 font-display text-xl sm:text-3xl font-bold leading-snug text-white">
              “{ARTIST_PROFILE.quote}”
            </blockquote>
            <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
              <img
                src={ARTIST_IMAGES.banner}
                alt="DoughBoyRambo BandLab profile banner"
                referrerPolicy="no-referrer"
                className="h-44 sm:h-56 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Influences Grid (9 Artists) */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs text-[#FB4D9A]">Sonic DNA · 9 Artists</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Musical Influences
            </h2>
          </div>

          <div
            data-stagger-grid
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {ARTIST_PROFILE.influences.map((artist, index) => (
              <div
                key={artist}
                data-stagger-item
                className="flex items-baseline justify-between gap-4 rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5 transition-colors hover:border-[#A078FF]/50"
              >
                <span className="font-display text-base font-semibold text-white">
                  {artist}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#9289AE] shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Release Timeline */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs text-[#A078FF]">Chronology</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Release Timeline
            </h2>
          </div>

          <div data-stagger-grid className="space-y-4">
            {ARTIST_PROFILE.timeline.map((item) => (
              <div
                key={`${item.date}-${item.title}`}
                data-stagger-item
                className="grid grid-cols-1 gap-2 rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <p className="font-mono text-xs sm:text-sm tabular-nums text-[#FB4D9A] sm:col-span-3">
                  {item.date}
                </p>
                <div className="sm:col-span-9 space-y-1">
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#C7BFE0]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Stats + Follow Links */}
      <section data-reveal className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-10">
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl font-semibold tabular-nums text-white">
                {ARTIST_PROFILE.followers}
              </p>
              <p className="mt-1 text-xs text-[#C7BFE0]">BandLab followers</p>
            </div>
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl font-semibold tabular-nums text-white">
                {ARTIST_PROFILE.following}
              </p>
              <p className="mt-1 text-xs text-[#C7BFE0]">BandLab following</p>
            </div>
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#A078FF]">
                {ARTIST_PROFILE.totalPlays}
              </p>
              <p className="mt-1 text-xs text-[#C7BFE0]">Total BandLab plays</p>
            </div>
            <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5">
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#FB4D9A]">
                {ARTIST_PROFILE.spotifyMonthlyListeners}
              </p>
              <p className="mt-1 text-xs text-[#C7BFE0]">Spotify monthly listener</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#A078FF]/20 bg-[#13101C] p-6">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Follow DoughBoyRambo
              </h3>
              <p className="text-sm text-[#C7BFE0]">
                All 7 official verified platforms.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {VERIFIED_SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} — ${social.handleOrLabel}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#A078FF]/25 bg-[#1A1527] px-3.5 py-2 text-xs font-medium text-[#C7BFE0] transition-colors hover:border-[#A078FF] hover:text-white"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
