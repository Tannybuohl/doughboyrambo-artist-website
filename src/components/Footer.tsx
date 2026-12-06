import React from 'react';
import { Link } from 'react-router-dom';
import { ARTIST_PROFILE, VERIFIED_SOCIALS } from '../data/artistData';
import { SocialIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#A078FF]/18 bg-[#0B0910]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start">
          {/* Artist Identity */}
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-block font-display text-base font-bold tracking-tight text-white hover:text-[#A078FF] transition-colors"
            >
              {ARTIST_PROFILE.wordmark}
            </Link>
            <p className="text-sm text-[#C7BFE0]">
              {ARTIST_PROFILE.locationCityStateCountry}
            </p>
            <p className="font-mono text-xs text-[#9289AE]">
              BandLab {ARTIST_PROFILE.bandlabHandle} · Verified on BandLab
            </p>
          </div>

          {/* Site Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              to="/"
              className="text-sm text-[#C7BFE0] hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              to="/music"
              className="text-sm text-[#C7BFE0] hover:text-white transition-colors"
            >
              Music
            </Link>
            <Link
              to="/about"
              className="text-sm text-[#C7BFE0] hover:text-white transition-colors"
            >
              About
            </Link>
            <Link
              to="/connect"
              className="text-sm text-[#C7BFE0] hover:text-white transition-colors"
            >
              Connect
            </Link>
          </nav>

          {/* Verified Social Platforms */}
          <div className="space-y-3 md:text-right">
            <p className="text-xs font-medium text-[#9289AE]">
              Official Platforms
            </p>
            <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
              {VERIFIED_SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} — ${social.handleOrLabel}`}
                  title={`${social.name} (${social.handleOrLabel})`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A078FF]/20 bg-[#13101C] text-[#C7BFE0] transition-all duration-150 hover:border-[#A078FF] hover:text-white hover:-translate-y-0.5"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-[#9289AE] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DoughBoyRambo. All rights reserved.</p>
          <p>Decatur, GA, USA</p>
        </div>
      </div>
    </footer>
  );
};
