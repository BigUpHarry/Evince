import { Header } from "@/components/site/header"
import { Hero } from "@/components/home/hero"
import { RecentWorkCarousel } from "@/components/home/recent-work-carousel"
import { HowItWorks } from "@/components/home/how-it-works/how-it-works"
import { BeforeAfter } from "@/components/landing/before-after"
import { SocialMediaReady } from "@/components/landing/social-media-ready"
import { WhyEvince } from "@/components/landing/why-evince"
import { HomepageCTA } from "@/components/landing/homepage-cta"
import { Footer } from "@/components/site/footer"

export default function Page() {
  return (
    <div className="bg-background text-foreground scroll-smooth">
      <Header />
      <main>
        <Hero />
        <RecentWorkCarousel />
        <HowItWorks />
        <BeforeAfter />
        <SocialMediaReady />
        <WhyEvince />
        <HomepageCTA />
      </main>
      <Footer />
    </div>
  )
}
