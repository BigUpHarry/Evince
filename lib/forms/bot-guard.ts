/**
 * Light spam guards for the lead forms, on top of the hidden honeypot field.
 * They stop careless bots that fill the page's own form. A determined bot can post to Web3Forms directly,
 * so the real limits live there (Web3Forms spam settings) and in the Vercel firewall.
 */

/** No person can answer the form this fast. */
export const MIN_FILL_MS = 2500

/** At most this many sends from one browser in the window. */
export const MAX_SENDS = 5
export const SEND_WINDOW_MS = 10 * 60 * 1000

const KEY = "evince-lead-sends"

export function tooFast(openedAt: number | undefined, now = Date.now()) {
  return openedAt !== undefined && now - openedAt < MIN_FILL_MS
}

/** The sends still inside the window, newest last. */
export function recentSends(stamps: number[], now = Date.now()) {
  return stamps.filter((t) => Number.isFinite(t) && now - t < SEND_WINDOW_MS && t <= now)
}

export function overLimit(stamps: number[], now = Date.now()) {
  return recentSends(stamps, now).length >= MAX_SENDS
}

/** Storage can be missing or blocked (private windows); then the limit simply doesn't apply. */
export function readSends(): number[] {
  try {
    const raw = window.localStorage.getItem(KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === "number") : []
  } catch {
    return []
  }
}

export function noteSend(now = Date.now()) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...recentSends(readSends(), now), now]))
  } catch {
    // Storage blocked: nothing to record.
  }
}
