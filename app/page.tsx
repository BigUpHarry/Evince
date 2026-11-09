import dynamic from "next/dynamic"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/home/hero"
import { RecentWorkCarousel } from "@/components/home/recent-work-carousel"
import { OurStory } from "@/components/home/our-story"
import { Cta } from "@/components/home/cta"
import { Loader } from "@/components/site/loader/loader"

const HowItWorks = dynamic(() => import("@/components/home/how-it-works/how-it-works").then((m) => m.HowItWorks))
const WhatYouGet = dynamic(() => import("@/components/home/what-you-get").then((m) => m.WhatYouGet))

export default function Page() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <RecentWorkCarousel />
        <HowItWorks />
        <WhatYouGet />
        <OurStory />
        <Cta />
      </main>
      <Footer />
      <Loader />
    </div>
  )
}
