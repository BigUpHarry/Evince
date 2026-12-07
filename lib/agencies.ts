/**
 * Agencies whose agents we've made listing films for (some were demos). Grey logos for the rolling credits.
 * Before launch, Harry gets each agency's OK to show its logo.
 */
export type Agency = { name: string; logo: string; width: number; height: number }

/** White version of a logo, for dark backgrounds (cut-out letters show the band colour). */
export const whiteLogo = (logo: string) => (logo.endsWith(".svg") ? logo.replace(/\.svg$/, "-white.svg") : logo)

export const AGENCIES: Agency[] = [
  { name: "Waiheke Homes", logo: "/images/agencies/waiheke-homes.png", width: 175, height: 44 },
  { name: "Bayleys", logo: "/images/agencies/bayleys.svg", width: 148, height: 38 },
  { name: "Harcourts", logo: "/images/agencies/harcourts.svg", width: 139, height: 30 },
  { name: "Ray White", logo: "/images/agencies/ray-white.svg", width: 150, height: 30 },
  { name: "Barfoot & Thompson", logo: "/images/agencies/barfoot-thompson.svg", width: 104, height: 38 },
]
