import { Github, Linkedin } from "lucide-react";

export function SiteSocialLinks() {
  return (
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
    </div>
  );
}
