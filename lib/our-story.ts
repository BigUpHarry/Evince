export type Mark = "teal" | "butter"
export type Token = { text: string; mark?: Mark }

/** "Why Evince exists": the new copy (website plan §6.8), split so key phrases can be highlighted. */
export const STORY: Token[][] = [
  [
    { text: "Most listings " },
    { text: "never get a video", mark: "teal" },
    { text: ". A shoot costs time and money that many listings can't justify." },
  ],
  [
    { text: "Evince turns " },
    { text: "the photos a listing already has", mark: "butter" },
    { text: " into a film that shows how the home feels to move through, with no film crew. Nothing in the home is changed, and " },
    { text: "a person watches every film", mark: "teal" },
    { text: " before it goes out." },
  ],
]

export const plainText = (tokens: Token[]) => tokens.map((t) => t.text).join("")

/** Words and whitespace runs, in order (so punctuation stays attached, spacing preserved). */
export const pieces = (text: string) => text.split(/(\s+)/).filter(Boolean)

export const isSpace = (s: string) => /^\s+$/.test(s)

export const wordCount = (tokens: Token[]) =>
  tokens.reduce((n, t) => n + pieces(t.text).filter((p) => !isSpace(p)).length, 0)
