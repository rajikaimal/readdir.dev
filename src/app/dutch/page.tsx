import type { Metadata } from "next";

import { BackButton } from "@/components/back-button";
import { DutchPractice } from "@/components/dutch-practice";
import { Separator } from "@/components/ui/separator";
import { dutchSentences } from "@/lib/dutch-sentences";

export const metadata: Metadata = {
  title: "Dutch writing practice",
  description: "Type short Dutch sentences by CEFR level and check your spelling.",
};

export default function DutchPage() {
  return (
    <div className="container mx-auto pt-16 pb-10 px-4 max-w-2xl">
      <div className="absolute top-4 left-4 z-50">
        <BackButton />
      </div>

      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tighter mb-2">
          Dutch writing practice
        </h1>
        <p className="text-muted-foreground text-sm tracking-tight">
          Type the Dutch sentence
        </p>
      </header>

      <Separator className="my-8" />

      <DutchPractice sentences={dutchSentences} />
    </div>
  );
}
