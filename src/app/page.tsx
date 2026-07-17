'use client'

import { Header } from '@/components/ultrapaw/header'
import { HeroSection } from '@/components/ultrapaw/hero-section'
import { BentoGrid } from '@/components/ultrapaw/bento-grid'
import { MarketplaceSection } from '@/components/ultrapaw/marketplace-section'
import { ContentEngineSection } from '@/components/ultrapaw/content-engine'
import { Footer } from '@/components/ultrapaw/footer'
import { PipocaChat } from '@/components/ultrapaw/pipoca-chat'
import { LegalPagesModal } from '@/components/ultrapaw/legal-pages'
import { CartDrawer } from '@/components/ultrapaw/cart-drawer'
import { CheckoutModal } from '@/components/ultrapaw/checkout-modal'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-ultra-cream">
      <Header />

      <main className="flex-1">
        <HeroSection />

        <div id="store">
          <BentoGrid />
        </div>

        <div id="services">
          <MarketplaceSection />
        </div>

        <div id="blog">
          <ContentEngineSection />
        </div>
      </main>

      <div className="mt-auto">
        <Footer />
      </div>

      <PipocaChat />
      <LegalPagesModal />
      <CartDrawer />
      <CheckoutModal />
    </div>
  )
}