import { permanentRedirect } from 'next/navigation';

export default function LegacyStoreRedirectPage() {
  permanentRedirect('/tees');
}
