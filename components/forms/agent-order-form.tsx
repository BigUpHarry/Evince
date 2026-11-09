"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { LeadFormStatus, type LeadStatus } from "@/components/forms/lead-form-status"
import { AGENT_ORDER_DEFAULTS, agentOrderSchema, type AgentOrderValues } from "@/lib/forms/lead-schemas"
import { submitLead } from "@/lib/forms/submit-lead"
import { formatPrice, parseTier, tierById, type TierId } from "@/lib/pricing"
import { CONTACT } from "@/lib/site-nav"

/** The 3 field order form. The tier comes from the page link, never from a field. */
export function AgentOrderForm({ tier }: { tier: TierId | null }) {
  const [status, setStatus] = useState<LeadStatus>("idle")
  const [error, setError] = useState<string | null>(null)
  // Disabled until hydrated: a native submit before then would put the visitor's details in the URL.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const form = useForm<AgentOrderValues>({ resolver: zodResolver(agentOrderSchema), defaultValues: AGENT_ORDER_DEFAULTS })
  const picked = tier ? tierById(tier) : null

  async function onSubmit(values: AgentOrderValues) {
    setStatus("submitting")
    setError(null)
    const result = await submitLead("agent-order", { ...values, tier: tier ?? "" })
    if (result.success) setStatus("success")
    else {
      setStatus("error")
      setError(result.error)
    }
  }

  if (status === "success") {
    return (
      <LeadFormStatus
        status="success"
        error={null}
        successText="Thanks. We've got your listing and we'll be in touch within 2 hours during business hours."
      />
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6 rounded-3xl border border-border bg-card p-8 md:p-10">
        {picked && (
          <p className="rounded-2xl bg-secondary/40 px-4 py-3 text-sm font-semibold text-foreground">
            You picked: {picked.name}, {formatPrice(picked.price)}.
          </p>
        )}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your name</FormLabel>
              <FormControl>
                <Input autoComplete="name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="contact"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone or email</FormLabel>
              <FormControl>
                <Input autoComplete="tel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="listingLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Listing or gallery link</FormLabel>
              <FormControl>
                <Input inputMode="url" placeholder="trademe.co.nz/..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="hidden" aria-hidden="true">
          <label htmlFor="agent-botcheck">Leave this field blank</label>
          <input id="agent-botcheck" type="text" tabIndex={-1} autoComplete="off" {...form.register("botcheck")} />
        </div>

        <LeadFormStatus status={status} error={error} successText="" />

        <Button type="submit" disabled={!ready || status === "submitting"} className="h-auto w-full rounded-xl py-4 text-lg font-semibold">
          {status === "submitting" ? <Loader2 className="animate-spin" aria-label="Sending" /> : "Send my listing"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          {CONTACT.replyLine} Or call Harry on{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-primary hover:underline">
            {CONTACT.phone}
          </a>
          .
        </p>
        <p className="text-center text-xs text-muted-foreground">
          By sending a listing you confirm you can use its photos. See our{" "}
          <Link href="/terms" className="underline hover:text-primary">
            terms
          </Link>
          .
        </p>
      </form>
    </Form>
  )
}

/** Reads the tier from ?tier= in the address. Render inside Suspense. */
export function AgentOrderFormFromUrl() {
  const params = useSearchParams()
  return <AgentOrderForm tier={parseTier(params.get("tier"))} />
}
