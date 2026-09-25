/** Session cookie (no expiry) → cleared when the browser restarts. */
export const SOCIAL_PLAYED_COOKIE = "evince_social_played"

export function readCookie(cookieString: string, name: string): string | null {
  for (const part of cookieString.split(";")) {
    const [key, ...rest] = part.trim().split("=")
    if (key === name) return decodeURIComponent(rest.join("="))
  }
  return null
}

export function hasSessionFlag(name: string, cookieString: string = document.cookie) {
  return readCookie(cookieString, name) === "1"
}

export function setSessionFlag(name: string) {
  document.cookie = `${name}=1; path=/; SameSite=Lax`
}
