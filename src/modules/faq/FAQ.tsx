'use client';

import { useAppStore } from '@/store/store';
import { useTranslations } from '@/i18n/i18n';
import { X } from 'lucide-react'; 
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Highlight } from '@/components/ui/Highlight';
import { SECTION_SPACING, CONTAINER_PADDING } from '@/constants/layout';
import { faqVariants } from '@/animations/faq';

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQ() {
  const locale = useAppStore((state) => state.locale);
  const faqOpenIndex = useAppStore((state) => state.faqOpenIndex);
  const setFaqOpenIndex = useAppStore((state) => state.setFaqOpenIndex);
  const { t } = useTranslations(locale);

  const faqsData = (t('faq.faqsData') as unknown) as FAQItem[] || [];

  return (
    <section className={`bg-black [overflow-anchor:none] ${SECTION_SPACING.MEDIUM} ${CONTAINER_PADDING.HORIZONTAL}`}>
      <motion.div
        className="mx-auto flex max-w-[1180px] flex-wrap gap-12"
        variants={faqVariants.container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={faqVariants.title} className="flex flex-[1_1_320px] flex-col gap-4">
          <span className="self-start rounded-full bg-[#1c1c1f] px-3.5 py-1.5 text-[13px] font-medium text-[#d4d4d8]">
            {t('faq.badge')}
          </span>
          <h2 className="m-0 text-[clamp(30px,4vw,46px)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
            {t('faq.titleStart')} <Highlight>{t('faq.titleHighlight')}</Highlight> {t('faq.titleEnd')}
          </h2>
          <p className="m-0 max-w-[360px] text-base leading-relaxed text-[#a1a1aa]">{t('faq.description')}</p>
        </motion.div>

        <motion.div
          className="flex-[1.6_1_480px] space-y-4"
          variants={faqVariants.items}
        >
          {faqsData.map((faq, index) => {
            const isOpen = faqOpenIndex === index;

            return (
              <motion.div
                key={index}
                variants={faqVariants.item}
                className="relative overflow-hidden rounded-2xl bg-[#080808] ring-1 ring-inset ring-[#303130]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#03A7FF] to-[#00398F] transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <h3 className="relative m-0">
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    onClick={() => setFaqOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-7 py-4 text-left sm:px-9 sm:py-6"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span
                      className={`text-base font-medium leading-relaxed transition-colors duration-300 sm:text-xl ${
                        isOpen ? 'text-white' : 'text-[#cececf]'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative h-10 w-10 shrink-0 rounded-full transition-colors duration-300 ${
                        isOpen ? 'bg-white' : 'bg-[#151515]'
                      }`}
                    >
                      <X
                        className={`absolute left-3 top-3 h-4 w-4 text-[#03A7FF] transition-opacity duration-200 ${
                          isOpen ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <ChevronDown
                        className={`absolute left-2.5 top-2.5 h-5 w-5 text-white transition-opacity duration-200 ${
                          isOpen ? 'opacity-0' : 'opacity-100'
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                {/* One CSS transition: the tab that closes and the one that opens always move together */}
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className={`relative grid transition-[grid-template-rows,visibility] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
                    isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="m-0 px-7 pb-5 pr-14 text-sm leading-relaxed text-white sm:px-9 sm:pb-7 sm:pr-24">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
