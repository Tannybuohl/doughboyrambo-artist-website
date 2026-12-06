import React from 'react';
import type { SocialLink } from '../data/artistData';

interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ id, className = 'w-5 h-5' }) => {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.2" y="5" width="19.6" height="14" rx="4" />
          <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M7.5 9.6c3.2-.9 6.6-.6 9.3.8" />
          <path d="M8.3 12.6c2.6-.7 5.4-.4 7.6.7" />
          <path d="M9.1 15.4c1.9-.5 4-.3 5.7.5" />
        </svg>
      );
    case 'appleMusic':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M9 17.5V6.8l9-1.8v10.7" />
          <circle cx="6.8" cy="17.8" r="2.2" />
          <circle cx="15.8" cy="16" r="2.2" />
        </svg>
      );
    case 'bandlab':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M6 17.5V6.5h4.2a2.8 2.8 0 0 1 0 5.5H6" />
          <path d="M6 12h4.6a2.8 2.8 0 0 1 0 5.5H6" />
          <path d="M16.5 6.5v11h4" />
        </svg>
      );
    case 'unitedmasters':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4.5 6.5v7a3.5 3.5 0 0 0 7 0v-7" />
          <path d="M13 17.5v-11l3.2 5.2L19.5 6.5v11" />
        </svg>
      );
    case 'airbit':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <polygon points="12,3.5 20.5,19 3.5,19" />
          <path d="M8.5 14.5h7" />
        </svg>
      );
  }
};
