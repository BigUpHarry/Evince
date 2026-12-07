import type { Metadata } from "next"
import { pageMeta } from "@/lib/page-meta"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { PhotographersHero } from "@/components/photographers/photographers-hero"
import { YourGallery } from "@/components/photographers/your-gallery"
import { PartnershipSteps } from "@/components/photographers/partnership-steps"
import { FreeFilm } from "@/components/photographers/free-film"
import { AskUs } from "@/components/photographers/ask-us"
import { SendGallery } from "@/components/photographers/send-gallery"

export const metadata: Metadata = pageMeta("/photographers", "Real Estate Video for Photographers | Evince", "Add property video to every shoot without filming it. White label listing films for NZ photographers.")

/** /photographers, redesigned with Harry section by section on 7 Dec 2026 (docs/redesign/sections/photographers.md). */
export default function PhotographersPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PhotographersHero />
        <YourGallery />
        <PartnershipSteps />
        <FreeFilm />
        <AskUs />
        <SendGallery />
      </main>
      <Footer />
    </div>
  )
}
