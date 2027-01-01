"use server"

import { headers } from "next/headers"
import { z } from "zod"

const address = z.string().trim().max(254).email()
const contact = z.object({
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n\0]+$/),
  email: address,
  message: z.string().trim().min(1).max(3000),
})

// Per-instance backstop; a shared edge limit can additionally cover scaled deployments.
const attempts = new Map<string, { count: number; until: number }>()
function limited(ip: string) {
  const now = Date.now()
  const entry = attempts.get(ip)
  if (entry && entry.until > now) return ++entry.count > 3
  if (attempts.size >= 4096) {
    attempts.forEach((value, key) => { if (value.until <= now) attempts.delete(key) })
    if (attempts.size >= 4096) return true
  }
  attempts.set(ip, { count: 1, until: now + 60_000 })
  return false
}

export async function sendContact(data: FormData) {
  if (!(data instanceof FormData) || data.get("website") !== "") {
    return { error: "Submission blocked. Please refresh and try again." }
  }
  const parsed = contact.safeParse({ name: data.get("name"), email: data.get("email"), message: data.get("message") })
  if (!parsed.success) {
    const field = parsed.error.issues[0].path[0]
    return { error: field === "email" ? "Enter a valid email address." : field === "name" ? "Enter your name (up to 100 characters)." : "Enter a message (up to 3,000 characters)." }
  }

  const key = process.env.RESEND_API_KEY?.trim()
  const to = address.safeParse(process.env.YOUR_EMAIL)
  const from = address.safeParse(process.env.RESEND_FROM_EMAIL)
  if (!key || !to.success || !from.success) {
    return { error: "Email delivery is unavailable. Your message hasn’t been sent. Please try again later." }
  }
  const h = await headers()
  const ip = h.get("x-vercel-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown"
  if (limited(ip)) return { error: "Too many messages. Please wait a minute before trying again." }

  const { name, email, message } = parsed.data
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `Sanharini <${from.data}>`, to: [to.data], reply_to: email,
        subject: "New Sanharini contact message",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10000),
      redirect: "error",
    })
    if (result.ok && (await result.json()).id) return { error: null }
    return { error: "We couldn’t send your message. Please try again later." }
  } catch {
    return { error: "We couldn’t confirm delivery. Please try again later." }
  }
}
