import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"

export function BackButton() {
  return (
    <Button asChild variant="ghost" size="icon">
      <Link href="/" aria-label="Back to home">
        <ArrowLeft className="size-5" />
      </Link>
    </Button>
  )
}
