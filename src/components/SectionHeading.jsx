// SectionHeading — reusable eyebrow + title + subtitle block used above
// most home page sections to keep the visual hierarchy consistent.
export default function SectionHeading({ eyebrow, title, subtitle, center = true, className = '' }) {
  return (
    <div className={`mb-10 ${center ? 'text-center mx-auto max-w-2xl' : ''} ${className}`}>
      {eyebrow && (
        <span className="badge mb-3 bg-accent-50 text-accent-600">{eyebrow}</span>
      )}
      <h2 className="mb-3 text-3xl font-extrabold text-navy-800 text-balance md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-navy-500 text-balance">{subtitle}</p>
      )}
    </div>
  );
}
