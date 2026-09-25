export type Mark = "teal" | "butter"
export type Token = { text: string; mark?: Mark }

/** "Why Evince Exists": existing copy, verbatim, split so key phrases can be highlighted. */
export const STORY: Token[][] = [
  [
    { text: "Real estate listings often rely on static images or traditional walkthrough videos. While these show the layout, they rarely " },
    { text: "capture the feeling", mark: "teal" },
    { text: " of a property or help buyers imagine themselves living there." },
  ],
  [
    { text: "Evince was created to bridge that gap. By transforming listing photos into " },
    { text: "cinematic property films", mark: "butter" },
    { text: ", we help agents present homes with more atmosphere and " },
    { text: "emotional impact", mark: "teal" },
    { text: ", without requiring a full video shoot." },
  ],
  [
    { text: "The result is marketing that feels " },
    { text: "more premium, more memorable", mark: "butter" },
    { text: ", and more engaging for buyers browsing online." },
  ],
]

export const plainText = (tokens: Token[]) => tokens.map((t) => t.text).join("")

/** Words and whitespace runs, in order (so punctuation stays attached, spacing preserved). */
export const pieces = (text: string) => text.split(/(\s+)/).filter(Boolean)

export const isSpace = (s: string) => /^\s+$/.test(s)

export const wordCount = (tokens: Token[]) =>
  tokens.reduce((n, t) => n + pieces(t.text).filter((p) => !isSpace(p)).length, 0)
