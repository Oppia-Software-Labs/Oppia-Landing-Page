'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/store';
import type { Locale } from '@/i18n/i18n';
import { Navbar } from '@/components/ui/navbar/Navbar';
import { Footer } from '@/modules/footer/Footer';
import { PRIVACY_CONTENT, type PrivacyBlock } from './content';
import { PrivacyIndex } from './PrivacyIndex';

function Block({ block }: { block: PrivacyBlock }) {
  if (block.type === 'text') {
    return <p className="m-0 text-[17px] leading-[1.7] text-[#b4b4bb]">{block.content}</p>;
  }

  if (block.type === 'cards') {
    return (
      <div className="grid gap-3 py-2 sm:grid-cols-2">
        {block.items.map((item) => (
          <div key={item.title} className="flex flex-col gap-2.5 rounded-[20px] bg-[#111113] px-7 pb-[30px] pt-[26px]">
            <h3 className="m-0 text-xl font-medium tracking-[-0.01em] text-white">{item.title}</h3>
            <p className="m-0 text-[15px] leading-relaxed text-[#b4b4bb]">{item.text}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={block.heads.join(', ')}>
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr>
            {block.heads.map((head) => (
              <th key={head} scope="col" className="border-b border-[#3f3f46] pb-3.5 pr-5 text-[13px] font-medium text-[#8b8b94]">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`border-b border-[#1f1f23] py-[18px] pr-5 align-top text-[15px] leading-[1.55] ${
                    c === 0 ? 'font-medium text-white' : 'text-[#b4b4bb]'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PrivacyPage() {
  const locale = useAppStore((state) => state.locale);
  const content = PRIVACY_CONTENT[locale];

  // Same as the project pages: pick up the saved language when the page is opened directly.
  useEffect(() => {
    const saved = localStorage.getItem('oppia-locale') as Locale | null;
    if (saved === 'es' || saved === 'en') useAppStore.getState().setLocale(saved);
  }, []);

  return (
    <div className="relative isolate overflow-x-clip bg-black text-white" lang={locale}>
      <Navbar />
      <Image
        src="/visuals/footer/top-right-wave.svg"
        alt=""
        aria-hidden="true"
        width={1000}
        height={728}
        priority
        className="pointer-events-none absolute -right-40 -top-10 -z-10 h-[728px] w-[1000px] max-w-none opacity-80"
      />

      <main className="mx-auto max-w-[1228px] px-6 pb-[120px] pt-[170px] sm:pt-[202px]">
        <header className="flex flex-col gap-[22px]">
          <h1 className="m-0 text-[clamp(40px,5.4vw,76px)] font-normal leading-[1.05] tracking-[-0.03em]">
            {content.title}
          </h1>
          <p className="m-0 max-w-[520px] text-lg leading-relaxed text-[#d4d4d8]">{content.intro}</p>
          <p className="m-0 text-sm text-[#a1a1aa]">
            {content.updatedLabel} {content.updated}
          </p>
        </header>

        <section
          aria-labelledby="privacy-summary"
          className="relative isolate mt-[72px] overflow-hidden rounded-[28px] p-7 sm:p-14"
          style={{ background: 'linear-gradient(180deg, #03a7ff 0%, #0064d6 45%, #00398f 100%)' }}
        >
          <Image
            src="/visuals/cta/right-wave.svg"
            alt=""
            aria-hidden="true"
            width={906}
            height={478}
            className="pointer-events-none absolute -right-[120px] top-0 -z-10 h-[478px] w-[906px] max-w-none"
          />
          <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-0">
            <h2 id="privacy-summary" className="m-0 text-[44px] font-normal leading-[1.04] tracking-[-0.03em]">
              {content.summaryTitle[0]}
              <br />
              {content.summaryTitle[1]}
            </h2>
            <dl className="m-0 grid gap-x-14 gap-y-9 pt-1.5 sm:grid-cols-2">
              {content.summary.map((item) => (
                <div key={item.title} className="flex flex-col gap-2">
                  <dt className="text-xl font-medium tracking-[-0.01em]">{item.title}</dt>
                  <dd className="m-0 text-pretty text-base leading-[1.55]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="mt-24 grid items-start lg:grid-cols-[250px_minmax(0,1fr)]">
          <PrivacyIndex label={content.indexLabel} items={content.sections} />
          <div className="flex min-w-0 flex-col gap-[88px] lg:border-l lg:border-[#2f2f35] lg:pl-14">
            {content.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="flex max-w-[800px] scroll-mt-[120px] flex-col gap-5"
              >
                <h2
                  id={`${section.id}-title`}
                  className="m-0 text-[32px] font-normal leading-[1.15] tracking-[-0.02em]"
                >
                  {section.title}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
