import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides on JSON: syntax, formatting, schemas, and converting to and from other formats.",
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Blog</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Practical guides on working with JSON &mdash; syntax, tooling, and format comparisons.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-xl border border-zinc-200 p-5 transition-colors hover:border-amber-400 dark:border-zinc-800 dark:hover:border-amber-500/50"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                {post.tag}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">{post.readingTime}</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{post.title}</h2>
            <p className="mt-1.5 flex-1 text-sm text-zinc-600 dark:text-zinc-400">{post.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-amber-600 dark:text-amber-400">
              Read article
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
