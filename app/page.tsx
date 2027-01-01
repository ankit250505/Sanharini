"use client"

import React, { useRef, useEffect, useState, useCallback } from "react"
import { IntroAnimation, HERO_REVEAL_MS } from "@/components/intro-animation"
import { PixelIcon } from "@/components/pixel-icon"
import { RevealText } from "@/components/reveal-text"
import { ContactForm } from "@/components/contact-form"
import { TechnologyCards } from "@/components/technology-cards"
import { ThreatIntelligenceSection } from "@/components/threat-intelligence/threat-intelligence-section"
import { BadgeCheck, LockKeyhole, Shield } from "lucide-react"
import { MobileNav, NAV_LINKS } from "@/components/mobile-nav"

// ─── Intersection Observer hook ──────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ─── Bento card ──────────────────────────────────────────────────────────────
function BentoCard({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView(0.1)
  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl border border-black/[0.07] bg-white overflow-hidden transition-all duration-700 hover:border-black/[0.15] hover:bg-[#fafaf8] ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms, border-color 0.3s ease, background-color 0.3s ease`,
      }}
    >
      {/* Hover glow spot */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0,0,0,0.03), transparent 60%)" }}
      />
      {children}
    </div>
  )
}

// ─── Pill tag ─────────────────────────────────────────────────────────────────
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04]">
      {children}
    </span>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function SanhariniPage() {
  const [heroReady, setHeroReady] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const handleIntroDone = useCallback(() => {
    setHeroReady(true)
  }, [])

  // Start video zoom slightly before hero content reveals, for seamless overlap
  useEffect(() => {
    const t = setTimeout(() => setVideoReady(true), HERO_REVEAL_MS)
    return () => clearTimeout(t)
  }, [])

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">

      {/* ── INTRO ANIMATION ───────────────────────────────────────────────── */}
      <IntroAnimation onDone={handleIntroDone} />

      {/* ── STICKY NAV ────────────────────────────────────────────────────── */}
      <MobileNav />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-28">

        {/* Video background — zooms in once intro is done */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/sanharini-hero.mp4"
          style={{
            transform: videoReady ? "scale(1.05)" : "scale(0.85)",
            transition: "transform 2s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />



        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(65deg,rgba(245,244,240,0.75)_12%,transparent_70%)]" />

        {/* Progressive blur + light gradient rising from bottom */}
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "65%", background: "linear-gradient(to top, #F5F4F0 0%, #F5F4F0 18%, rgba(245,244,240,0.85) 35%, rgba(245,244,240,0.5) 55%, rgba(245,244,240,0.15) 75%, transparent 100%)" }} />
        {/* Backdrop blur layers — progressively lighter toward top */}
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "20%", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", maskImage: "linear-gradient(to top, black 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "38%", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", maskImage: "linear-gradient(to top, black 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "55%", backdropFilter: "blur(2px)", WebkitBackdropFilter: "blur(2px)", maskImage: "linear-gradient(to top, black 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)" }} />

        <div className="relative z-30 px-6 pb-10 md:px-12 md:pb-12">
          <h1
            className="mb-6 text-[10.4vw] font-light leading-none tracking-tight sm:text-[clamp(3rem,min(8vw,12svh),6rem)]"
            style={{
              fontFamily: '"IBM Plex Sans", sans-serif',
              opacity: heroReady ? 1 : 0,
              filter: heroReady ? "blur(0px)" : "blur(24px)",
              transform: heroReady ? "translateY(0px)" : "translateY(32px)",
              transition: "opacity 1s cubic-bezier(0.16,1,0.3,1) 0ms, filter 1s cubic-bezier(0.16,1,0.3,1) 0ms, transform 1s cubic-bezier(0.16,1,0.3,1) 0ms",
            }}
          >
            Digital trust<br />without giving<br />up privacy.
          </h1>

          <div className="flex max-w-xl flex-col gap-5">
            {[
              "An Indian deep-tech cybersecurity company building next-generation digital trust infrastructure for Bharat's rapidly evolving digital world.",
              "Prototype stage · Built in Bharat",
            ].map((text, i) => (
              <p
                key={text}
                className={i === 0 ? "text-pretty text-base leading-relaxed md:text-lg" : "text-sm font-medium tracking-wide"}
                style={{
                  opacity: heroReady ? 1 : 0,
                  filter: heroReady ? "blur(0px)" : "blur(16px)",
                  transform: heroReady ? "translateY(0px)" : "translateY(20px)",
                  transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${120 + i * 80}ms, filter 0.8s cubic-bezier(0.16,1,0.3,1) ${120 + i * 80}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${120 + i * 80}ms`,
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ──────────────────────────────────────────────────────────── */}
      <section id="about" aria-label="About" className="py-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="inline-flex rounded-full bg-current/5 px-3 py-1 text-sm tracking-wide">What we&apos;re building</span>
            <RevealText className="mt-5 text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05]">
              {"Infrastructure for\ndigital trust"}
            </RevealText>
          </div>

          <div className="grid grid-cols-12 grid-rows-auto gap-3" onMouseMove={handleMouse}>
            <BentoCard className="col-span-12 flex min-h-[200px] flex-col justify-end p-8 pt-32 md:pt-8">
              <img
                src="/images/arc.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-40 w-full object-cover mask-b-from-55% md:h-full md:mask-none"
                style={{ objectPosition: "center 70%" }}
              />
              {/* Progressive blur layer — blurs from 45% downward */}
              <div className="absolute inset-0" style={{
                maskImage: "linear-gradient(to bottom, transparent 45%, black 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent 45%, black 100%)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
              }} />
              {/* Fade-to-background gradient — matches site bg color #f5f4f0 */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to bottom, transparent 35%, rgba(245,244,240,0.3) 50%, rgba(245,244,240,0.75) 65%, rgba(245,244,240,0.95) 80%, rgb(245,244,240) 100%)",
                }}
              />
              <p className="relative max-w-2xl text-pretty text-lg font-light leading-relaxed md:text-xl">
                Infrastructure-oriented technologies designed to support trusted digital interactions and scalable trust frameworks for modern digital systems.
              </p>
            </BentoCard>

            {[
              {
                icon: BadgeCheck,
                title: "Secure verification",
                description: "Verification layers designed to authenticate entities and environments with minimal personal data exposure.",
              },
              {
                icon: LockKeyhole,
                title: "Privacy-conscious architecture",
                description: "Systems engineered from first principles to minimise unnecessary data exposure.",
              },
              {
                icon: Shield,
                title: "Digital risk protection",
                description: "Risk reduction frameworks covering payments, communication, commerce and public infrastructure.",
              },
            ].map(({ icon: Icon, title, description }, index) => (
              <BentoCard key={title} className="col-span-12 min-h-[200px] p-8 md:col-span-4 md:p-5 lg:p-8" delay={120 + index * 40}>
                <div className="mb-5 flex size-10 items-center justify-center rounded-xl border border-current/10">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-balance text-lg font-light">{title}</h3>
                <p className="text-pretty text-sm leading-relaxed opacity-70">{description}</p>
              </BentoCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY ────────────────────────────────────────────────────── */}
      <section aria-label="Technology" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div id="technology" className="max-w-6xl mx-auto">
          <div className="mb-16">
            <PixelIcon type="platform" size={40} />
            <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              {"Technology direction"}
            </RevealText>
          </div>
          <TechnologyCards />
        </div>
      </section>

      {/* ── PHILOSOPHY ───────────────────────────────────────────────────── */}
      <section aria-label="Philosophy" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] overflow-hidden">
        <div id="philosophy" className="max-w-6xl mx-auto scroll-mt-24">
          <div className="mb-16">
            <PixelIcon type="workflow" size={40} />
            <div className="mt-4"><Tag>PHILOSOPHY</Tag></div>
            <RevealText className="mt-5 text-balance text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              {"Rethinking digital security"}
            </RevealText>
            <p className="mt-5 text-pretty text-lg font-light leading-relaxed md:text-xl">Security should protect people without watching them.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3" onMouseMove={handleMouse}>
            {[
              {
                title: "Privacy-conscious",
                description: "Security without mass surveillance. Minimal data dependency is a design goal behind every architecture decision.",
                delay: 0,
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/define-5aafAmGBrxZpOqJ3XLHY3n3qzC2I5K.png",
              },
              {
                title: "Infrastructure-driven",
                description: "Security as a foundational layer of digital systems, not a bolt-on product.",
                delay: 80,
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/compose-5RT5VR4f1Y3GoFmovqTKLTG4UXp3g2.png",
              },
              {
                title: "Trust-centric by design",
                description: "Every system and protocol decision begins and ends with trust that can be measured and verified.",
                delay: 140,
                image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/test-zm8guZwxJHtwWsJ7XO4B0CF7GzlNK8.png",
              },
            ].map(({ title, description, delay, image }) => (
              <BentoCard key={title} className="relative overflow-hidden flex flex-col min-h-[320px]" delay={delay}>
                <img src={image} alt="" loading="lazy" className="absolute inset-x-0 top-0 h-56 w-full object-cover object-top pointer-events-none [mask-image:linear-gradient(to_bottom,black_30%,transparent_80%)]" />
                <div className="relative px-7 pb-7 pt-44 md:px-5 lg:px-7">
                  <h3 className="text-balance text-xl lg:text-2xl font-light mb-3">{title}</h3>
                  <p className="text-pretty text-sm opacity-70 leading-relaxed">{description}</p>
                </div>
              </BentoCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISION ────────────────────────────────────────────────────────── */}
      <section aria-label="Vision" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div id="vision" className="max-w-6xl mx-auto text-left scroll-mt-24">
          <span className="inline-flex rounded-full bg-current/5 px-3 py-1 text-sm tracking-wide">Vision</span>
          <RevealText className="mt-5 max-w-4xl text-balance text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
            {"Digital protection should strengthen trust, not compromise privacy."}
          </RevealText>
          <div className="mt-8 max-w-3xl text-pretty text-base md:text-lg font-light leading-relaxed">
            <p>Sanharini aims to contribute toward the next generation of trusted digital infrastructure emerging from India, enabling safer, privacy-conscious and resilient digital ecosystems for citizens, businesses and institutions.</p>
            <p className="mt-5">India&apos;s digital growth spans payments, communication, commerce, public infrastructure and citizen services. Sanharini is being built with the conviction that Bharat needs security infrastructure designed for its own digital realities.</p>
          </div>
        </div>
      </section>

      {/* ── THREAT INTELLIGENCE ──────────────────────────────────────────── */}
      <ThreatIntelligenceSection />

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section aria-label="Contact us" className="relative py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] overflow-hidden">
        {/* Glass panels image — anchored to bottom center */}
        <img
          src="/images/footer.png"
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full object-cover object-bottom pointer-events-none select-none"
          style={{ opacity: 0.85 }}
        />
        {/* Progressive blur from bottom — blends into site bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            maskImage: "linear-gradient(to top, transparent 0%, black 55%)",
            WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 55%)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
          }}
        />
        {/* Colour fade from bottom to site bg #f5f4f0 */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgb(245,244,240) 0%, rgba(245,244,240,0.92) 18%, rgba(245,244,240,0.55) 35%, transparent 55%)",
          }}
        />
        <div id="contact" className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05] mb-4">Contact us</h2>
          <p className="text-pretty text-base font-light leading-relaxed mb-7">Interested in what we&apos;re building? Send us a message.</p>
          <ContactForm />
        </div>
      </section>


      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-foreground/10 px-6 py-10 text-sm text-foreground md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <span className="font-pixel tracking-[0.25em]">SANHARINI</span>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 lg:gap-x-8">
              {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map(link => (
                <a key={link.href} href={link.href} className="tracking-wide text-foreground/80 transition-colors hover:text-foreground hover:underline underline-offset-4">{link.label}</a>
              ))}
            </nav>
          </div>
          <div className="mt-8 border-t border-foreground/10 pt-6">
            <div className="flex flex-col justify-between gap-2 text-foreground/75 sm:flex-row">
              <span>© 2027 Sanharini Private Limited</span>
              <span>Built in Bharat. Built for Bharat.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
