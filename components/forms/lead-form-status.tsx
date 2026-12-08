import { AlertCircle, CheckCircle2 } from "lucide-react"

export type LeadStatus = "idle" | "submitting" | "success" | "error"

/** The thank you card after a send, or the error box when a send fails. Nothing otherwise. */
export function LeadFormStatus({
  status,
  error,
  successText,
}: {
  status: LeadStatus
  error: string | null
  successText: string
}) {
  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-border bg-card p-10 text-center">
        <CheckCircle2 size="2.5rem" className="mx-auto text-primary" aria-hidden />
        <p className="mt-5 text-lg leading-relaxed text-foreground">{successText}</p>
      </div>
    )
  }
  if (status === "error" && error) {
    return (
      <div role="alert" className="flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">
        <AlertCircle size="1.125rem" className="mt-0.5 shrink-0 text-destructive" aria-hidden />
        <p>{error}</p>
      </div>
    )
  }
  return null
}
