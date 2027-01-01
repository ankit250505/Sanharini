"use client"

import { useEffect, useRef } from "react"
import { MonitorCheck, Layers, LockKeyhole, ShieldCheck } from "lucide-react"

const directions = [
  {
    title: "Device and environment trust",
    description: "Frameworks that evaluate device posture and environmental conditions without invasive data collection.",
    icon: MonitorCheck,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/researcher-CvhqOuV6irGwBOnJoTGFlXdbyYBRjb.png",
  },
  {
    title: "Secure verification layers",
    description: "Protocols for authenticating digital entities, designed to resist spoofing, fraud and social engineering.",
    icon: Layers,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/coder-9bItvCegU6TXUqbX3tUXGBAtvkBkXp.png",
  },
  {
    title: "Privacy-oriented protection",
    description: "Protection mechanisms designed around minimal personal data.",
    icon: LockKeyhole,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/analyst-Ysxnqg7Fpy2cfA56PiIttv1KximMhT.png",
  },
  {
    title: "Adaptive security",
    description: "Systems designed to evolve alongside digital ecosystems.",
    icon: ShieldCheck,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/executor-o1q6509qMLXMtpBIGo49vcgOu34sI1.png",
  },
]

const stickyTop = (index: number) => 96 + index * 16

export function TechnologyCards() {
  const stack = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = Array.from(stack.current!.children) as HTMLElement[]
    function updateStack() {
      const pinned = cards.map((card, i) => card.getBoundingClientRect().top <= stickyTop(i) + 2)
      cards.forEach((card, i) => {
        const depth = pinned.slice(i + 1).filter(Boolean).length
        card.style.setProperty("--stack-transform", `scale(${1 - depth * 0.04}) translateY(${depth * 8}px)`)
      })
    }
    updateStack()
    window.addEventListener("scroll", updateStack, { passive: true })
    window.addEventListener("resize", updateStack)
    return () => {
      window.removeEventListener("scroll", updateStack)
      window.removeEventListener("resize", updateStack)
    }
  }, [])

  return (
    <div ref={stack} className="flex flex-col gap-4">
      {directions.map(({ title, description, icon: Icon, image }, i) => (
        <div key={title} className="sticky [@media(max-height:580px)]:static" style={{ top: stickyTop(i), zIndex: i + 10 }}>
          <article className="relative overflow-hidden rounded-2xl border border-current/10 bg-[var(--glass-card)] origin-top motion-safe:transform-[var(--stack-transform)] motion-safe:transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <img src={image} alt="" loading="lazy" className="h-52 w-full object-cover [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)] md:absolute md:inset-y-0 md:right-0 md:h-full md:w-1/2 md:[mask-image:linear-gradient(to_right,transparent,black_55%)]" />
            <div className="relative flex flex-col justify-center px-8 pb-8 md:min-h-72 md:w-[54%] md:py-8">
              <div className="mb-6 flex size-10 items-center justify-center rounded-xl border border-current/10">
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="mb-3 text-balance text-xl font-light md:text-2xl">{title}</h3>
              <p className="max-w-md text-pretty text-sm leading-relaxed opacity-70 md:text-base">{description}</p>
            </div>
          </article>
        </div>
      ))}
    </div>
  )
}
