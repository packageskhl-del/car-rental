export default function SectionHeading({ eyebrow, title, text, id, align = 'left', className = '' }) {
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
      {/* No width cap on the heading so it stays on one line on desktop */}
      <h2 id={id} className="title mt-3">
        {title}
      </h2>
      {text && <p className={`lead mt-3 max-w-2xl ${center ? 'mx-auto' : ''}`}>{text}</p>}
    </div>
  );
}
