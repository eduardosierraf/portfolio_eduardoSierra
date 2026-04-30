import { useRef } from 'react';
import { useInview } from '../../hooks/useInview.js';

export function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef(null);
  const inview = useInview(ref);
  return (
    <Tag ref={ref} className={`fade-up ${className} ${inview ? 'inview' : ''}`} style={{ '--d': `${delay}s` }}>
      {children}
    </Tag>
  );
}
