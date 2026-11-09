import { ClickToPlayFilm } from "@/components/site/film"
import { Section } from "@/components/site/section"
import { PROJECTS } from "@/lib/projects"

/** Three example films in a row. */
export function FilmRow() {
  return (
    <Section id="examples" heading="Examples">
      <div className="grid gap-8 md:grid-cols-3">
        {PROJECTS.map((p) => (
          <ClickToPlayFilm key={p.id} project={p} />
        ))}
      </div>
    </Section>
  )
}
