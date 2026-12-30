import type { Metadata } from 'next';
import { PrivacyPage } from '@/modules/privacy/PrivacyPage';

export const metadata: Metadata = {
  title: 'Privacy policy | Oppia Labs',
  description: 'How Oppia Labs handles the data of the companies and people we work with.',
};

export default function Page() {
  return <PrivacyPage />;
}
