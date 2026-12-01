/**
 * Scroll reveal using CSS scroll-driven animations (no JavaScript).
 * Content is always rendered visible; browsers that support `animation-timeline`
 * add a subtle fade-up as it enters the viewport.
 */
export default function Reveal({ children, className = '', as: Tag = 'div', delay, ...rest }) {
  return (
    <Tag className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
