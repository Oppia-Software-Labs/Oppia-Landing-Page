'use client';

import { useEffect, useRef, useState } from 'react';

interface PrivacyIndexProps {
  label: string;
  items: { id: string; title: string }[];
}

/** Side index: follows the scroll and marks the section being read on the dividing line. */
export function PrivacyIndex({ label, items }: PrivacyIndexProps) {
  const [active, setActive] = useState(0);
  const [mark, setMark] = useState({ top: 0, height: 39 });
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const update = () => {
      let current = 0;
      items.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = i;
      });
      const last = document.getElementById(items[items.length - 1].id);
      if (last && last.getBoundingClientRect().bottom <= window.innerHeight * 0.8) current = items.length - 1;
      setActive(current);
      const li = itemRefs.current[current];
      if (li) {
        setMark((prev) =>
          prev.top === li.offsetTop && prev.height === li.offsetHeight
            ? prev
            : { top: li.offsetTop, height: li.offsetHeight }
        );
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  return (
    <nav aria-label={label} className="relative mb-14 lg:sticky lg:top-[120px] lg:mb-0">
      <span
        aria-hidden="true"
        className="absolute -right-px top-0 hidden w-0.5 bg-[#03a7ff] transition-[transform,height] duration-300 motion-reduce:transition-none lg:block"
        style={{ transform: `translateY(${mark.top}px)`, height: mark.height }}
      />
      <ul className="m-0 flex list-none flex-col p-0">
        {items.map((item, i) => (
          <li
            key={item.id}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
          >
            <a
              href={`#${item.id}`}
              aria-current={i === active ? 'true' : undefined}
              className={`block py-[9px] pr-5 text-[15px] leading-[1.4] transition-colors hover:text-white ${
                i === active ? 'text-[#a1a1aa] lg:font-medium lg:text-white' : 'text-[#a1a1aa]'
              }`}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
