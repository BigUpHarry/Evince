import { Header } from "./header"
import { Footer } from "./footer"
import { PrimaryCta } from "./buttons"

export function ComingSoon({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="flex min-h-[80vh] items-center px-6 pt-32 pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h1 className="font-serif text-4xl text-balance md:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">{body}</p>
          <div className="mt-10">
            <PrimaryCta size="lg" label="Pick your path" href="/#doors" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
