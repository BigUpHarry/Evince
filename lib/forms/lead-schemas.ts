import { z } from "zod"

const EMAIL = z.string().email()

/** Trims, and adds https:// to links pasted without a scheme (www.dropbox.com/..., realestate.co.nz/...). */
export function normaliseLink(raw: string): string {
  const s = raw.trim()
  if (s === "" || /^https?:\/\//i.test(s)) return s
  return `https://${s}`
}

function isWebLink(s: string): boolean {
  try {
    const url = new URL(s)
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".")
  } catch {
    return false
  }
}

/** A valid email, or a phone number with 7 to 15 digits once spaces, +, - and brackets are removed. */
export function isEmailOrPhone(raw: string): boolean {
  const s = raw.trim()
  if (EMAIL.safeParse(s).success) return true
  const digits = s.replace(/[\s+\-()]/g, "")
  return /^\d{7,15}$/.test(digits)
}

const name = z.string().trim().min(2, "Enter your name")
const contact = z.string().trim().refine(isEmailOrPhone, "Enter a phone number or email")
const link = (message: string) => z.string().transform(normaliseLink).refine(isWebLink, message)

export const agentOrderSchema = z.object({
  name,
  contact,
  listingLink: link("Paste the listing or gallery link"),
  tier: z.string(),
  /** "rooms" when the agent asked for extra staged rooms. */
  extras: z.string().default(""),
  botcheck: z.string(),
})

export const partnerRequestSchema = z.object({
  name,
  contact,
  businessName: z.string().trim().min(2, "Enter your business name"),
  galleryLink: link("Paste a link to a recent gallery"),
  botcheck: z.string(),
})

export type AgentOrderValues = z.input<typeof agentOrderSchema>
export type PartnerRequestValues = z.input<typeof partnerRequestSchema>

export const AGENT_ORDER_DEFAULTS: AgentOrderValues = { name: "", contact: "", listingLink: "", tier: "", extras: "", botcheck: "" }
export const PARTNER_REQUEST_DEFAULTS: PartnerRequestValues = {
  name: "",
  contact: "",
  businessName: "",
  galleryLink: "",
  botcheck: "",
}
