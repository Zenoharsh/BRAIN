import type { Metadata } from 'next';

const title = 'Grassroots | BRAIN Foundation';
const description =
  'Rural and social transformation in Bihar: from state intent to citizen experience, with a map of stories from the Bihar Year Book 2026.';

export const metadata: Metadata = { title, description, openGraph: { title, description } };

export default function GrassrootsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
