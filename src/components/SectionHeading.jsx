import React from 'react';

export default function SectionHeading({ index, eyebrow, title, subtitle, rightElement, centerOnMobile = false }) {
  const hasDot = typeof title === 'string' && title.endsWith('.');
  const displayTitle = hasDot ? title.slice(0, -1) : title;

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-12 border-b border-borderDark/60 pb-5 ${
        centerOnMobile ? 'items-center text-center md:text-left' : ''
      }`}
    >
      <div>
        {(index || eyebrow) && (
          <div className="flex items-center gap-2 mb-2">
            {index && (
              <span className="font-mono text-xs text-crimson tracking-widest font-semibold">
                {index}
              </span>
            )}
            {eyebrow && (
              <span className="font-mono text-xs text-mutedSilver tracking-wider uppercase">
                {index ? `// ${eyebrow}` : eyebrow}
              </span>
            )}
          </div>
        )}
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
          {displayTitle}{hasDot && <span className="text-crimson">.</span>}
        </h2>
        {subtitle && (
          <p className="font-mono text-xs text-mutedSilver tracking-wider uppercase mt-1.5">
            {subtitle}
          </p>
        )}
      </div>

      {rightElement && (
        <div className="md:self-end">
          {rightElement}
        </div>
      )}
    </div>
  );
}
