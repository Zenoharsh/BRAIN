"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import FishMessage from '@/components/mithila/FishMessage';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <FishMessage title="This page didn’t load">
      <p className="mb-8 text-[18px] leading-relaxed text-ink dark:text-cream">
        Something went wrong on our side. Try again in a moment.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => retry()} className="btn-ink cursor-pointer px-7 py-3.5">Try again</button>
        <Link href="/" className="btn-marigold border-2 border-ink px-7 py-3">Go to Home</Link>
      </div>
    </FishMessage>
  );
}
