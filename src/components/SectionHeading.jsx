import Reveal from './Reveal';

/**
 * SectionHeading — consistent section title with mono number prefix.
 */
export default function SectionHeading({ num, title, subtitle }) {
  return (
    <Reveal>
      <div className="mb-12">
        <span className="section-num block mb-2">{num}</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-balance leading-tight" style={{ color: 'var(--color-text)' }}>
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base max-w-xl" style={{ color: 'var(--color-muted)' }}>
            {subtitle}
          </p>
        )}
        {/* Accent underline */}
        <div className="mt-4 h-0.5 w-16 rounded-full" style={{ background: 'var(--color-accent)' }} />
      </div>
    </Reveal>
  );
}
