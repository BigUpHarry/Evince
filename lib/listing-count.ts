export type RegionCount = { region: string; checked: number; withVideo: number }

/** Andre's count of current listings, and how many had a video. */
export const LISTING_COUNT: { month: string; regions: RegionCount[] } = {
  month: "November 2026",
  regions: [
    { region: "Auckland", checked: 100, withVideo: 27 },
    { region: "Taranaki", checked: 100, withVideo: 49 },
  ],
}

export const withoutVideo = (r: RegionCount) => r.checked - r.withVideo

export function countTotals(regions: RegionCount[]): { checked: number; withoutVideo: number } {
  return regions.reduce(
    (acc, r) => ({ checked: acc.checked + r.checked, withoutVideo: acc.withoutVideo + withoutVideo(r) }),
    { checked: 0, withoutVideo: 0 },
  )
}
