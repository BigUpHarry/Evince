"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { LeadFormStatus, type LeadStatus } from "@/components/forms/lead-form-status"
import {
  PARTNER_REQUEST_DEFAULTS,
  partnerRequestSchema,
  type PartnerRequestValues,
} from "@/lib/forms/lead-schemas"
import { submitLead } from "@/lib/forms/submit-lead"
import { CONTACT } from "@/lib/site-nav"

const FIELDS: { name: Exclude<keyof PartnerRequestValues, "botcheck">; label: string; autoComplete?: string; inputMode?: "url" }[] = [
  { name: "name", label: "Your name", autoComplete: "name" },
  { name: "contact", label: "Email or phone", autoComplete: "email" },
  { name: "businessName", label: "Business name", autoComplete: "organization" },
  { name: "galleryLink", label: "Link to a recent gallery", inputMode: "url" },
]

/** The photographer form. Monthly volume is asked on the follow up call, not here. */
export function PartnerRequestForm() {
  const [status, setStatus] = useState<LeadStatus>("idle")
  const [error, setError] = useState<string | null>(null)
  // Disabled until hydrated: a native submit before then would put the visitor's details in the URL.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const form = useForm<PartnerRequestValues>({
    resolver: zodResolver(partnerRequestSchema),
    defaultValues: PARTNER_REQUEST_DEFAULTS,
  })

  async function onSubmit(values: PartnerRequestValues) {
    setStatus("submitting")
    setError(null)
    const result = await submitLead("partner-request", values)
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
        successText="Thanks. We've got your gallery and we'll be in touch within 2 hours during business hours."
      />
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6 rounded-3xl border border-border bg-card p-8 md:p-10">
        {FIELDS.map((f) => (
          <FormField
            key={f.name}
            control={form.control}
            name={f.name}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{f.label}</FormLabel>
                <FormControl>
                  <Input autoComplete={f.autoComplete} inputMode={f.inputMode} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="partner-botcheck">Leave this field blank</label>
          <input id="partner-botcheck" type="text" tabIndex={-1} autoComplete="off" {...form.register("botcheck")} />
        </div>

        <LeadFormStatus status={status} error={error} successText="" />

        <Button type="submit" disabled={!ready || status === "submitting"} className="h-auto w-full rounded-xl py-4 text-lg font-semibold">
          {status === "submitting" ? <Loader2 className="animate-spin" aria-label="Sending" /> : "Send my gallery"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          {CONTACT.replyLine} Or call Harry on{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-primary hover:underline">
            {CONTACT.phone}
          </a>
          .
        </p>
      </form>
    </Form>
  )
}
