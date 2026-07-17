'use client'

import { motion, type Variants } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'

/* ─── Animation Variants ─── */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const customEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

const fadeFromLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: customEase },
  },
}

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: customEase },
  },
}

const pillFadeIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: customEase, delay: 1.2 + i * 0.15 },
  }),
}

/* ─── Hero Section ─── */

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-28">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:gap-8">
        {/* ── Left: Text Content (55%) ── */}
        <motion.div
          className="flex w-full flex-col items-start gap-6 lg:w-[55%]"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={fadeFromLeft}>
            <span className="inline-flex items-center gap-2 rounded-full bg-ultra-emerald-soft px-4 py-1.5 text-xs font-semibold tracking-wide text-ultra-emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-ultra-emerald" />
              Pet Tech &bull; Design &bull; Marketplace
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeFromLeft}
            className="text-5xl font-bold leading-[1.1] tracking-tight text-ultra-text md:text-7xl"
          >
            A Pr&oacute;xima Gera&ccedil;&atilde;o do{' '}
            <span className="text-gradient-emerald">Cuidado Animal</span>.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeFromLeft}
            className="max-w-xl text-lg leading-relaxed text-ultra-text-muted md:text-xl"
          >
            Tecnologia de ponta e estilo de vida premium para quem trata o seu
            pet como merece.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeFromLeft}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#store"
              className="gradient-emerald inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Explorar Loja
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-ultra-border bg-ultra-warm px-6 py-3 text-sm font-semibold text-ultra-text transition-colors hover:bg-ultra-sand"
            >
              <Search className="h-4 w-4 text-ultra-emerald" />
              Marketplace de Servi&ccedil;os
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={fadeFromLeft}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-ultra-text-muted"
          >
            <span className="flex items-center gap-1.5">
              {'\u{1F1F5}\u{1F1F9}'} Sede em Portugal
            </span>
            <span className="h-3 w-px bg-ultra-border" />
            <span className="flex items-center gap-1.5">
              {'\u{1F512}'} Pagamento Seguro
            </span>
            <span className="h-3 w-px bg-ultra-border" />
            <span className="flex items-center gap-1.5">
              {'\u{1F30D}'} Envio Internacional
            </span>
          </motion.div>
        </motion.div>

        {/* ── Right: Hero Image (45%) ── */}
        <motion.div
          className="w-full lg:w-[45%]"
          variants={scaleIn}
          initial="hidden"
          animate="visible"
        >
          <div className="relative min-h-[400px] overflow-hidden rounded-3xl shadow-warm-lg sm:min-h-[500px] lg:min-h-[560px]">
            {/* Hero Dog Image */}
            <img
              src="/images/hero-dog.png"
              alt="Happy pet wearing smart tech collar"
              className="h-full w-full object-cover"
              loading="eager"
            />

            {/* Bottom Gradient Overlay */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ultra-cream via-ultra-cream/60 to-transparent" />

            {/* Floating Stat Pills */}
            <div className="absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-center gap-3 px-4 sm:bottom-6">
              {[
                { icon: '\u{1F43E}', label: '+2.500 Pets Felizes' },
                { icon: '\u2B50', label: '4.9/5 Avalia\u00e7\u00e3o' },
                { icon: '\u{1F30D}', label: '12+ Pa\u00edses' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass-strong flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ultra-text"
                  variants={pillFadeIn}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                >
                  <span className="text-base">{stat.icon}</span>
                  <span>{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}