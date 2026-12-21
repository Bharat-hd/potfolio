import { useRef } from 'react';

export default function SpotlightCard({ children, className = '', as: Component = 'div', ...props }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card bento-card rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
