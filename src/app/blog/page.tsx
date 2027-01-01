import type { Metadata } from "next";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { getSortedPostsData } from "@/lib/posts";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Blog",
  description: "A personal blog about development and tech.",
};

export default function Blog() {
  const allPostsData = getSortedPostsData();

  return (
    <div className="container mx-auto py-10 px-4 max-w-2xl">
      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tighter mb-2">
          readdir.dev
        </h1>
        <p className="text-muted-foreground text-sm tracking-tight mb-4">
          Progress over perfection
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/rajikaimal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="size-5" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/rajikaimal/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="size-5" aria-hidden="true" />
          </a>
          <a
            href="https://x.com/rajikai_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </header>

      <Separator className="my-6" />

      <div className="flex flex-col gap-3">
        {allPostsData.map(({ id, date, title }) => (
          <Link
            href={`/posts/${id}`}
            key={id}
            className="group relative overflow-hidden rounded-lg p-2 -mx-2 transition-all hover:bg-transparent"
          >
            <div className="absolute inset-0 w-0 bg-red-500/10 transition-all duration-300 ease-out group-hover:w-full" />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="text-base font-medium tracking-tight group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                {title}
              </h2>
              <time className="text-xs text-muted-foreground font-mono shrink-0">
                {date}
              </time>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
