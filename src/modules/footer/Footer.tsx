'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/store/store';
import { useTranslations } from '@/i18n/i18n';
import { OppiaLogo } from '@/components/icons/oppia/OppiaLogo';
import { SOCIAL_LINKS } from '@/constants/socialLinks';

const linkClass = 'text-[15px] text-[#e4e4e7] transition-colors hover:text-[#9cd8ff]';
const mutedLinkClass = 'text-[15px] text-[#a1a1aa] transition-colors hover:text-[#9cd8ff]';
const headingClass = 'font-mono text-xs uppercase text-[#a1a1aa]';

export function Footer() {
  const locale = useAppStore((state) => state.locale);
  const { t } = useTranslations(locale);

  const columns = [
    {
      title: t('footer.services.title'),
      links: [
        { label: t('services.items.build.title'), href: '/#services' },
        { label: t('services.items.automate.title'), href: '/#services' },
        { label: t('services.items.security.title'), href: '/#services' },
        { label: t('services.items.consulting.title'), href: '/#services' },
      ],
    },
    {
      title: t('footer.company.title'),
      links: [
        { label: t('footer.company.whoAreWe'), href: '/#who-are-we' },
        { label: t('footer.company.projects'), href: '/#products' },
        { label: t('footer.company.team'), href: '/#team' },
        { label: t('footer.company.faq'), href: '/#faq' },
      ],
    },
    {
      title: t('footer.socials.title'),
      external: true,
      links: [
        { label: t('footer.socials.instagram'), href: SOCIAL_LINKS.INSTAGRAM },
        { label: t('footer.socials.twitter'), href: SOCIAL_LINKS.TWITTER },
        { label: t('footer.socials.linkedin'), href: SOCIAL_LINKS.LINKEDIN },
        { label: t('footer.socials.github'), href: SOCIAL_LINKS.GITHUB },
        { label: t('footer.socials.discord'), href: SOCIAL_LINKS.DISCORD },
      ],
    },
  ];

  return (
    <footer className="landing-v4 relative overflow-hidden bg-black px-6 pt-[72px] text-white">
      {/* Brand waves, same placement as the current footer */}
      <div className="absolute bottom-0 left-0 z-0 -translate-x-32 translate-y-12 max-md:-translate-x-40 max-md:translate-y-16">
        <Image
          src="/visuals/footer/left-wave.svg"
          alt=""
          width={1100}
          height={500}
          className="h-[500px] w-[1100px] opacity-80 max-md:h-[420px] max-md:w-[920px]"
          aria-hidden="true"
        />
      </div>
      <div className="absolute right-0 top-0 z-0 -translate-y-4 translate-x-24 max-md:-translate-y-8 max-md:translate-x-32">
        <Image
          src="/visuals/footer/top-right-wave.svg"
          alt=""
          width={950}
          height={650}
          className="h-[650px] w-[950px] opacity-80 max-md:h-[560px] max-md:w-[820px]"
          aria-hidden="true"
        />
      </div>
      <div className="absolute bottom-0 right-0 z-0 translate-x-32 translate-y-12 max-md:translate-x-40 max-md:translate-y-16">
        <Image
          src="/visuals/footer/down-right-wave.svg"
          alt=""
          width={900}
          height={500}
          className="h-[500px] w-[900px] opacity-80 max-md:h-[420px] max-md:w-[760px]"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="flex max-w-[320px] flex-col gap-[18px]">
            <Link href="/" className="inline-flex">
              <OppiaLogo width={102} height={32} className="h-8 w-auto" />
            </Link>
            <p className="m-0 text-[15px] leading-relaxed text-[#a1a1aa]">{t('footer.description')}</p>
            <a href="mailto:team@oppialabs.com" className="text-[15px] text-white hover:text-[#9cd8ff]">
              team@oppialabs.com
            </a>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-[72px]">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
                <span className={headingClass}>{col.title}</span>
                {col.links.map((link) =>
                  col.external ? (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.label} href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  )
                )}
              </nav>
            ))}
            <nav aria-label={t('footer.projects.title')} className="flex flex-col gap-3">
              <span className={headingClass}>{t('footer.projects.title')}</span>
              <Link href="/projects/neko" className={linkClass}>
                Neko
              </Link>
              <span className={mutedLinkClass}>Geko · {t('products.comingSoonCta')}</span>
              <span className={mutedLinkClass}>Deko · {t('products.comingSoonCta')}</span>
            </nav>
          </div>
        </div>

        <div aria-hidden="true" className="mt-10 flex h-[120px] items-end justify-center overflow-hidden sm:h-[200px] lg:h-[300px]">
          <span
            className="block whitespace-nowrap text-[128px] leading-none tracking-[-0.045em] text-white sm:text-[250px] lg:text-[380px]"
            style={{ transform: 'translateY(23%)' }}
          >
            <b>oppia.</b>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pb-8 pt-[22px] text-sm text-[#d4d4d8]">
          <span>{t('footer.copyright')}</span>
          <Link href="/privacy" className="text-[#d4d4d8] transition-colors hover:text-[#9cd8ff]">
            {t('footer.privacy')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
