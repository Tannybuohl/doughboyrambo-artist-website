import React from 'react';

interface SplitHeadlineProps {
  text: string;
  as?: 'h1' | 'h2';
  className?: string;
}

export const SplitHeadline: React.FC<SplitHeadlineProps> = ({
  text,
  as = 'h1',
  className = '',
}) => {
  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-top">
            <span data-hero-word className="inline-block">
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
};
