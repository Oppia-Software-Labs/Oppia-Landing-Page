'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useAppStore } from '@/store/store';
import { useTranslations } from '@/i18n/i18n';
import { OppiaLogo } from '@/components/icons/oppia/OppiaLogo';
import { SOCIAL_LINKS, CTA_SOCIAL_LINKS } from '@/constants/socialLinks';
import { CTA_CONFIG } from '@/constants/cta';
import { BOOK_CALL_URL } from '@/constants/booking';
import { SocialCard } from './SocialCard';
import { XformerlyTwitter } from '@/components/icons/social-media/X';
import { LinkedIn } from '@/components/icons/social-media/Linkedin';
import { GitHub } from '@/components/icons/social-media/Github';
import { InstagramIcon } from '@/components/icons/social-media/InstagramIcon';
import { DiscordIcon } from '@/components/icons/social-media/DiscordIcon';
import { SECTION_SPACING, CONTAINER_PADDING } from '@/constants/layout';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ctaVariants } from '@/animations/cta';

export function CTA() {
  const locale = useAppStore((state) => state.locale);
  const { t } = useTranslations(locale);

  return (
    <section className={`relative bg-black overflow-hidden ${SECTION_SPACING.MEDIUM} ${CONTAINER_PADDING.HORIZONTAL}`}>
      <motion.div
        className="relative z-10 mx-auto max-w-7xl"
        variants={ctaVariants.container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.div variants={ctaVariants.header}>
          <SectionHeader
            title={t('cta.topTextLeft')}
            subtitle={t('cta.topTextRight')}
            className="mb-5"
            titleClassName="text-xl sm:text-2xl font-medium whitespace-pre-line"
            subtitleClassName="text-xs text-white/80 whitespace-pre-line"
          />
        </motion.div>
        <div
          className="relative rounded-2xl p-6 sm:p-8 lg:p-14 lg:py-16 max-w-6xl mx-auto overflow-hidden"
          style={{
            background: 'linear-gradient(to bottom, #03A7FF, #00398F)',
          }}
        >
          {/* Left Wave - oculto en responsive */}
          <div className="absolute bottom-0 left-0 z-0 -translate-x-1/4 hidden lg:block">
            <Image
              src="/visuals/cta/left-wave.svg"
              alt=""
              width={CTA_CONFIG.WAVES.LEFT.width}
              height={CTA_CONFIG.WAVES.LEFT.height}
              className={`h-[${CTA_CONFIG.WAVES.LEFT.height}px] w-[${CTA_CONFIG.WAVES.LEFT.width}px] opacity-100 brightness-150`}
              aria-hidden="true"
            />
          </div>

          {/* Right Wave - oculto en responsive */}
          <div className="absolute top-0 right-0 z-0 translate-x-1/4 hidden lg:block">
            <Image
              src="/visuals/cta/right-wave.svg"
              alt=""
              width={CTA_CONFIG.WAVES.RIGHT.width}
              height={CTA_CONFIG.WAVES.RIGHT.height}
              className={`h-[${CTA_CONFIG.WAVES.RIGHT.height}px] w-[${CTA_CONFIG.WAVES.RIGHT.width}px] opacity-100 brightness-150`}
              aria-hidden="true"
            />
          </div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 pt-4 lg:pt-6">
            {/* Left Side - Logo, Description, and Social Cards */}
            <motion.div
              className="flex flex-col pr-0 lg:pr-6"
              variants={ctaVariants.leftSide}
            >
              <div className="mb-4">
                <motion.div variants={ctaVariants.logo}>
                  <OppiaLogo width={48} height={48} className="h-12 w-auto mb-3" />
                </motion.div>
                <motion.p
                  className="text-sm text-white/90 leading-relaxed max-w-md"
                  variants={ctaVariants.description}
                >
                  {t('cta.description')}
                </motion.p>
              </div>

              <motion.div
                className="grid grid-cols-2 gap-2"
                variants={ctaVariants.socialCards}
              >
                <motion.div variants={ctaVariants.socialCard} className="col-span-2">
                  <a
                    href={BOOK_CALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg bg-white px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-[#e4e4e7]"
                  >
                    {t('cta.bookCall')}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </motion.div>
                {CTA_SOCIAL_LINKS.map((social) => (
                  <motion.div key={social.href} variants={ctaVariants.socialCard}>
                    <SocialCard href={social.href} label={t(social.labelKey)} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Side - Large Social Icons */}
            <motion.div
              className="flex items-center justify-center xl:pl-8"
              variants={ctaVariants.rightSide}
            >
              <motion.div
                className="flex items-end"
                variants={ctaVariants.socialIcons}
              >
                {/* Instagram */}
                <motion.a
                  href={SOCIAL_LINKS.INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${CTA_CONFIG.LARGE_ICONS.INSTAGRAM.size} ${CTA_CONFIG.LARGE_ICONS_XL.INSTAGRAM.size} rounded-xl max-md:rounded-lg bg-[#FFFFFF]/16 backdrop-blur-sm border-2 border-white flex items-center justify-center p-1.5 max-md:p-1 ${CTA_CONFIG.LARGE_ICONS.INSTAGRAM.rotation} transition-all hover:bg-[#FFFFFF]/24 hover:scale-105 ${CTA_CONFIG.LARGE_ICONS.INSTAGRAM.translateY}`}
                  aria-label="Visit our Instagram"
                  variants={ctaVariants.socialIcon}
                >
                  <InstagramIcon className={`${CTA_CONFIG.LARGE_ICONS.INSTAGRAM.iconSize} ${CTA_CONFIG.LARGE_ICONS_XL.INSTAGRAM.iconSize} text-white`} />
                </motion.a>

                {/* X/Twitter */}
                <motion.a
                  href={SOCIAL_LINKS.TWITTER}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${CTA_CONFIG.LARGE_ICONS.TWITTER.size} ${CTA_CONFIG.LARGE_ICONS_XL.TWITTER.size} rounded-xl max-md:rounded-lg bg-[#FFFFFF]/16 backdrop-blur-sm border-2 border-white flex items-center justify-center p-1.5 max-md:p-1 ${CTA_CONFIG.LARGE_ICONS.TWITTER.rotation} transition-all hover:bg-[#FFFFFF]/24 hover:scale-105 ${CTA_CONFIG.LARGE_ICONS.TWITTER.translateY}`}
                  aria-label="Visit our X (Twitter)"
                  variants={ctaVariants.socialIcon}
                >
                  <XformerlyTwitter className={`${CTA_CONFIG.LARGE_ICONS.TWITTER.iconSize} ${CTA_CONFIG.LARGE_ICONS_XL.TWITTER.iconSize} text-white`} />
                </motion.a>

                {/* Discord */}
                <motion.a
                  href={SOCIAL_LINKS.DISCORD}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${CTA_CONFIG.LARGE_ICONS.DISCORD.size} ${CTA_CONFIG.LARGE_ICONS_XL.DISCORD.size} rounded-xl max-md:rounded-lg bg-[#FFFFFF]/16 backdrop-blur-sm border-2 border-white flex items-center justify-center p-1.5 max-md:p-1 ${CTA_CONFIG.LARGE_ICONS.DISCORD.rotation} transition-all hover:bg-[#FFFFFF]/24 hover:scale-105 ${CTA_CONFIG.LARGE_ICONS.DISCORD.translateY}`}
                  aria-label="Join our Discord"
                  variants={ctaVariants.socialIcon}
                >
                  <DiscordIcon className={`${CTA_CONFIG.LARGE_ICONS.DISCORD.iconSize} ${CTA_CONFIG.LARGE_ICONS_XL.DISCORD.iconSize} text-white`} />
                </motion.a>

                {/* LinkedIn */}
                <motion.a
                  href={SOCIAL_LINKS.LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${CTA_CONFIG.LARGE_ICONS.LINKEDIN.size} ${CTA_CONFIG.LARGE_ICONS_XL.LINKEDIN.size} rounded-xl max-md:rounded-lg bg-[#FFFFFF]/16 backdrop-blur-sm border-2 border-white flex items-center justify-center p-1.5 max-md:p-1 ${CTA_CONFIG.LARGE_ICONS.LINKEDIN.rotation} transition-all hover:bg-[#FFFFFF]/24 hover:scale-105 ${CTA_CONFIG.LARGE_ICONS.LINKEDIN.translateY}`}
                  aria-label="Visit our LinkedIn"
                  variants={ctaVariants.socialIcon}
                >
                  <LinkedIn className={`${CTA_CONFIG.LARGE_ICONS.LINKEDIN.iconSize} ${CTA_CONFIG.LARGE_ICONS_XL.LINKEDIN.iconSize} text-white`} />
                </motion.a>

              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

