import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPost, getRelatedPosts } from "@/lib/posts";

export default function ArticleShell({ slug, children }: { slug: string; children: React.ReactNode }) {
  const post = getPost(slug);
  const related = getRelatedPosts(slug);

  return (
    <article className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-4 w-4" /> All articles
      </Link>

      <div className="mt-5 flex items-center gap-3">
        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
          {post.tag}
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{post.readingTime}</span>
      </div>

      <div className="prose prose-zinc mt-6 max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-pre:bg-zinc-900 dark:prose-pre:bg-zinc-950">
        {children}
      </div>

      <div className="mt-14 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Continue reading
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="rounded-lg border border-zinc-200 p-4 transition-colors hover:border-amber-400 dark:border-zinc-800 dark:hover:border-amber-500/50"
            >
              <p className="font-medium text-zinc-900 dark:text-zinc-50">{p.title}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{p.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
