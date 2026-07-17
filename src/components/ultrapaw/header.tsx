'use client'

import { motion } from 'framer-motion'
import { ShoppingCart, Menu, MapPin } from 'lucide-react'
import { useUltraPawStore, type Region } from '@/store/ultrapaw-store'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Store', href: '#store' },
  { label: 'Serviços', href: '#services' },
  { label: 'Ultra Intel', href: '#blog' },
] as const

const regions: { code: Region; flag: string; currency: string }[] = [
  { code: 'PT', flag: '\u{1F1F5}\u{1F1F9}', currency: 'EUR' },
  { code: 'BR', flag: '\u{1F1E7}\u{1F1F7}', currency: 'BRL' },
]

export function Header() {
  const region = useUltraPawStore((s) => s.region)
  const setRegion = useUltraPawStore((s) => s.setRegion)
  const cartCount = useUltraPawStore((s) => s.cartCount())
  const mobileMenuOpen = useUltraPawStore((s) => s.mobileMenuOpen)
  const setMobileMenuOpen = useUltraPawStore((s) => s.setMobileMenuOpen)
  const setCartDrawerOpen = useUltraPawStore((s) => s.setCartDrawerOpen)

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-ultra-border">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* ── Left: Logo + Region Selector ── */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5">
            <div className="gradient-emerald flex h-9 w-9 items-center justify-center rounded-xl">
              <svg
                viewBox="0 0 24 30"
                className="h-5 w-5 text-white"
                fill="currentColor"
                aria-hidden="true"
              >
                <ellipse cx="8" cy="5" rx="2.2" ry="2.6" />
                <ellipse cx="16" cy="5" rx="2.2" ry="2.6" />
                <ellipse cx="4.5" cy="10" rx="1.8" ry="2.2" />
                <ellipse cx="19.5" cy="10" rx="1.8" ry="2.2" />
                <path d="M7 13c0-2.2 2-4 5-4s5 1.8 5 4c0 2.7-2.5 4.5-5 4.5s-5-1.8-5-4.5z" />
                <text x="12" y="27" textAnchor="middle" fontWeight="bold" fontSize="7" fill="currentColor">UP</text>
              </svg>
            </div>
            <span className="hidden sm:inline">
              <span className="text-lg font-bold text-ultra-text">UltraPet</span>
              <span className="text-lg text-ultra-text-muted">.Top</span>
            </span>
          </a>

          {/* Region Selector */}
          <div className="relative flex items-center gap-0.5 rounded-full bg-ultra-sand p-0.5">
            {regions.map((r) => {
              const isActive = region === r.code
              return (
                <button
                  key={r.code}
                  onClick={() => setRegion(r.code)}
                  className={cn(
                    'relative z-10 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    isActive
                      ? 'text-white'
                      : 'text-ultra-text-secondary hover:text-ultra-text'
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="region-pill"
                      className="gradient-emerald absolute inset-0 rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>
                      {r.flag} {r.code} / {r.currency}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Center/Right: Desktop Nav ── */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ultra-text-muted transition-colors hover:bg-ultra-warm hover:text-ultra-emerald"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#advertise"
            className="gradient-emerald ml-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Anunciar
          </a>
        </nav>

        {/* ── Right: Cart + Mobile Menu ── */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ultra-text-muted transition-colors hover:bg-ultra-warm hover:text-ultra-emerald"
            aria-label="Abrir carrinho"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="gradient-emerald absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
              >
                {cartCount > 99 ? '99+' : cartCount}
              </motion.span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full text-ultra-text-muted transition-colors hover:bg-ultra-warm hover:text-ultra-emerald md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="border-ultra-border bg-ultra-cream text-ultra-text"
            >
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-left">
                  <div className="gradient-emerald flex h-8 w-8 items-center justify-center rounded-lg">
                    <svg
                      viewBox="0 0 24 30"
                      className="h-4 w-4 text-white"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <ellipse cx="8" cy="5" rx="2.2" ry="2.6" />
                      <ellipse cx="16" cy="5" rx="2.2" ry="2.6" />
                      <ellipse cx="4.5" cy="10" rx="1.8" ry="2.2" />
                      <ellipse cx="19.5" cy="10" rx="1.8" ry="2.2" />
                      <path d="M7 13c0-2.2 2-4 5-4s5 1.8 5 4c0 2.7-2.5 4.5-5 4.5s-5-1.8-5-4.5z" />
                      <text x="12" y="27" textAnchor="middle" fontWeight="bold" fontSize="7" fill="currentColor">UP</text>
                    </svg>
                  </div>
                  <span className="font-bold text-ultra-text">UltraPet</span>
                  <span className="text-ultra-text-muted">.Top</span>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-1 px-4 pt-2">
                {/* Region selector in mobile */}
                <div className="mb-4 flex items-center gap-0.5 rounded-full bg-ultra-sand p-0.5">
                  {regions.map((r) => {
                    const isActive = region === r.code
                    return (
                      <button
                        key={r.code}
                        onClick={() => setRegion(r.code)}
                        className={cn(
                          'relative z-10 flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium transition-colors',
                          isActive
                            ? 'text-white'
                            : 'text-ultra-text-secondary hover:text-ultra-text'
                        )}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="region-pill-mobile"
                            className="gradient-emerald absolute inset-0 rounded-full"
                            transition={{
                              type: 'spring',
                              stiffness: 400,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <MapPin className="h-3 w-3" />
                          {r.flag} {r.code} / {r.currency}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {navLinks.map((link, i) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="rounded-lg px-3 py-3 text-base font-medium text-ultra-text-muted transition-colors hover:bg-ultra-warm hover:text-ultra-emerald"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}

                <SheetClose asChild>
                  <a
                    href="#advertise"
                    className="gradient-emerald mt-4 rounded-full px-5 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Anunciar
                  </a>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}