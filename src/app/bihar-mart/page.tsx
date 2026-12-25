import type { Metadata } from 'next';
import ComingSoon from '@/components/ComingSoon';

const title = 'Bihar Mart | BRAIN Foundation';
const description = 'A mission-aligned enterprise for Bihar’s traditional products, GI-tagged goods and rural innovations. Coming soon.';

export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function BiharMartPage() {
  return (
    <ComingSoon
      title="Bihar Mart"
      sky="bg-[#6cc0dd] dark:bg-gradient-to-b dark:from-[#1d2160] dark:to-[#3d4a8f]"
      scene={
        <>
          {/* Flowers on a rope below the menu */}
          <div className="absolute inset-x-0 top-[88px] border-t-[3px] border-ink">
            <img src="/mithila/mart/hanging.svg" alt="" className="hang relative left-1/2 -ml-[max(50%,450px)] w-[max(100%,900px)] max-w-none" />
          </div>
          <img src="/mithila/mart/stall.svg" alt="" className="absolute bottom-0 left-1/2 w-[max(100%,560px)] max-w-none -translate-x-1/2 2xl:w-[1500px]" />
        </>
      }
    >
      A purpose-driven, mission-aligned enterprise designed to promote Bihar&rsquo;s traditional products, GI-tagged goods, and rural innovations. This section is currently under development.
    </ComingSoon>
  );
}
