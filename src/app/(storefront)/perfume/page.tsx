import { permanentRedirect } from 'next/navigation';

export default function LegacyPerfumeRedirectPage() {
  permanentRedirect('/tees');
}
