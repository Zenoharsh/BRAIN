import type { Metadata } from 'next';
import ComingSoon from '@/components/ComingSoon';
import FlyingBirds from '@/components/mithila/FlyingBirds';

const title = 'Know Bihar Heritage Tours | BRAIN Foundation';
const description = 'Tours that connect academic knowledge of Bihar with real-world context. Coming soon.';

export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function HeritageToursPage() {
  return (
    <ComingSoon
      title="Know Bihar Heritage Tours"
      sky="bg-[#a8d45a] dark:bg-gradient-to-b dark:from-[#17103f] dark:to-[#2f5a3a]"
      scene={
        <>
          <FlyingBirds />
          <img src="/yearbook-2026/img/may-1.svg" alt="" className="absolute bottom-0 left-1/2 w-[max(100%,620px)] max-w-none -translate-x-1/2" />
        </>
      }
    >
      Moving beyond commercial tourism to connect academic knowledge with real-world context. This section is currently under development.
    </ComingSoon>
  );
}
