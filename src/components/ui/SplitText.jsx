import { useRef } from 'react';
import { useInview } from '../../hooks/useInview.js';

export function SplitText({ children, className = '', as = 'span', delay = 0 }) {
  const ref = useRef(null);
  const inview = useInview(ref);
  const Tag = as;
  const words = String(children).split(' ');
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className="split-line">
          <span style={{ transitionDelay: `${delay + i * 0.04}s` }} className={inview ? 'inview-child' : ''}>
            {w}{i < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
      <style>{`.split-line > span { display:inline-block; transform: translateY(110%); transition: transform 1.1s cubic-bezier(0.77, 0, 0.18, 1); }
      ${inview ? `.split-line > span { transform: translateY(0); }` : ''}`}</style>
    </Tag>
  );
}
