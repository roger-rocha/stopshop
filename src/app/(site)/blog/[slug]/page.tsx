import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/server/queries";
import { getSeoMetadata } from "@/lib/server/seo";

// Rendered on demand and cached (ISR) — avoids build-time queries to the
// remote Turso DB, which can hang the build when the DB is slow to respond.
export const revalidate = 3600;

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.published) notFound();
  return getSeoMetadata(
    `post:${post.id}`,
    `/blog/${post.slug}`,
    { title: post.title, description: post.excerpt, image: post.image },
    {
      openGraph: {
        type: "article",
        publishedTime: post.date,
        modifiedTime: new Date(post.updatedAt * 1000).toISOString(),
      },
    },
  );
}

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

function formatDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return dateFormatter.format(parsed);
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.published) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
      <Link
        href="/blog"
        className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-coral hover:text-brand-coral-dark"
      >
        ← Voltar para o blog
      </Link>

      <header className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-text-muted">
          {post.category}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-text-primary sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-3 flex items-center gap-3 text-sm text-text-secondary">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.readingTime && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </>
          )}
        </div>
      </header>

      <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[20px] border border-border-default">
        <Image
          src={post.image}
          alt={post.title}
          fill
          loading="eager"
          fetchPriority="high"
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </div>

      <div className="mt-10 space-y-6 text-lg leading-relaxed text-text-secondary">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
