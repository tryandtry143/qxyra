import { permanentRedirect } from 'next/navigation';

export default function LegacyWatchesRedirectPage() {
  permanentRedirect('/tees');
}
