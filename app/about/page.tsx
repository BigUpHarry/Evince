import type { Metadata } from "next"
import { ComingSoon } from "@/components/site/coming-soon"

export const metadata: Metadata = { title: "About Us | Evince" }

export default function AboutPage() {
  return (
    <ComingSoon
      eyebrow="About Us"
      title="The team behind Evince"
      body="Our story, our team and why we do what we do. This page is coming soon."
    />
  )
}
