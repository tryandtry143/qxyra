import { Metadata } from 'next';
import { BRAND_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Client Concierge & Contact | ${BRAND_NAME}`,
  description: `Connect with the ${BRAND_NAME} streetwear client desk for sizing advice, delivery updates, and limited drop inquiries.`,
};

export { default } from './page';
