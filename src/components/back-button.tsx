import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"

export function BackButton({
  href = "/",
  label = "Back to home",
}: {
  href?: string
  label?: string
}) {
  return (
    <Button asChild variant="ghost" size="icon">
      <Link href={href} aria-label={label}>
        <ArrowLeft className="size-5" />
      </Link>
    </Button>
  )
}
