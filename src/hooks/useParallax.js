import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useParallax() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // parallax: each section's inner content rises as you scroll into it
    document.querySelectorAll('.parallax-section').forEach(section => {
      const inner = section.querySelector('.parallax-inner');
      if (!inner) return;

      gsap.fromTo(inner,
        { yPercent: 8 },
        {
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );
    });

    // hero title parallax (faster)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      gsap.to(heroTitle, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    // hero bg parallax
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 30,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    // hero portrait float up slower
    const portrait = document.querySelector('.hero-portrait');
    if (portrait) {
      gsap.to(portrait, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }
  }, []);
}
