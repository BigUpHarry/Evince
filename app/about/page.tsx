import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Linkedin } from "lucide-react"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Section } from "@/components/site/section"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = {
  title: "About Evince | Real Estate Film Makers NZ",
  description: "Meet the two founders behind Evince listing films.",
}

const FOUNDERS = [
  {
    name: "Andre Cronin-Nwofor",
    role: "Co-founder. Builds the system behind every film.",
    photo: "/images/founders/andre.jpg",
    linkedin: "https://www.linkedin.com/in/andre-cronin-nwofor-71669a34b/",
  },
  {
    name: "Harry Wood",
    role: "Co-founder. Makes the films and looks after our agents and photographers.",
    photo: "/images/founders/harry.jpg",
    linkedin: "https://www.linkedin.com/in/harry-wood-a959ab337/",
  },
]

const PROMISES = ["Nothing in the home is changed.", "A person watches every film.", "Staged rooms are always labelled."]
const FOR_PHOTOGRAPHERS = ["We never contact your agents.", "Your photos are used only for the films you order."]

function Statements({ items }: { items: string[] }) {
  return (
    <ul className="mx-auto grid max-w-4xl gap-4 md:auto-cols-fr md:grid-flow-col">
      {items.map((s) => (
        <li key={s} className="rounded-3xl border border-border bg-card p-6 text-center font-serif text-xl text-foreground">
          {s}
        </li>
      ))}
    </ul>
  )
}

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <section className="px-6 pt-36 pb-12 md:pt-44">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-4xl text-balance md:text-6xl">Who makes your films.</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Evince is a small team based in Auckland, making listing films for agents and photographers across New
              Zealand.
            </p>
          </div>
        </section>
        <Section heading="The founders" className="pt-8 md:pt-12">
          <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
            {FOUNDERS.map((f) => (
              <div key={f.name} className="text-center">
                <Image
                  src={f.photo}
                  alt={f.name}
                  width={400}
                  height={400}
                  className="mx-auto h-48 w-48 rounded-full object-cover md:h-56 md:w-56"
                />
                <h3 className="mt-6 font-serif text-2xl">{f.name}</h3>
                <p className="mt-2 text-muted-foreground">{f.role}</p>
                <a
                  href={f.linkedin}
                  rel="me noopener"
                  target="_blank"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <Linkedin size={16} aria-hidden />
                  LinkedIn
                </a>
              </div>
            ))}
          </div>
        </Section>
        <Section heading="What we promise" className="bg-surface-seam">
          <Statements items={PROMISES} />
        </Section>
        <Section heading="For photographers">
          <Statements items={FOR_PHOTOGRAPHERS} />
        </Section>
        <Section heading="Talk to us" className="bg-surface-seam">
          <p className="text-center text-lg leading-relaxed text-muted-foreground">
            Email <a href={`mailto:${CONTACT.email}`} className="font-semibold text-primary hover:underline">{CONTACT.email}</a>{" "}
            or call Harry on{" "}
            <a href={CONTACT.phoneHref} className="font-semibold text-primary hover:underline">{CONTACT.phone}</a>. Or
            see the{" "}
            <Link href="/contact" className="font-semibold text-primary hover:underline">contact page</Link>.
          </p>
        </Section>
      </main>
      <Footer />
    </div>
  )
}
