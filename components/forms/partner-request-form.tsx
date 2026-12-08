"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Plus } from "lucide-react"
import { PARTNER_REQUEST_DEFAULTS, partnerRequestSchema, type PartnerRequestValues } from "@/lib/forms/lead-schemas"
import { submitLead } from "@/lib/forms/submit-lead"
import { CONTACT } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

type Field = Exclude<keyof PartnerRequestValues, "botcheck">

const input =
  "block min-h-14 w-full rounded-xl border border-transparent bg-white px-4 text-lg text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 focus-visible:shadow-[0_0_0_0.1875rem_#a8d5cd] aria-[invalid=true]:border-accent aria-[invalid=true]:shadow-[0_0_0_2px_var(--accent)]"

/**
 * The photographer form (idea B, Harry 7 Dec 2026): all four fields on one sheet, on the deep teal band.
 * Gallery link first, because the gallery is the order. Monthly volume is asked on the follow up call, not here.
 */
export function PartnerRequestForm() {
  // When the form first showed: answers faster than a person could type are treated as a bot.
  const [openedAt] = useState(() => Date.now())
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  // Disabled until hydrated: a native submit before then would put the visitor's details in the URL.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    formState: { errors },
  } = useForm<PartnerRequestValues>({ resolver: zodResolver(partnerRequestSchema), defaultValues: PARTNER_REQUEST_DEFAULTS })

  async function onSubmit(values: PartnerRequestValues) {
    setStatus("submitting")
    setError(null)
    const result = await submitLead("partner-request", values, { openedAt })
    if (result.success) setStatus("success")
    else {
      setStatus("error")
      setError(result.error)
    }
  }

  async function paste() {
    try {
      const text = await navigator.clipboard.readText()
      if (text) setValue("galleryLink", text.trim(), { shouldDirty: true, shouldValidate: !!errors.galleryLink })
    } catch {
      setFocus("galleryLink")
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked: the address is on screen to copy by hand.
    }
  }

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`partner-${f}-err`} className="mt-2 text-sm font-medium text-accent">
        {errors[f]?.message}
      </p>
    ) : null
  const aria = (f: Field) => ({ "aria-invalid": errors[f] ? true : undefined, "aria-describedby": errors[f] ? `partner-${f}-err` : undefined })
  const label = "mb-2 block text-[0.95rem] font-medium text-background"

  const contactLines = (
    <>
      <p className="mt-6 text-background/80">
        {CONTACT.replyLine} Or email us:{" "}
        <a href={`mailto:${CONTACT.email}`} className="text-background underline decoration-[#a8d5cd] underline-offset-4">
          {CONTACT.email}
        </a>
      </p>
      <p className="mt-4 text-sm text-background/75">
        By sending a gallery you confirm you can use its photos. See our{" "}
        <Link href="/terms" className="text-background underline decoration-[#a8d5cd] underline-offset-4">
          terms
        </Link>
        .
      </p>
    </>
  )

  if (status === "success") {
    return (
      <div role="status">
        <CheckCircle2 size="2.25rem" className="text-[#a8d5cd]" aria-hidden />
        <p className="mt-4 font-serif text-[clamp(1.8rem,3.4vw,2.5rem)] leading-tight font-[350] text-background">
          Thanks. <em className="font-light text-[#a8d5cd]">Your gallery&apos;s with us.</em>
        </p>
        <ul className="mt-5 grid gap-2.5 text-background/90">
          {[CONTACT.replyLine, "Your film and reel come back within 48 hours, in your branding.", "Nothing goes to your agents unless you send it."].map((p) => (
            <li key={p} className="flex items-baseline gap-3">
              <span aria-hidden className="h-[0.3125rem] w-[0.3125rem] flex-none -translate-y-[0.1875rem] rounded-full bg-[#a8d5cd]" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label htmlFor="partner-galleryLink" className={label}>
            Link to a recent gallery
          </label>
          <div className="flex gap-2">
            <input
              id="partner-galleryLink"
              type="url"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="pixieset.com/..."
              className={cn(input, "min-w-0 flex-1")}
              {...aria("galleryLink")}
              {...register("galleryLink")}
            />
            <button
              type="button"
              onClick={paste}
              className="min-h-14 flex-none rounded-xl border border-background/35 bg-background/10 px-4 text-background transition-colors hover:border-background/60"
            >
              Paste
            </button>
          </div>
          {err("galleryLink")}
        </div>

        <div className="mt-[1.125rem] grid gap-[1.125rem] sm:grid-cols-2">
          <div>
            <label htmlFor="partner-name" className={label}>
              Your name
            </label>
            <input id="partner-name" type="text" autoComplete="name" autoCapitalize="words" className={input} {...aria("name")} {...register("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="partner-businessName" className={label}>
              Business name
            </label>
            <input
              id="partner-businessName"
              type="text"
              autoComplete="organization"
              autoCapitalize="words"
              className={input}
              {...aria("businessName")}
              {...register("businessName")}
            />
            {err("businessName")}
          </div>
        </div>

        <div className="mt-[1.125rem]">
          <label htmlFor="partner-contact" className={label}>
            Email or phone
          </label>
          <input
            id="partner-contact"
            type="text"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            className={input}
            {...aria("contact")}
            {...register("contact")}
          />
          {err("contact")}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="partner-botcheck">Leave this field blank</label>
          <input id="partner-botcheck" type="text" tabIndex={-1} autoComplete="off" {...register("botcheck")} />
        </div>

        {status === "error" && error && (
          <div role="alert" className="mt-6 flex gap-3 rounded-xl border border-accent/50 bg-accent/10 p-4 text-sm text-background">
            <AlertCircle size="1.125rem" className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <p>{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={!ready || status === "submitting"}
          className="group mt-7 inline-flex min-h-12 items-center gap-3.5 text-lg font-medium text-background disabled:opacity-60"
        >
          Send my gallery
          <span
            aria-hidden
            className="grid h-12 w-12 place-items-center rounded-full bg-background text-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none"
          >
            {status === "submitting" ? <Loader2 size="1.125rem" className="animate-spin" /> : <ArrowRight size="1.125rem" strokeWidth={1.6} />}
          </span>
          {status === "submitting" && <span className="sr-only">Sending</span>}
        </button>

        <details className="group mt-7 border-y border-background/20">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-background [&::-webkit-details-marker]:hidden">
            No link? Forward the gallery email instead.
            <span aria-hidden className="grid h-9 w-9 flex-none place-items-center rounded-full border border-background/50 transition-transform duration-500 group-open:rotate-45 motion-reduce:transition-none">
              <Plus size="1rem" strokeWidth={1.6} />
            </span>
          </summary>
          <div className="pb-5 text-background/90">
            <ol className="grid list-decimal gap-1.5 pl-5">
              <li>Open the email your gallery went out in.</li>
              <li>Forward it to us. Add your business name and a phone number.</li>
              <li>That&apos;s the whole order.</li>
            </ol>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <code className="rounded-lg bg-background/10 px-3 py-2 text-background">{CONTACT.email}</code>
              <button type="button" onClick={copyEmail} className="min-h-10 rounded-full border border-background/40 px-4 text-sm text-background hover:border-background/70">
                {copied ? "Copied" : "Copy"}
              </button>
              <a
                href={`mailto:${CONTACT.email}?subject=Free%20film%20gallery`}
                className="inline-flex min-h-10 items-center rounded-full border border-background/40 px-4 text-sm text-background hover:border-background/70"
              >
                Open email
              </a>
            </div>
          </div>
        </details>
      </form>
      {contactLines}
    </div>
  )
}
