'use client'

import { motion } from 'framer-motion'
import {
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ExternalLink,
} from 'lucide-react'
import { useUltraPawStore, type LegalPageId } from '@/store/ultrapaw-store'
import { Separator } from '@/components/ui/separator'

const storeLinks = [
  { label: 'Pet Tech', href: '#store' },
  { label: 'Design Gear', href: '#store' },
  { label: 'Eco-Nutrition', href: '#store' },
  { label: 'PC & Tech', href: '#store' },
  { label: 'Gift Cards', href: '#store' },
]

const supportLinks = [
  { label: 'Política de Devoluções e Reembolsos', legalPage: 'returns' as LegalPageId },
  { label: 'Política de Envios', legalPage: 'shipping' as LegalPageId },
  { label: 'Métodos de Pagamento', legalPage: 'payment-methods' as LegalPageId },
  { label: 'Centro de Ajuda', href: '#' },
]

const legalLinks = [
  { label: 'Política de Privacidade (RGPD/GDPR)', legalPage: 'privacy' as LegalPageId },
  { label: 'Termos e Condições', legalPage: 'terms' as LegalPageId },
  { label: 'Política de Cookies', legalPage: 'cookies' as LegalPageId },
]

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/ultrapet', label: 'Instagram' },
  { icon: Twitter, href: 'https://x.com/ultrapet', label: 'X (Twitter)' },
  { icon: Linkedin, href: 'https://linkedin.com/company/ultrapet', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com/@ultrapet', label: 'YouTube' },
]

const paymentLogos = [
  { src: '/payment-logos/visa.svg', alt: 'Visa', height: 'h-6' },
  { src: '/payment-logos/mastercard.svg', alt: 'Mastercard', height: 'h-6' },
  { src: '/payment-logos/mbway.svg', alt: 'MB WAY', height: 'h-7' },
  { src: '/payment-logos/logo_multibanco.png', alt: 'Multibanco', height: 'h-5' },
  { src: '/payment-logos/google-pay.svg', alt: 'Google Pay', height: 'h-6' },
  { src: '/payment-logos/apple-pay.svg', alt: 'Apple Pay', height: 'h-7' },
  { src: '/payment-logos/pix.svg', alt: 'PIX', height: 'h-6' },
]

const regionDisplay = {
  PT: { flag: '🇵🇹', currency: 'EUR' },
  BR: { flag: '🇧🇷', currency: 'BRL' },
} as const

export function Footer() {
  const region = useUltraPawStore((s) => s.region)
  const setLegalPageOpen = useUltraPawStore((s) => s.setLegalPageOpen)

  const handleLegalClick = (page: LegalPageId) => {
    setLegalPageOpen(page)
  }

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative w-full bg-ultra-surface"
    >
      {/* Gradient top border — emerald to violet (lighter) */}
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, #10B981, #34D399, #8B5CF6, #A78BFA)',
        }}
      />

      {/* Main content */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* ── Column 1: Brand + Company Data ── */}
          <div className="space-y-5">
            {/* Logo */}
            <a href="/" className="inline-flex items-center gap-2">
              <span className="gradient-emerald inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white">
                UP
              </span>
              <span className="text-lg font-bold text-ultra-text">
                UltraPet
              </span>
              <span className="text-lg text-ultra-text-muted">.Top</span>
            </a>

            {/* Tagline */}
            <p className="text-sm text-ultra-text-muted leading-relaxed">
              A Próxima Geração do Cuidado Animal.
            </p>

            {/* Company Data */}
            <div className="space-y-2 rounded-2xl bg-ultra-warm p-4 border border-ultra-border-light">
              <p className="text-xs font-semibold text-ultra-text-secondary">
                Monteiro, Amaro &amp; Correia, Lda
              </p>
              <div className="space-y-1.5 text-xs text-ultra-text-muted">
                <p>NIF: 516454528</p>
                <p>Rua Viscondes do Banho, Nº 9</p>
                <p>3560-181 Sátão, Portugal</p>
              </div>
            </div>

            {/* Social icons — glass-warm pills */}
            <div className="flex items-center gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="bg-ultra-warm glass inline-flex h-9 w-9 items-center justify-center rounded-xl text-ultra-text-muted transition-colors duration-200 hover:text-ultra-emerald"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Loja ── */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-ultra-text">Loja</h3>
            <ul className="space-y-2.5">
              {storeLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-ultra-text-muted transition-colors duration-200 hover:text-ultra-emerald"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Suporte ── */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-ultra-text">Suporte</h3>
            <ul className="space-y-2.5">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  {'legalPage' in item ? (
                    <button
                      onClick={() => handleLegalClick(item.legalPage!)}
                      className="text-sm text-ultra-text-muted transition-colors duration-200 hover:text-ultra-emerald"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="text-sm text-ultra-text-muted transition-colors duration-200 hover:text-ultra-emerald"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Legal ── */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-ultra-text">Legal</h3>
            <ul className="space-y-2.5">
              {legalLinks.map(({ label, legalPage }) => (
                <li key={label}>
                  <button
                    onClick={() => handleLegalClick(legalPage)}
                    className="text-sm text-ultra-text-muted transition-colors duration-200 hover:text-ultra-emerald"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>

            {/* PT-only content */}
            {region === 'PT' && (
              <>
                <Separator className="bg-ultra-border-light" />
                <ul className="space-y-2.5">
                  <li>
                    <a
                      href="https://www.livroreclamacoes.pt"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-ultra-text-muted transition-colors duration-200 hover:text-ultra-emerald"
                    >
                      Livro de Reclamações Digital
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>
                    <p className="text-xs text-ultra-text-muted leading-relaxed">
                      Entidade RAL: Centro de Arbitragem de Conflitos de Consumo
                      de Torres Vedras
                    </p>
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>

        {/* ── Payment Logos Section ── */}
        <Separator className="my-8 bg-ultra-border-light" />
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs font-medium text-ultra-text-muted uppercase tracking-wider">
            Métodos de Pagamento Seguros
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            {paymentLogos.map((logo) => (
              <div
                key={logo.alt}
                className="flex items-center justify-center rounded-lg bg-white p-2 border border-ultra-border-light shadow-sm hover:shadow-warm transition-shadow duration-200"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={`${logo.height} w-auto object-contain`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <p className="text-[10px] text-ultra-text-light">
            Pagamentos processados de forma segura via Stripe • Compliant com PCI DSS
          </p>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-ultra-border-light">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-8">
          {/* Left — Copyright */}
          <p className="text-xs text-ultra-text-muted">
            &copy; {new Date().getFullYear()} UltraPet.Top — Monteiro, Amaro &amp; Correia, Lda
          </p>

          {/* Center — Address */}
          <p className="hidden sm:block font-mono text-xs text-ultra-text-light text-center">
            Rua Viscondes do Banho, Nº 9, 3560-181 Sátão, Portugal
          </p>

          {/* Right — Region indicator */}
          <div className="flex items-center gap-1.5 text-xs text-ultra-text-muted">
            <span>{regionDisplay[region].flag}</span>
            <span>{regionDisplay[region].currency}</span>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}