import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Loader } from "@/components/site/loader/loader"
import { Hero } from "@/components/home/hero"
import { ListingCount } from "@/components/home/listing-count"
import { WorkedWith } from "@/components/home/worked-with"
import { PhotosToFilm } from "@/components/home/photos-to-film"
import { PickYourPath } from "@/components/home/pick-your-path"
import { WorkIndex } from "@/components/home/work-index"
import { HowItWorksSteps } from "@/components/home/how-it-works-steps"
import { OurStory } from "@/components/home/our-story"
import { Closing } from "@/components/home/closing"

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
        <WorkIndex />
        <HowItWorksSteps />
        <OurStory />
        <Closing />
      </main>
      <Footer />
      <Loader />
    </div>
  )
}
