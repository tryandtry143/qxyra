import { permanentRedirect } from 'next/navigation';

export default function LegacyLabsRedirectPage() {
  permanentRedirect('/#fit-studio');
}
