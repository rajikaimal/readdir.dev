import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";

const selectedProjects = [
  {
    text: "NN - Modernising application and infrastructure",
  },
  {
    text: "Chidori - A compiler implementation to transpile Ruby to Go written in Go.",
    href: "https://www.researchgate.net/publication/343685520_Chidori_-_Analyzing_the_impact_of_Ruby%27s_dynamic_features_on_performance",
  },
  {
    text: "BookingSG - A platform by GovTech Singapore to book resources.",
    href: "https://home.booking.gov.sg/",
  },
  {
    text: "NodeCloud - The Node.js API for open cloud",
    href: "https://github.com/leopardslab/nodecloud",
  },
];

export default function Home() {
  return (
    <div className="container mx-auto flex min-h-screen max-w-4xl items-center px-4 py-16">
      <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-2 md:items-stretch md:gap-16">
        <header className="flex flex-col items-center justify-center text-center">
          <Image
            src="/img/portrait.jpg"
            alt="Rajika Imal"
            width={112}
            height={112}
            className="mb-4 size-28 rounded-full object-cover"
            priority
          />
          <h1 className="group relative w-fit text-2xl font-bold tracking-tighter">
            readdir.dev
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 w-0 overflow-hidden whitespace-nowrap text-red-600 transition-[width] duration-500 ease-out group-hover:w-full dark:text-red-400"
            >
              readdir.dev
            </span>
          </h1>
          <p className="mt-3 text-sm tracking-tight">by Rajika Imal</p>
          <p className="mt-1 text-sm tracking-tight text-muted-foreground">
            Software Engineer
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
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
            <Link
              href="/blog"
              className="text-sm tracking-tight text-muted-foreground hover:text-foreground transition-colors"
            >
              Blog
            </Link>
          </div>
        </header>

        <section className="flex w-full flex-col items-center justify-center">
          <h2 className="mb-4 text-sm font-medium tracking-tight text-muted-foreground">
            Selected project contributions
          </h2>
          <ul className="max-w-full list-disc space-y-2 pl-5 text-left text-sm tracking-tight">
            {selectedProjects.map((project) => (
              <li key={project.text}>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-muted-foreground"
                  >
                    {project.text}
                  </a>
                ) : (
                  project.text
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
