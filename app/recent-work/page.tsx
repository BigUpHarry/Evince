import type { Metadata } from "next"
import { ComingSoon } from "@/components/site/coming-soon"

export const metadata: Metadata = { title: "Recent Work | Evince" }

export default function RecentWorkPage() {
  return (
    <ComingSoon
      eyebrow="Recent Work"
      title="More films are on their way"
      body="We're putting together a full gallery of our latest property films. In the meantime, tell us about your listing."
    />
  )
}
