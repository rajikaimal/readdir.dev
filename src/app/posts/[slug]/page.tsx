import { getAllPostIds, getPostData } from '@/lib/posts';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Separator } from '@/components/ui/separator';
import { BackButton } from '@/components/back-button';
import { ShareButton } from '@/components/share-button';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

function excerpt(html?: string) {
  return (html ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostData(slug);

  if (!post) {
    return {};
  }

  const description =
    excerpt(post.contentHtml) || 'A personal blog about development and tech.';

  return {
    title: post.title,
    description,
    openGraph: {
      type: 'article',
      title: post.title,
      description,
      publishedTime: post.date,
      url: `/posts/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
    },
  };
}

export async function generateStaticParams() {
  const paths = getAllPostIds();
  return paths.map((path) => ({
    slug: path.params.slug,
  }));
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const postData = await getPostData(slug);

  if (!postData) {
    notFound();
  }

  return (
    <article className="container mx-auto pt-16 pb-10 px-4 max-w-2xl">
      <div className="absolute top-4 left-4 z-50">
        <BackButton href="/blog" label="Back to writing" />
      </div>

      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tighter mb-2">{postData.title}</h1>
        <div className="flex items-center justify-center gap-1">
          <time className="text-xs text-muted-foreground font-mono">{postData.date}</time>
          <ShareButton title={postData.title} />
        </div>
      </header>
      
      <Separator className="my-8" />
      
      <div 
        className="prose prose-sm prose-zinc dark:prose-invert max-w-none tracking-tight"
        dangerouslySetInnerHTML={{ __html: postData.contentHtml || '' }} 
      />
    </article>
  );
}
