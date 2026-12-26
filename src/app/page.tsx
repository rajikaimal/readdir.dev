import Link from "next/link";

import { HomeSwapStage } from "@/components/home-swap-stage";
import { SiteSocialLinks } from "@/components/site-social-links";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <HomeSwapStage />
      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
        <div className="pointer-events-auto flex w-[min(100%,24rem)] flex-col items-center">
          <header>
            <h1 className="text-2xl font-bold tracking-tighter mb-2">
              readdir.dev
            </h1>
            <p className="text-muted-foreground text-sm tracking-tight">
              Progress over perfection
            </p>
          </header>
          <p className="mt-6 text-sm leading-6 text-muted-foreground tracking-tight">
            Placeholder. A short note about who I am and what I write about will
            go here.
          </p>
          <div className="mt-6">
            <SiteSocialLinks />
          </div>
          <Link
            href="/blog"
            className="mt-8 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Writing
          </Link>
        </div>
      </div>
    </div>
  );
}
