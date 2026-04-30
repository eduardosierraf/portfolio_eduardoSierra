import { useState, useLayoutEffect } from 'react';

export function useInview(ref, opts = {}) {
  const [inview, setInview] = useState(false);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < vh && r.bottom > 0) {
      requestAnimationFrame(() => requestAnimationFrame(() => setInview(true)));
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInview(true); io.disconnect(); }
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px', ...opts });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return inview;
}
