import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Section } from "@/components/site/section"
import { Loader } from "@/components/site/loader/loader"
import { Hero } from "@/components/home/hero"
import { ListingCount } from "@/components/home/listing-count"
import { WorkedWith } from "@/components/home/worked-with"
import { PhotosToFilm } from "@/components/home/photos-to-film"
import { PickYourPath } from "@/components/home/pick-your-path"
import { WorkStrip } from "@/components/home/work-strip"
import { OurStory } from "@/components/home/our-story"
import { Cta } from "@/components/home/cta"

export default function Page() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <PhotosToFilm />
        <ListingCount />
        <WorkedWith />
        <PickYourPath />
        <WorkStrip />
        <Section heading="How it works">
          <p className="mx-auto max-w-2xl text-center text-xl leading-relaxed text-muted-foreground md:text-2xl">
            Send us the photos. We make and check the film. You publish it.
          </p>
        </Section>
        <OurStory />
        <Cta />
      </main>
      <Footer />
      <Loader />
    </div>
  )
}
