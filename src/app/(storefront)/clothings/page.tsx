import { permanentRedirect } from 'next/navigation';

export default function LegacyTeesRedirectPage() {
  permanentRedirect('/tees');
}
