/**
 * Our own counts of current for-sale listings without a video. Always shown with the month they were taken.
 * (The first count, November 2026, also covered 100 Taranaki listings, 51 without video. Harry dropped Taranaki from
 * the site on 6 Dec 2026 in favour of a national figure.)
 */
export type ListingCount = {
  place: string
  checked: number
  withVideo: number
  month: string
  /** How the count was taken, in plain words for the page. */
  how: string
}

export const LISTING_COUNTS: ListingCount[] = [
  {
    place: "Auckland",
    checked: 100,
    withVideo: 27,
    month: "November 2026",
    how: "100 Auckland listings, one by one,",
  },
  {
    place: "New Zealand",
    checked: 545,
    withVideo: 165,
    month: "December 2026",
    how: "545 listings on Trade Me, OneRoof and realestate.co.nz",
  },
]

export const getCount = (place: string) => {
  const c = LISTING_COUNTS.find((x) => x.place === place)
  if (!c) throw new Error(`No listing count for ${place}`)
  return c
}

export const withoutVideo = (c: ListingCount) => c.checked - c.withVideo

/** Listings without video per 100, rounded. */
export const per100 = (c: ListingCount) => Math.round((withoutVideo(c) / c.checked) * 100)

/** 100 dots for the grid: true where the listing had a video. Listings with video fill the last dots. */
export const dots = (c: ListingCount) => Array.from({ length: 100 }, (_, i) => i >= per100(c))
