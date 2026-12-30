'use client';

import { useAppStore } from '@/store/store';
import { useTranslations } from '@/i18n/i18n';
import { BOOK_CALL_URL } from '@/constants/booking';

/** White pill in the navbar that replaces the old "Discover" link. */
export function BookCallLink() {
  const locale = useAppStore((state) => state.locale);
  const { t } = useTranslations(locale);

  return (
    <a
      href={BOOK_CALL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whitespace-nowrap rounded-full bg-white px-[18px] py-2.5 text-sm font-medium text-black transition-colors hover:bg-[#e4e4e7]"
    >
      {t('navbar.bookCall')}
    </a>
  );
}
