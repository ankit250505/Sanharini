"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, CircleCheck } from "lucide-react"
import { sendContact } from "@/app/contact"

const field = "mt-2 block w-full rounded-xl border border-foreground/15 bg-card/90 px-4 py-3 text-base text-card-foreground outline-offset-2 focus:outline-2 focus:outline-foreground/70"

export function ContactForm() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    setPending(true)
    setError("")
    setSent(false)
    try {
      const result = await sendContact(data)
      if (result.error) setError(result.error)
      else {
        form.reset()
        setSent(true)
      }
    } catch {
      setError("We couldn’t confirm delivery. Check your connection and try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <form method="post" onSubmit={submit} onInput={() => { setError(""); setSent(false) }} className="mx-auto max-w-xl text-left text-sm">
      <input hidden aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Name<input className={field} name="name" autoComplete="name" required maxLength={100} readOnly={pending} /></label>
        <label>Email<input className={field} name="email" type="email" autoComplete="email" required maxLength={254} readOnly={pending} /></label>
        <label className="sm:col-span-2">Message<textarea className={`${field} min-h-24 resize-y`} name="message" required maxLength={3000} rows={3} readOnly={pending} /></label>
      </div>
      <button disabled={pending} type="submit" className="mx-auto mt-5 flex items-center justify-center rounded-xl bg-foreground px-7 py-3.5 font-medium tracking-wide text-background transition-opacity hover:opacity-85 disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}<ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
      </button>
      <div className="mt-3 min-h-6 text-center font-medium">
        <p role="alert">{error}</p>
        <p role="status">{sent && <><CircleCheck className="mr-2 inline size-4" aria-hidden="true" />Thank you. Your message has been sent.</>}</p>
      </div>
    </form>
  )
}
