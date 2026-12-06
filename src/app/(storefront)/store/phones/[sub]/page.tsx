import { permanentRedirect } from 'next/navigation';

export default function LegacyStoreSubRedirectPage() {
  permanentRedirect('/store');
}
