import React, { useRef, useState } from 'react';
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

const HONEST_BOOKING_NOTE =
  'No booking email is published — this form is not connected to an inbox yet. For now, the fastest way to reach DoughBoyRambo is a DM on BandLab @darealgloryboy.';

export const ConnectPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState('Live Performance');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [avatarFailed, setAvatarFailed] = useState(false);

  usePageMeta({
    title: 'Connect — DoughBoyRambo | Booking & Official Social Links',
    description:
      'Connect with DoughBoyRambo (@darealgloryboy) from Decatur, GA. Reach out via BandLab DM and access official verified links across Instagram, YouTube, Spotify, Apple Music, UnitedMasters, and Airbit.',
  });

  usePageGsap({
    containerRef: pageRef,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setValidationError('Please enter your name, email, and message.');
      setSubmittedNotice(false);
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setValidationError('Please enter a valid email address.');
      setSubmittedNotice(false);
      return;
    }

    setValidationError('');
    setSubmittedNotice(true);
  };

  return (
    <div ref={pageRef} className="overflow-x-hidden">
      {/* 1. Header 'CONNECT' */}
      <section className="border-b border-[#A078FF]/18 bg-[#0B0910] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p data-hero-fade className="font-mono text-xs sm:text-sm text-[#A078FF]">
            {ARTIST_PROFILE.bandlabHandle} · {ARTIST_PROFILE.locationFull}
          </p>
          <SplitHeadline
            text="CONNECT"
            as="h1"
            className="mt-3 font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-none tracking-tight text-white"
          />
          <p data-hero-fade className="mt-4 max-w-2xl text-sm sm:text-base text-[#C7BFE0]">
            Direct channels for DoughBoyRambo. Reach out via BandLab DM or follow every verified
            official platform below.
          </p>
        </div>
      </section>

      {/* 2. Booking Inquiry Form + 3. Follow on BandLab Card */}
      <section id="booking" data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Booking Inquiry Form */}
            <div className="lg:col-span-7 rounded-2xl border border-[#A078FF]/20 bg-[#13101C] p-6 sm:p-8">
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#FB4D9A]">Booking Inquiry</p>
                <h2 className="font-display text-2xl font-bold text-white">
                  Book DoughBoyRambo
                </h2>
              </div>

              {/* Prominent Honest Note */}
              <div
                role="note"
                className="mt-5 rounded-xl border border-[#FB4D9A]/40 bg-[#1A1527] p-4 space-y-3"
              >
                <p className="text-sm leading-relaxed text-white">
                  {HONEST_BOOKING_NOTE}
                </p>
                <a
                  href={ARTIST_PROFILE.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FB4D9A] hover:underline"
                >
                  Message @darealgloryboy on BandLab
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#C7BFE0] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full min-h-[44px] rounded-lg border border-[#A078FF]/25 bg-[#0B0910] px-3.5 py-2.5 text-sm text-white placeholder-[#9289AE] focus:border-[#A078FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-medium text-[#C7BFE0] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full min-h-[44px] rounded-lg border border-[#A078FF]/25 bg-[#0B0910] px-3.5 py-2.5 text-sm text-white placeholder-[#9289AE] focus:border-[#A078FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-event-type"
                      className="block text-xs font-medium text-[#C7BFE0] mb-1.5"
                    >
                      Event Type
                    </label>
                    <select
                      id="booking-event-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-[#A078FF]/25 bg-[#0B0910] px-3.5 py-2.5 text-sm text-white focus:border-[#A078FF] focus:outline-none"
                    >
                      <option value="Live Performance">Live Performance</option>
                      <option value="Feature / Verse">Feature / Verse</option>
                      <option value="Studio Session">Studio Session</option>
                      <option value="Media / Press">Media / Press</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#C7BFE0] mb-1.5"
                    >
                      Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-[#A078FF]/25 bg-[#0B0910] px-3.5 py-2.5 text-sm text-white focus:border-[#A078FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-medium text-[#C7BFE0] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share event or collaboration details..."
                    required
                    className="w-full rounded-lg border border-[#A078FF]/25 bg-[#0B0910] px-3.5 py-2.5 text-sm text-white placeholder-[#9289AE] focus:border-[#A078FF] focus:outline-none"
                  />
                </div>

                {validationError && (
                  <p role="alert" className="text-xs font-medium text-[#FB4D9A]">
                    {validationError}
                  </p>
                )}

                {submittedNotice && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#A078FF]/45 bg-[#1A1527] p-4 space-y-2"
                  >
                    <p className="text-sm font-medium text-white">
                      {HONEST_BOOKING_NOTE}
                    </p>
                    <a
                      href={ARTIST_PROFILE.bandlabUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A078FF] hover:underline"
                    >
                      Open bandlab.com/darealgloryboy
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FB4D9A] px-6 py-2.5 font-display text-xs font-semibold tracking-wider text-white transition-all duration-150 hover:bg-[#FB4D9A]/90 hover:-translate-y-0.5"
                >
                  SUBMIT INQUIRY
                </button>
              </form>
            </div>

            {/* 3. Follow on BandLab Card */}
            <div className="lg:col-span-5 rounded-2xl border border-[#A078FF]/25 bg-[#13101C] p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#A078FF]/30 bg-[#1A1527]">
                  {!avatarFailed ? (
                    <img
                      src={ARTIST_IMAGES.profile}
                      alt="DoughBoyRambo on BandLab"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={ARTIST_IMAGES.banner}
                      alt="DoughBoyRambo BandLab banner"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#A078FF]">
                    Verified on BandLab
                  </p>
                  <h2 className="font-display text-xl font-bold text-white truncate">
                    {ARTIST_PROFILE.bandlabHandle}
                  </h2>
                  <p className="font-mono text-xs text-[#C7BFE0]">
                    bandlab.com/darealgloryboy
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-4">
                <div>
                  <p className="font-mono text-lg font-semibold tabular-nums text-white">
                    {ARTIST_PROFILE.followers}
                  </p>
                  <p className="text-xs text-[#9289AE]">Followers</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold tabular-nums text-white">
                    {ARTIST_PROFILE.following}
                  </p>
                  <p className="text-xs text-[#9289AE]">Following</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold tabular-nums text-[#A078FF]">
                    {ARTIST_PROFILE.totalPlays}
                  </p>
                  <p className="text-xs text-[#9289AE]">Total plays</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#C7BFE0]">
                Active since {ARTIST_PROFILE.joinedBandLab}. Follow {ARTIST_PROFILE.bandlabHandle} on
                BandLab to send direct messages and hear every release first.
              </p>

              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#A078FF] px-5 py-3 font-display text-xs font-semibold tracking-wider text-[#0B0910] transition-all duration-150 hover:bg-[#b597ff] hover:-translate-y-0.5"
              >
                FOLLOW ON BANDLAB
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Social Links Grid (7 verified links only) */}
      <section data-reveal className="border-b border-[#A078FF]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs text-[#A078FF]">Official Accounts</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Verified Links
            </h2>
          </div>

          <div
            data-stagger-grid
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {VERIFIED_SOCIALS.map((social) => (
              <a
                key={social.id}
                data-stagger-item
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#A078FF]/18 bg-[#13101C] p-5 transition-all duration-150 hover:border-[#FB4D9A] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1A1527] text-white">
                    <SocialIcon id={social.id} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold text-white">
                      {social.name}
                    </h3>
                    <p className="truncate font-mono text-xs text-[#C7BFE0]">
                      {social.handleOrLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A078FF]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Verified-Facts Strip */}
      <section data-reveal className="py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#A078FF]/18 bg-[#13101C] px-5 py-4">
            <p className="font-mono text-xs leading-relaxed text-[#C7BFE0]">
              Verified Facts · {ARTIST_PROFILE.name} · BandLab {ARTIST_PROFILE.bandlabHandle} ·{' '}
              {ARTIST_PROFILE.locationFull} · On BandLab since {ARTIST_PROFILE.joinedBandLab} ·{' '}
              {ARTIST_PROFILE.followers} followers · {ARTIST_PROFILE.totalPlays} plays ·{' '}
              {ARTIST_PROFILE.totalTracks} tracks · {ARTIST_PROFILE.totalReleases} releases ·{' '}
              {ARTIST_PROFILE.spotifyMonthlyListeners} Spotify monthly listener
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
