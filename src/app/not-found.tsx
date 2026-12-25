import type { Metadata } from 'next';
import Link from 'next/link';
import FishMessage from '@/components/mithila/FishMessage';

export const metadata: Metadata = { title: 'Page not found | BRAIN Foundation' };

export default function NotFound() {
  return (
    <FishMessage title="We can’t find that page">
      <p className="mb-8 text-[18px] leading-relaxed text-ink dark:text-cream">
        The link may be old, or the address may have a typing mistake.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-ink px-7 py-3.5">Go to Home</Link>
        <Link href="/research" className="btn-marigold border-2 border-ink px-7 py-3">Browse research</Link>
      </div>
    </FishMessage>
  );
}
