import { Header } from "./header"
import { Footer } from "./footer"

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="px-6 pt-32 pb-24 md:pt-40">
        <article className="mx-auto max-w-3xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-2xl [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-1.5 [&_li]:text-muted-foreground [&_a]:text-primary [&_a]:underline">
          <p className="!mb-4 text-sm font-semibold uppercase tracking-[0.2em] !text-primary">Legal</p>
          <h1 className="font-serif text-4xl md:text-5xl">{title}</h1>
          <p className="mt-3 text-sm">Last updated: {updated}</p>
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}
