export type Project = { id: string; title: string; location: string; vimeoId: string; poster: string }

export const PROJECTS: Project[] = [
  { id: "modern-family-residence", title: "Modern Family Residence", location: "Mount Maunganui", vimeoId: "1211906415", poster: "/images/work/modern-family-residence.jpg" },
  { id: "boutique-hotel-experience", title: "Boutique Hotel Experience", location: "New Plymouth", vimeoId: "1161372252", poster: "/images/work/boutique-hotel-experience.jpg" },
  { id: "rural-lifestyle-estate", title: "Rural Lifestyle Estate", location: "Taranaki", vimeoId: "1167588372", poster: "/images/work/rural-lifestyle-estate.jpg" },
]

/** The film shown large in "What You Get". Change the id to swap it. */
export const FEATURED_FILM_ID = "modern-family-residence"

export function getProject(id: string): Project {
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}

/** Social Media phone video: the owner will supply a 16:9 MP4 + poster (spec §8). null = placeholder scene. */
export const SOCIAL_PHONE_VIDEO: { src: string; poster: string } | null = null
