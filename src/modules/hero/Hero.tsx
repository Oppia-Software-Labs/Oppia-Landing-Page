'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useAppStore } from '@/store/store';
import { useTranslations } from '@/i18n/i18n';
import { LeftWave } from '@/components/visuals/LeftWave';
import { RightWave } from '@/components/visuals/RightWave';
import { DirectionalButton } from '@/components/ui/DirectionalButton';
import { heroVariants } from '@/animations/hero';
import { BOOK_CALL_URL } from '@/constants/booking';

// The Stellar and Catalitec files are already semi-transparent; GrantFox is solid, so it needs less opacity to match.
const PARTNERS = [
  { src: '/partners/stellar.svg', alt: 'Stellar', width: 97, height: 24, opacity: 0.6 },
  { src: '/partners/catalitec.svg', alt: 'Catalitec', width: 156, height: 24, opacity: 0.6 },
  { src: '/partners/grantfox_blanco.svg', alt: 'GrantFox', width: 114, height: 22, opacity: 0.35 },
];

export function Hero() {
  const locale = useAppStore((state) => state.locale);
  const { t } = useTranslations(locale);

  // Six copies so the marquee loop never shows a gap.
  const logos = Array.from({ length: 6 }, () => PARTNERS).flat();

  return (
    <section className="landing-v4 relative flex min-h-screen flex-col overflow-hidden bg-black pt-24">
      <LeftWave />
      <RightWave />

      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden md:hidden">
        <div className="absolute bottom-0 left-0 h-[50%] w-[118%] -translate-x-[6%]">
          <Image
            src="/visuals/hero/wave-responsive-down.svg"
            alt=""
            width={800}
            height={600}
            className="h-full w-full object-cover object-bottom opacity-90"
            aria-hidden="true"
          />
        </div>
      </div>

      <motion.div
        className="relative z-10 mx-auto flex max-w-4xl flex-1 flex-col items-center justify-start px-4 pt-28 text-center sm:px-6 sm:pt-36 lg:px-8"
        variants={heroVariants.container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          className="mb-5 max-w-2xl text-balance text-[32px] font-normal leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          variants={heroVariants.title}
        >
          {t('hero.title')}
        </motion.h1>

        <motion.p
          className="mb-6 max-w-[640px] text-pretty text-sm font-normal md:max-w-[720px] md:whitespace-pre-line leading-relaxed text-[#a1a1aa] sm:text-base"
          variants={heroVariants.description}
        >
          {t('hero.description')}
        </motion.p>

        <motion.div className="flex flex-col gap-2 sm:flex-row sm:gap-3" variants={heroVariants.buttons}>
          <DirectionalButton variant="primary" size="md" asLink href={BOOK_CALL_URL}>
            {t('hero.ctaPrimary')} →
          </DirectionalButton>
          <DirectionalButton variant="dark" size="md" asLink href="#services">
            {t('hero.ctaSecondary')}
          </DirectionalButton>
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto mt-20 flex w-full max-w-[1180px] flex-col items-center gap-6 px-4 pb-12">
        <span className="text-[13px] text-[#71717a]">{t('partners.title')}</span>
        <div
          className="w-[640px] max-w-full overflow-hidden"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
            maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
          }}
        >
          <div className="marquee items-center" style={{ gap: 80 }}>
            {logos.map((logo, i) => (
              <Image
                key={`${logo.alt}-${i}`}
                src={logo.src}
                alt={i < PARTNERS.length ? logo.alt : ''}
                aria-hidden={i >= PARTNERS.length}
                width={logo.width}
                height={logo.height}
                className="shrink-0"
                style={{ width: logo.width, height: logo.height, opacity: logo.opacity }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
