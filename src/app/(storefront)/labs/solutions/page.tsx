import { permanentRedirect } from 'next/navigation';

export default function LegacyLabsSubRedirectPage() {
  permanentRedirect('/#fit-studio');
}
