'use client';

import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/store/store';
import { useTranslations } from '@/i18n/i18n';
import { Highlight } from '@/components/ui/Highlight';
import { AutomateVisual, BuildVisual, ConsultingVisual, SecurityVisual } from './ServiceVisuals';

type ServiceId = 'build' | 'automate' | 'security' | 'consulting';

const ORDER: ServiceId[] = ['build', 'automate', 'security', 'consulting'];
const AUTO_ADVANCE_MS = 7000;

const VISUALS: Record<ServiceId, () => React.JSX.Element> = {
  build: BuildVisual,
  automate: AutomateVisual,
  security: SecurityVisual,
  consulting: ConsultingVisual,
};

export function Services() {
  const locale = useAppStore((state) => state.locale);
  const { t } = useTranslations(locale);
  const [selected, setSelected] = useState<ServiceId>('build');
  const idleMs = useRef(0);

  // Rotates through the services until the visitor picks one.
  useEffect(() => {
    const id = window.setInterval(() => {
      idleMs.current += 500;
      if (idleMs.current < AUTO_ADVANCE_MS) return;
      idleMs.current = 0;
      setSelected((cur) => ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]);
    }, 500);
    return () => window.clearInterval(id);
  }, []);

  const pick = (id: ServiceId) => {
    idleMs.current = 0;
    setSelected(id);
  };

  const items = (t(`services.items.${selected}.list`) as unknown as string[]) || [];
  const Visual = VISUALS[selected];

  return (
    <section

      className="landing-v4 relative isolate mx-auto flex max-w-[1180px] flex-col gap-12 px-6 pb-28 pt-24 text-white"
    >
      <img
        src="/visuals/landing/wave-blue-tall.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 hidden lg:block"
        style={{
          left: 'calc(50% - 720px + -140px)',
          top: '140px',
          width: '238px',
          height: '543px',
          opacity: 0.5,
          transform: 'scaleX(-1)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 45%)',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 45%)',
        }}
      />

      <div className="flex flex-col items-center gap-4 text-center">
        <span className="rounded-full bg-[#1c1c1f] px-3.5 py-1.5 text-[13px] font-medium text-[#d4d4d8]">
          {t('services.badge')}
        </span>
        <h2 className="m-0 text-[clamp(30px,4vw,46px)] font-normal leading-[1.1] tracking-[-0.02em]">
          {t('services.titleStart')} <Highlight>{t('services.titleHighlight')}</Highlight>
        </h2>
        <p className="m-0 max-w-[460px] text-base leading-relaxed text-[#a1a1aa]">{t('services.description')}</p>
      </div>

      <div className="flex flex-wrap gap-6">
        <div
          role="tablist"
          aria-label={t('services.badge')}
          className="flex max-w-[380px] flex-[1_1_300px] flex-col border-t border-[#27272a] max-lg:max-w-none"
        >
          {ORDER.map((id, i) => {
            const on = id === selected;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={on}
                onClick={() => pick(id)}
                className="flex min-h-11 w-full items-center gap-4 border-0 px-5 py-[22px] text-white"
                style={
                  on
                    ? { background: '#141416', borderRadius: 16, borderBottom: '1px solid transparent' }
                    : { background: 'transparent', borderBottom: '1px solid #27272a' }
                }
              >
                <span className="w-7 font-mono text-[13px]" style={{ color: on ? '#03a7ff' : '#71717a' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex flex-1 flex-col gap-1 text-left">
                  <span className="text-xl font-medium" style={{ color: on ? '#ffffff' : '#d4d4d8' }}>
                    {t(`services.items.${id}.title`)}
                  </span>
                  <span className="text-sm text-[#a1a1aa]">{t(`services.items.${id}.short`)}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="relative w-[3px] self-stretch overflow-hidden rounded-[3px]"
                  style={{ background: on ? 'rgba(3,167,255,.2)' : 'transparent' }}
                >
                  {on && <span key={id} className="tbar absolute inset-0 rounded-[3px] bg-[#03a7ff]" />}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="flex min-w-0 flex-[999_1_640px] flex-wrap overflow-hidden rounded-3xl border border-[#262626] bg-[#0a0a0a] lg:h-[460px]"
        >
          <div key={selected} className="panelin flex flex-[1_1_280px] flex-col justify-between gap-5 p-10 max-sm:p-6">
            <div className="flex flex-col gap-3.5">
              <h3 className="m-0 text-[32px] font-normal tracking-[-0.01em]">{t(`services.items.${selected}.title`)}</h3>
              <p className="m-0 text-base leading-relaxed text-[#a1a1aa]">{t(`services.items.${selected}.description`)}</p>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {items.map((it) => (
                <li key={it} className="flex items-center gap-2.5 text-sm text-[#e4e4e7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#03a7ff]" />
                  {it}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className="self-start rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-black transition-colors hover:bg-[#e4e4e7]"
            >
              {t('services.explore')} {t(`services.items.${selected}.title`)} →
            </a>
          </div>

          <div
            aria-hidden="true"
            className="relative m-3 h-[436px] w-[440px] shrink-0 overflow-hidden rounded-[18px] max-lg:w-full max-lg:flex-[1_1_100%]"
            style={{ background: 'radial-gradient(120% 90% at 30% 15%, #18b4ff 0%, #0575e6 38%, #0a2d6e 72%, #061a4b 100%)' }}
          >
            <img
              src="/visuals/landing/wave-white-top-right.svg"
              alt=""
              className="absolute right-0 top-0"
              style={{ width: 235, height: 486, opacity: 0.8 }}
            />
            <img
              src="/visuals/landing/wave-white-bottom-left.svg"
              alt=""
              className="absolute bottom-0 left-0"
              style={{ width: 414, height: 290, opacity: 0.5 }}
            />
            <svg
              width="100%"
              height="100%"
              className="pointer-events-none absolute inset-0"
              style={{ opacity: 0.18, mixBlendMode: 'overlay' }}
            >
              <filter id="services-grain">
                <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={3} stitchTiles="stitch" />
              </filter>
              <rect width="100%" height="100%" filter="url(#services-grain)" />
            </svg>
            <Visual key={selected} />
          </div>
        </div>
      </div>
    </section>
  );
}
