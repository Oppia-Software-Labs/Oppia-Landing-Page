'use client';

import { useRef, type ReactNode } from 'react';
import { useInView } from 'framer-motion';

const MARKER =
  'url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20200%2050%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M3%209%20L11%206%20L40%207%20L72%204%20L110%206%20L150%203%20L186%205%20L197%204%20L196%2014%20L198%2027%20L195%2040%20L197%2047%20L160%2045%20L120%2047%20L80%2045%20L40%2047%20L12%2045%20L2%2046%20L4%2033%20L1%2020%20Z%20M6%2042%20L190%2041%20L190%2043%20L6%2044%20Z%22%20fill%3D%22%23e9eef5%22/%3E%3C/svg%3E")';

/**
 * Hand-drawn marker behind a word, used in the section titles of the landing.
 * The marker is drawn from left to right the first time the title is seen, and
 * the word turns dark exactly where the marker has passed.
 */
export function Highlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -5% 0px' });

  return (
    <span
      ref={ref}
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '0 .14em',
        margin: '0 -.04em',
        transform: 'rotate(-1deg)',
      }}
    >
      {children}
      <span
        aria-hidden="true"
        className="marker-draw"
        data-seen={seen}
        style={{
          position: 'absolute',
          inset: 0,
          padding: 'inherit',
          color: '#05070d',
          backgroundImage: MARKER,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {children}
      </span>
    </span>
  );
}
