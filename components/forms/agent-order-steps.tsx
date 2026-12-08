"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { LeadFormStatus, type LeadStatus } from "@/components/forms/lead-form-status"
import { AGENT_ORDER_DEFAULTS, agentOrderSchema, type AgentOrderValues } from "@/lib/forms/lead-schemas"
import { submitLead } from "@/lib/forms/submit-lead"
import { ORDER_CHOICE_NAMES, parseOrderChoice, type OrderChoiceId } from "@/lib/agent-films"
import { CONTACT } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

type Field = "name" | "contact" | "listingLink"
const STEPS: { field: Field; ask: string; askEm: string }[] = [
  { field: "name", ask: "What's your", askEm: "name?" },
  { field: "contact", ask: "How do we", askEm: "reach you?" },
  { field: "listingLink", ask: "Paste the", askEm: "listing link." },
]

const CHOICES: { id: OrderChoiceId | ""; name: string; line: string; recommended?: boolean }[] = [
  { id: "listing-film", name: "Listing Film", line: "Any listing. A film, a vertical reel, your branding and captions." },
  { id: "staged-film", name: "Staged Film", line: "For empty or dated rooms. Up to 4 rooms shown furnished, labelled \"Virtually staged\".", recommended: true },
  { id: "campaign-pack", name: "Campaign Pack", line: "For listings you want to promote hard. Reels across the sale and short ad cuts." },
  { id: "office-pack", name: "Office pack", line: "10 Listing Films, paid up front, for any agent in the office." },
  { id: "", name: "Not sure yet", line: "We'll suggest one when we reply." },
]

const inputClass =
  "mt-4 block min-h-14 w-full rounded-xl border border-ink/20 bg-white px-4 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary-deeper focus-visible:ring-2 focus-visible:ring-primary/40 aria-[invalid=true]:border-destructive"

/**
 * The /agents order form, one question at a time (idea C, Harry 7 Dec 2026): name, how to reach you, the listing link.
 * The film choice comes from the page (?tier=, ?extra=rooms) and can be changed here. Nothing is sent until the last step.
 */
export function AgentOrderSteps({ tier, extras }: { tier: OrderChoiceId | null; extras: string }) {
  const [step, setStep] = useState(0)
  const [by, setBy] = useState<"tel" | "email">("tel")
  const [choosing, setChoosing] = useState(false)
  // When the form first showed: answers faster than a person could type are treated as a bot.
  const [openedAt] = useState(() => Date.now())
  const [status, setStatus] = useState<LeadStatus>("idle")
  const [error, setError] = useState<string | null>(null)
  // Disabled until hydrated: a native submit before then would put the visitor's details in the URL.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  const form = useForm<AgentOrderValues>({
    resolver: zodResolver(agentOrderSchema),
    defaultValues: { ...AGENT_ORDER_DEFAULTS, tier: tier ?? "", extras },
    mode: "onSubmit",
  })
  const { register, trigger, setValue, watch, formState, setFocus } = form
  const chosen = parseOrderChoice(watch("tier"))
  const withRooms = watch("extras") === "rooms"

  // Follow choices made further up the page.
  useEffect(() => {
    setValue("tier", tier ?? "")
    setValue("extras", extras)
  }, [tier, extras, setValue])

  // Focus the field only when the step changes, never on page load (that would scroll the page down to the form).
  const shownStep = useRef(step)
  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    setFocus(STEPS[step].field)
  }, [step, setFocus])

  async function next() {
    const field = STEPS[step].field
    if (!(await trigger(field))) {
      setFocus(field)
      return
    }
    if (step < STEPS.length - 1) setStep(step + 1)
    else await form.handleSubmit(onSubmit)()
  }

  async function onSubmit(values: AgentOrderValues) {
    setStatus("submitting")
    setError(null)
    const result = await submitLead("agent-order", values, { openedAt })
    if (result.success) setStatus("success")
    else {
      setStatus("error")
      setError(result.error)
    }
  }

  async function paste() {
    try {
      const text = await navigator.clipboard.readText()
      if (text) setValue("listingLink", text.trim(), { shouldDirty: true })
    } catch {
      setFocus("listingLink")
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[1.75rem] border border-ink/10 bg-surface p-8 md:p-10">
        <CheckCircle2 size="2.25rem" className="text-primary" aria-hidden />
        <p className="mt-4 font-serif text-[clamp(1.8rem,3.4vw,2.5rem)] leading-tight font-[350] text-foreground">
          Got it. <em className="font-light text-primary-deeper">We&apos;re on it.</em>
        </p>
        <ul className="mt-5 grid gap-2.5 text-foreground/85">
          {[CONTACT.replyLine, "We make the film from your photos. A person checks every shot.", "Live in 48 hours. You pay by link when it's delivered."].map((p) => (
            <li key={p} className="flex items-baseline gap-3">
              <span aria-hidden className="h-[0.3125rem] w-[0.3125rem] flex-none -translate-y-[0.1875rem] rounded-full bg-primary" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const field = STEPS[step].field
  const err = formState.errors[field]?.message
  const values = watch()

  return (
    <div>
      <p className="text-muted-foreground">
        {chosen ? (
          <>
            Your film: <b className="font-semibold text-foreground">{ORDER_CHOICE_NAMES[chosen]}</b>
            {withRooms && ", with extra staged rooms"}.
          </>
        ) : (
          "No film picked yet."
        )}{" "}
        <button
          type="button"
          aria-expanded={choosing}
          aria-controls="order-choices"
          onClick={() => setChoosing(!choosing)}
          className="font-medium text-foreground underline decoration-primary underline-offset-4"
        >
          {chosen ? "Change" : "Choose one"}
        </button>
      </p>

      {choosing && (
        <fieldset id="order-choices" className="mt-4 grid gap-2 border-0 p-0">
          <legend className="sr-only">Which film?</legend>
          {CHOICES.map((c) => (
            <label
              key={c.id || "unsure"}
              className={cn(
                "flex cursor-pointer gap-3 rounded-xl border px-4 py-3 transition-colors",
                (chosen ?? "") === c.id ? "border-primary-deeper bg-surface" : "border-ink/15 hover:border-ink/30",
              )}
            >
              <input
                type="radio"
                name="order-choice"
                value={c.id}
                checked={(chosen ?? "") === c.id}
                onChange={() => {
                  setValue("tier", c.id)
                  if (c.id !== "staged-film") setValue("extras", "")
                }}
                className="mt-1.5 accent-[var(--primary-deeper)]"
              />
              <span>
                <span className="font-medium text-foreground">
                  {c.name}
                  {c.recommended && <span className="ml-2 text-sm font-normal text-primary-deeper">Recommended</span>}
                </span>
                <span className="block text-sm text-muted-foreground">{c.line}</span>
              </span>
            </label>
          ))}
        </fieldset>
      )}

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          void next()
        }}
        className="mt-6 rounded-[1.75rem] border border-ink/10 bg-surface p-6 md:p-10"
      >
        <div className="flex items-center gap-3 text-sm text-muted-foreground" aria-live="polite">
          <span aria-hidden className="flex gap-1">
            {STEPS.map((_, i) => (
              <i key={i} className={cn("h-1 w-7 rounded-full", i <= step ? "bg-primary" : "bg-ink/15")} />
            ))}
          </span>
          Question {step + 1} of {STEPS.length}
        </div>

        <div className="mt-6">
          <label htmlFor={`order-${field}`} className="block font-serif text-[clamp(1.8rem,3.6vw,2.6rem)] leading-tight font-[350] text-foreground">
            {STEPS[step].ask} <em className="font-light text-primary-deeper">{STEPS[step].askEm}</em>
          </label>

          {field === "name" && (
            <input
              id="order-name"
              type="text"
              autoComplete="name"
              autoCapitalize="words"
              enterKeyHint="next"
              aria-invalid={!!err}
              aria-describedby={err ? "order-err" : undefined}
              className={inputClass}
              {...register("name")}
            />
          )}

          {field === "contact" && (
            <>
              <div role="radiogroup" aria-label="Reply by" className="mt-4 inline-flex rounded-full border border-ink/15 bg-background p-1 text-sm">
                {(["tel", "email"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={by === k}
                    onClick={() => {
                      setBy(k)
                      setFocus("contact")
                    }}
                    className={cn("min-h-9 rounded-full px-4", by === k ? "bg-ink text-background" : "text-foreground")}
                  >
                    {k === "tel" ? "Phone" : "Email"}
                  </button>
                ))}
              </div>
              <input
                id="order-contact"
                type={by === "tel" ? "tel" : "email"}
                inputMode={by === "tel" ? "tel" : "email"}
                autoComplete={by === "tel" ? "tel" : "email"}
                placeholder={by === "tel" ? "027 ..." : "you@agency.co.nz"}
                enterKeyHint="next"
                aria-invalid={!!err}
                aria-describedby={err ? "order-err" : undefined}
                className={inputClass}
                {...register("contact")}
              />
            </>
          )}

          {field === "listingLink" && (
            <>
              <div className="flex items-end gap-2">
                <input
                  id="order-listingLink"
                  type="url"
                  inputMode="url"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="send"
                  placeholder="trademe.co.nz/..."
                  aria-invalid={!!err}
                  aria-describedby={`order-link-hint${err ? " order-err" : ""}`}
                  className={inputClass}
                  {...register("listingLink")}
                />
                <button type="button" onClick={paste} className="min-h-14 flex-none rounded-xl border border-ink/20 bg-background px-4 text-foreground hover:border-ink/40">
                  Paste
                </button>
              </div>
              <p id="order-link-hint" className="mt-2 text-sm text-muted-foreground">
                A listing or gallery link. Add the floor plan if you have it.
              </p>
            </>
          )}

          {err && (
            <p id="order-err" className="mt-2 text-sm font-medium text-destructive">
              {err}
            </p>
          )}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="agent-botcheck">Leave this field blank</label>
          <input id="agent-botcheck" type="text" tabIndex={-1} autoComplete="off" {...register("botcheck")} />
        </div>

        <div className="mt-6">
          <LeadFormStatus status={status} error={error} successText="" />
        </div>

        <div className="mt-6 flex items-center gap-4">
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="min-h-11 text-muted-foreground underline underline-offset-4 hover:text-foreground">
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={!ready || status === "submitting"}
            className="group ml-auto inline-flex min-h-12 items-center gap-3.5 text-lg font-medium text-foreground disabled:opacity-50"
          >
            {step < STEPS.length - 1 ? "Next" : "Send my listing"}
            <span
              aria-hidden
              className="grid h-12 w-12 place-items-center rounded-full border border-ink bg-ink text-background transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 motion-reduce:transition-none"
            >
              {status === "submitting" ? <Loader2 size="1.125rem" className="animate-spin" /> : <ArrowRight size="1.125rem" strokeWidth={1.6} />}
            </span>
          </button>
        </div>

        {step > 0 && (
          <ul className="mt-6 grid gap-1.5 border-t border-ink/10 pt-4 text-sm" aria-label="Your answers so far">
            {STEPS.slice(0, step).map((s, i) => (
              <li key={s.field} className="flex items-center justify-between gap-3 text-muted-foreground">
                <span className="truncate">
                  <span className="sr-only">{s.ask} {s.askEm} </span>
                  {values[s.field]}
                </span>
                <button type="button" onClick={() => setStep(i)} className="flex-none text-foreground underline underline-offset-4">
                  Edit<span className="sr-only"> {s.askEm.replace("?", "")}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>

      <p className="mt-6 text-muted-foreground">{CONTACT.replyLine}</p>
      <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
        <span>Or talk to us:</span>
        <a href={`mailto:${CONTACT.email}`} className="text-foreground underline decoration-primary underline-offset-4">
          {CONTACT.email}
        </a>
        <a href={CONTACT.phoneHref} className="text-foreground underline decoration-primary underline-offset-4">
          {CONTACT.phone}
        </a>
      </p>
      <p className="mt-4 text-xs text-muted-foreground">
        By sending a listing you confirm you can use its photos. See our{" "}
        <Link href="/terms" className="underline hover:text-primary">
          terms
        </Link>
        .
      </p>
    </div>
  )
}

/** Reads the film choice from the address (?tier=, ?extra=rooms). Render inside Suspense. */
export function AgentOrderStepsFromUrl() {
  const params = useSearchParams()
  return <AgentOrderSteps tier={parseOrderChoice(params.get("tier"))} extras={params.get("extra") === "rooms" ? "rooms" : ""} />
}
