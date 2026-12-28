import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PaintedWords from '@/components/PaintedWords';
import PatternStrip from '@/components/mithila/PatternStrip';
import { formatDate } from '@/lib/date';
import { coverUrl, getPublication, type PublicationWithContent } from '@/sanity/publications';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublication(slug);
  if (!post) return { title: 'Page not found | BRAIN Foundation' };
  const title = `${post.title} | BRAIN Foundation`;
  return {
    title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: post.cover ? [coverUrl(post.cover, 1200, 630)] : undefined,
    },
  };
}

const text = 'text-[18px] leading-[1.75] text-ink/95 dark:text-cream/95';

const components: PortableTextComponents = {
  block: {
    h1: ({ children }) => <h2 className="mt-14 mb-5 text-[34px] leading-tight text-ink dark:text-cream">{children}</h2>,
    h2: ({ children }) => <h2 className="mt-14 mb-5 text-[32px] leading-tight text-ink dark:text-cream">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-10 mb-4 font-display text-[26px] leading-tight text-ink dark:text-cream">{children}</h3>,
    h4: ({ children }) => <h4 className="mt-8 mb-3 text-[20px] font-bold text-ink dark:text-cream">{children}</h4>,
    normal: ({ children }) => <p className={`mb-6 ${text}`}>{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="my-9 rounded-2xl bg-marigold/25 px-7 py-6 text-[21px] leading-relaxed font-medium text-ink dark:bg-marigold/15 dark:text-cream">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className={`mb-7 list-disc space-y-2 pl-6 marker:text-[#c8202f] dark:marker:text-marigold ${text}`}>{children}</ul>,
    number: ({ children }) => <ol className={`mb-7 list-decimal space-y-2 pl-6 marker:font-bold ${text}`}>{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-ink dark:text-cream">{children}</strong>,
    link: ({ children, value }) => {
      // An editor can save a link without a URL; show it as plain text
      if (!value?.href) return <>{children}</>;
      const isExternal = !value.href.startsWith('/');
      return (
        <a
          href={value.href}
          rel={isExternal ? 'noreferrer noopener' : undefined}
          className="font-semibold text-ink underline decoration-marigold decoration-[3px] underline-offset-4 hover:bg-marigold/30 dark:text-cream"
        >
          {children}
        </a>
      );
    },
  },
};

function readingMinutes(content: PublicationWithContent['content']): number {
  const words = (content ?? [])
    .flatMap((block) => (Array.isArray(block.children) ? block.children : []))
    .reduce((count, child) => count + (typeof child.text === 'string' ? child.text.split(/\s+/).filter(Boolean).length : 0), 0);
  return Math.max(1, Math.round(words / 200));
}

export default async function PublicationPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPublication(slug);
  if (!post) notFound();

  return (
    <div className="relative flex min-h-screen flex-col bg-[#fffaf0] dark:bg-night">
      <Navigation />

      <main className="flex-grow">
        <header className="bg-cream pt-28 dark:bg-ink">
          <div className="mx-auto max-w-3xl px-6 pb-14">
            <Link href="/research" className="mb-8 inline-flex items-center gap-2 py-2 font-semibold text-ink underline-offset-4 hover:underline dark:text-cream">
              <span className="material-symbols-outlined !text-[20px]" aria-hidden="true">arrow_back</span>
              All publications
            </Link>
            <p className="paint-line mb-5 w-fit rounded-full bg-ink px-4 py-1.5 text-[14px] font-bold text-white dark:bg-marigold dark:text-ink">{post.category}</p>
            <h1 className="mb-6 text-[clamp(34px,8vw,58px)] leading-[1.08] text-ink text-balance dark:text-cream"><PaintedWords text={post.title} /></h1>
            {post.excerpt && <p className="paint-line mb-8 text-[20px] leading-relaxed text-ink/90 dark:text-cream/90">{post.excerpt}</p>}
            <p className="paint-line text-[16px] font-semibold text-ink dark:text-cream">
              {post.author || 'BRAIN Team'}, {formatDate(post.publishedAt)}
            </p>
            <p className="paint-line mt-1 text-[16px] text-ink/85 dark:text-cream/85">{readingMinutes(post.content)} min read</p>
          </div>
          <PatternStrip />
        </header>

        <article className="mx-auto max-w-3xl px-6 pt-14 pb-24">
          {post.cover && (
            <img
              src={coverUrl(post.cover, 1440, 810)}
              alt={post.cover.alt ?? ''}
              width={1440}
              height={810}
              className="mb-12 h-auto w-full rounded-3xl border-[2.5px] border-ink dark:border-cream/40"
            />
          )}
          {post.content ? (
            <PortableText value={post.content} components={components} />
          ) : (
            <p className={text}>The full text of this publication is not online yet.</p>
          )}
          {!!post.tags?.length && (
            <ul aria-label="Tags" className="mt-14 flex flex-wrap gap-2.5">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-full border-2 border-ink/70 px-4 py-1 text-[15px] font-semibold text-ink dark:border-cream/60 dark:text-cream">{tag}</li>
              ))}
            </ul>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
