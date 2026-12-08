import { CONTACT } from "@/lib/site-nav"
import { formatPrice, parseTier, tierById } from "@/lib/pricing"
import { ORDER_CHOICE_NAMES, parseOrderChoice } from "@/lib/agent-films"
import {
  agentOrderSchema,
  partnerRequestSchema,
  type AgentOrderValues,
  type PartnerRequestValues,
} from "@/lib/forms/lead-schemas"
import { noteSend, overLimit, readSends, tooFast } from "@/lib/forms/bot-guard"

// Web3Forms rejects server-side calls on the free plan ("Use our API in client
// side"), so this runs in the browser. The access key is public by design.
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit"

export type LeadKind = "agent-order" | "partner-request"
export type LeadResult = { success: true } | { success: false; error: string }

export const LEAD_LIMIT = `You've sent a few already. If something went wrong, please call Harry on ${CONTACT.phone}.`

export const LEAD_ERROR = `We couldn't send that just now. Please call Harry on ${CONTACT.phone} or email ${CONTACT.email}.`

function tierLabel(value: string): string {
  const id = parseTier(value)
  if (id) {
    const tier = tierById(id)
    return `${tier.name} (${formatPrice(tier.price)})`
  }
  const choice = parseOrderChoice(value)
  return choice ? ORDER_CHOICE_NAMES[choice] : "Not chosen"
}

export function buildLeadPayload(kind: "agent-order", v: AgentOrderValues, key: string): Record<string, string>
export function buildLeadPayload(kind: "partner-request", v: PartnerRequestValues, key: string): Record<string, string>
export function buildLeadPayload(
  kind: LeadKind,
  v: AgentOrderValues | PartnerRequestValues,
  key: string,
): Record<string, string> {
  if (kind === "agent-order") {
    const a = v as AgentOrderValues
    return {
      access_key: key,
      subject: `New film order: ${a.name}`,
      from_name: a.name,
      Name: a.name,
      "Phone or email": a.contact,
      "Listing link": a.listingLink,
      Tier: tierLabel(a.tier),
      Extras: a.extras === "rooms" ? "Extra staged rooms" : "None",
    }
  }
  const p = v as PartnerRequestValues
  return {
    access_key: key,
    subject: `New partner request: ${p.businessName}`,
    from_name: p.name,
    Name: p.name,
    Business: p.businessName,
    "Email or phone": p.contact,
    "Gallery link": p.galleryLink,
  }
}

/** openedAt: when the form first showed, for the too-fast check. */
export type LeadOptions = { openedAt?: number }

export function submitLead(kind: "agent-order", values: AgentOrderValues, opts?: LeadOptions): Promise<LeadResult>
export function submitLead(kind: "partner-request", values: PartnerRequestValues, opts?: LeadOptions): Promise<LeadResult>
export async function submitLead(
  kind: LeadKind,
  values: AgentOrderValues | PartnerRequestValues,
  opts: LeadOptions = {},
): Promise<LeadResult> {
  const parsed =
    kind === "agent-order" ? agentOrderSchema.safeParse(values) : partnerRequestSchema.safeParse(values)
  if (!parsed.success) return { success: false, error: LEAD_ERROR }
  // Bots: a filled honeypot or an instant answer gets a quiet "success" and nothing is sent.
  if (parsed.data.botcheck || tooFast(opts.openedAt)) return { success: true }
  if (overLimit(readSends())) return { success: false, error: LEAD_LIMIT }

  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  if (!key) {
    console.error("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not configured")
    return { success: false, error: LEAD_ERROR }
  }

  const payload =
    kind === "agent-order"
      ? buildLeadPayload("agent-order", parsed.data as AgentOrderValues, key)
      : buildLeadPayload("partner-request", parsed.data as PartnerRequestValues, key)

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    })
    const result = await response.json()
    if (!response.ok || !result.success) {
      console.error("Web3Forms submission failed", result)
      return { success: false, error: LEAD_ERROR }
    }
    noteSend()
    return { success: true }
  } catch (error) {
    console.error("Web3Forms submission error", error)
    return { success: false, error: LEAD_ERROR }
  }
}
