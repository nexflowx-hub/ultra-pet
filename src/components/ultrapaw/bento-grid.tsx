'use client'

import { motion } from 'framer-motion'
import { Wifi, Cpu, MapPin, Crown, Sparkles, Leaf, Monitor, Gift, Plus } from 'lucide-react'
import { useUltraPawStore, type CategoryFilter } from '@/store/ultrapaw-store'
import { useMemo } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Product {
  id: string
  name: string
  pricePT: number
  priceBR: number
}

type AccentKey = 'emerald' | 'amber' | 'violet' | 'silver'

interface BentoBlock {
  category: CategoryFilter
  colSpanClass: string
  rowSpanClass: string
  accent: AccentKey
  icons: React.ReactNode
  title: string
  description: string
  products: Product[]
  badge?: string
  dashedBorder?: boolean
  disabled?: boolean
  image?: string
  imagePosition?: 'top' | 'left'
  accentLine?: 'left' | 'top'
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const FILTER_OPTIONS: { label: string; value: CategoryFilter }[] = [
  { label: 'Todos', value: 'all' },
  { label: 'Pet Tech', value: 'pet-tech' },
  { label: 'Design Gear', value: 'design-gear' },
  { label: 'Eco-Nutrition', value: 'eco-nutrition' },
  { label: 'PC & Tech', value: 'pc-tech' },
  { label: 'Gift Cards', value: 'gift-cards' },
]

const ACCENT_MAP: Record<
  AccentKey,
  {
    text: string
    border: string
    gradientText: string
    iconBg: string
    btnBg: string
    accentLineClass: string
    badgeBg: string
    badgeText: string
  }
> = {
  emerald: {
    text: 'text-ultra-emerald',
    border: 'border-ultra-emerald/20',
    gradientText: 'text-gradient-emerald',
    iconBg: 'bg-ultra-emerald-soft',
    btnBg: 'bg-ultra-emerald/10 hover:bg-ultra-emerald/20 text-ultra-emerald',
    accentLineClass: 'bg-ultra-emerald',
    badgeBg: 'bg-ultra-emerald-soft',
    badgeText: 'text-ultra-emerald',
  },
  amber: {
    text: 'text-ultra-amber',
    border: 'border-ultra-amber/20',
    gradientText: 'text-gradient-amber',
    iconBg: 'bg-ultra-amber-soft',
    btnBg: 'bg-ultra-amber/10 hover:bg-ultra-amber/20 text-ultra-amber',
    accentLineClass: 'bg-ultra-amber',
    badgeBg: 'bg-ultra-amber-soft',
    badgeText: 'text-ultra-amber',
  },
  violet: {
    text: 'text-ultra-violet',
    border: 'border-ultra-violet/20',
    gradientText: 'text-gradient-violet',
    iconBg: 'bg-ultra-violet-soft',
    btnBg: 'bg-ultra-violet/10 hover:bg-ultra-violet/20 text-ultra-violet',
    accentLineClass: 'bg-ultra-violet',
    badgeBg: 'bg-ultra-violet-soft',
    badgeText: 'text-ultra-violet',
  },
  silver: {
    text: 'text-ultra-text',
    border: 'border-ultra-border-light',
    gradientText: '',
    iconBg: 'bg-ultra-warm',
    btnBg: 'bg-ultra-warm hover:bg-ultra-sand text-ultra-text-secondary',
    accentLineClass: 'bg-ultra-border',
    badgeBg: 'bg-ultra-warm',
    badgeText: 'text-ultra-text-muted',
  },
}

// ---------------------------------------------------------------------------
// ProductCard
// ---------------------------------------------------------------------------

function ProductCard({
  product,
  accent,
  currencySymbol,
  region,
  disabled,
}: {
  product: Product
  accent: AccentKey
  currencySymbol: string
  region: 'PT' | 'BR'
  disabled?: boolean
}) {
  const addToCart = useUltraPawStore((s) => s.addToCart)
  const price = region === 'PT' ? product.pricePT : product.priceBR
  const styles = ACCENT_MAP[accent]

  const formattedPrice = new Intl.NumberFormat(region === 'PT' ? 'pt-PT' : 'pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price)

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-ultra-border-light bg-ultra-surface p-3">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ultra-text">
          {product.name}
        </p>
        <p className="font-mono text-sm text-ultra-text-muted">
          {currencySymbol}{' '}
          {formattedPrice}
        </p>
      </div>
      <motion.button
        whileHover={disabled ? {} : { scale: 1.1 }}
        whileTap={disabled ? {} : { scale: 0.9 }}
        onClick={(e) => {
          e.stopPropagation()
          if (disabled) return
          addToCart({
            id: product.id,
            name: product.name,
            price,
            quantity: 1,
            category: '',
          })
        }}
        disabled={disabled}
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
          disabled ? 'cursor-not-allowed opacity-30' : styles.btnBg
        }`}
        aria-label={`Adicionar ${product.name} ao carrinho`}
      >
        <Plus className="h-3.5 w-3.5" />
      </motion.button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const blockVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
}

// ---------------------------------------------------------------------------
// BentoGrid
// ---------------------------------------------------------------------------

export function BentoGrid() {
  const categoryFilter = useUltraPawStore((s) => s.categoryFilter)
  const setCategoryFilter = useUltraPawStore((s) => s.setCategoryFilter)
  const region = useUltraPawStore((s) => s.region)
  const currencySymbol = useUltraPawStore((s) => s.currencySymbol)

  const blocks: BentoBlock[] = useMemo(
    () => [
      // BLOCK 1 — Pet Tech (largest block)
      {
        category: 'pet-tech',
        colSpanClass: 'md:col-span-2 lg:col-span-2',
        rowSpanClass: 'md:row-span-2 lg:row-span-2',
        accent: 'emerald',
        icons: (
          <div className="flex items-center gap-2">
            <Wifi className="h-5 w-5 text-ultra-emerald" />
            <Cpu className="h-5 w-5 text-ultra-mint" />
            <MapPin className="h-5 w-5 text-ultra-emerald" />
          </div>
        ),
        title: 'Pet Tech',
        description:
          'Comedouros automáticos, fontes inteligentes e localizadores GPS para o seu companheiro.',
        products: [
          { id: 'smart-feeder-pro', name: 'SmartFeeder Pro', pricePT: 89.9, priceBR: 449.9 },
          { id: 'aquaflow-fountain', name: 'AquaFlow Fountain', pricePT: 59.9, priceBR: 299.9 },
          { id: 'gps-tracker-x1', name: 'GPS Tracker X1', pricePT: 129.9, priceBR: 649.9 },
        ],
        image: '/images/pet-tech.png',
        imagePosition: 'top',
      },
      // BLOCK 2 — Design Gear
      {
        category: 'design-gear',
        colSpanClass: 'md:col-span-1 lg:col-span-1',
        rowSpanClass: 'md:row-span-2 lg:row-span-2',
        accent: 'silver',
        icons: (
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-ultra-text" />
            <Sparkles className="h-5 w-5 text-ultra-text-muted" />
          </div>
        ),
        title: 'Design Gear',
        description:
          'Camas minimalistas, coleiras de alta costura e acessórios estéticos.',
        products: [
          { id: 'milano-bed', name: 'Milano Bed', pricePT: 149.9, priceBR: 749.9 },
          { id: 'couture-leash', name: 'Couture Leash', pricePT: 79.9, priceBR: 399.9 },
        ],
        image: '/images/design-gear.png',
        imagePosition: 'top',
      },
      // BLOCK 3 — Eco-Nutrition
      {
        category: 'eco-nutrition',
        colSpanClass: 'md:col-span-1 lg:col-span-1',
        rowSpanClass: 'md:row-span-1 lg:row-span-1',
        accent: 'amber',
        icons: <Leaf className="h-5 w-5 text-ultra-amber" />,
        title: 'Eco-Nutrition',
        description:
          'Ração biológica, snacks desidratados e suplementação natural.',
        products: [
          { id: 'biomeal-organic', name: 'BioMeal Organic', pricePT: 44.9, priceBR: 224.9 },
        ],
        image: '/images/eco-nutrition.png',
        imagePosition: 'left',
        accentLine: 'left',
      },
      // BLOCK 4 — PC & Tech
      {
        category: 'pc-tech',
        colSpanClass: 'md:col-span-1 lg:col-span-1',
        rowSpanClass: 'md:row-span-1 lg:row-span-1',
        accent: 'violet',
        icons: <Monitor className="h-5 w-5 text-ultra-violet" />,
        title: 'PC & Tech',
        description: 'Câmaras inteligentes e gadgets de casa automatizada.',
        products: [
          { id: 'petcam-360', name: 'PetCam 360°', pricePT: 199.9, priceBR: 999.9 },
        ],
        image: '/images/pc-tech.png',
        imagePosition: 'left',
        accentLine: 'left',
      },
      // BLOCK 5 — Gift Cards (full-width bottom row on lg)
      {
        category: 'gift-cards',
        colSpanClass: 'md:col-span-2 lg:col-span-4',
        rowSpanClass: 'md:row-span-1 lg:row-span-1',
        accent: 'amber',
        icons: <Gift className="h-5 w-5 text-ultra-amber-light" />,
        title: 'Gift Cards',
        description: 'Cartões de marcas parceiras e serviços digitais.',
        products: [],
        badge: 'Em Breve',
        dashedBorder: true,
        disabled: true,
      },
    ],
    [],
  )

  return (
    <section className="w-full px-4 py-20 md:px-8 lg:px-16">
      {/* --------------------------------------------------------------- */}
      {/* Header                                                          */}
      {/* --------------------------------------------------------------- */}
      <div className="mb-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold tracking-tight text-ultra-text md:text-4xl lg:text-5xl"
        >
          O Ecossistema{' '}
          <span className="text-gradient-emerald">UltraPet</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-3 text-base text-ultra-text-muted md:text-lg"
        >
          Tudo o que o seu pet precisa, num só lugar.
        </motion.p>
      </div>

      {/* --------------------------------------------------------------- */}
      {/* Filter Bar                                                      */}
      {/* --------------------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8 flex flex-wrap items-center justify-center gap-2 md:gap-3"
      >
        {FILTER_OPTIONS.map((opt) => {
          const isActive = categoryFilter === opt.value
          return (
            <motion.button
              key={opt.value}
              onClick={() => setCategoryFilter(opt.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                isActive
                  ? 'bg-ultra-emerald text-white'
                  : 'bg-ultra-warm text-ultra-text-muted hover:text-ultra-text'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="ultrapaw-filter-highlight"
                  className="absolute inset-0 rounded-full bg-ultra-emerald"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </motion.button>
          )
        })}
      </motion.div>

      {/* --------------------------------------------------------------- */}
      {/* Bento Grid                                                      */}
      {/* --------------------------------------------------------------- */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {blocks.map((block) => {
          const styles = ACCENT_MAP[block.accent]
          const isMatch =
            categoryFilter === 'all' || categoryFilter === block.category

          const blockOpacity = isMatch
            ? block.disabled
              ? 'opacity-50'
              : 'opacity-100'
            : 'opacity-30'

          // Determine if this is a "top image" block or "left image" block
          const isTopImage = block.imagePosition === 'top'
          const isLeftImage = block.imagePosition === 'left'

          return (
            <motion.div
              key={block.category}
              variants={blockVariants}
              whileHover={block.disabled ? {} : { scale: 1.02 }}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-ultra-border-light bg-white p-0 transition-shadow duration-500 ${
                block.disabled ? 'bg-ultra-warm' : ''
              } ${block.colSpanClass} ${block.rowSpanClass} ${
                block.disabled ? '' : 'shadow-warm hover:shadow-warm-lg'
              } ${block.dashedBorder ? 'border-dashed' : ''} ${blockOpacity}`}
            >
              {/* Badge (top-right pill) */}
              {block.badge && (
                <span className="absolute right-4 top-4 z-20 rounded-full bg-ultra-amber-soft px-3 py-1 text-xs font-medium text-ultra-amber-light">
                  {block.badge}
                </span>
              )}

              {/* Accent line for left-image blocks */}
              {block.accentLine && (
                <div
                  className={`absolute left-0 top-0 h-full w-1 rounded-l-3xl ${styles.accentLineClass}`}
                />
              )}

              {/* ----------------------------------------------------------------- */}
              {/* BLOCK 1 & 2: Top image layout                                     */}
              {/* ----------------------------------------------------------------- */}
              {isTopImage && block.image && (
                <>
                  {/* Top half — image */}
                  <div className="relative h-48 w-full overflow-hidden rounded-t-3xl md:h-56 lg:h-64">
                    <img
                      src={block.image}
                      alt={block.title}
                      className="h-full w-full object-cover"
                    />
                    {/* Subtle gradient overlay at bottom of image */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/80 to-transparent" />
                  </div>

                  {/* Bottom half — content */}
                  <div className="flex flex-1 flex-col gap-3 p-5 lg:p-6">
                    {/* Icon container */}
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${styles.iconBg}`}
                    >
                      {block.icons}
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-xl font-bold tracking-tight ${
                        styles.gradientText || styles.text
                      }`}
                    >
                      {block.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm leading-relaxed text-ultra-text-muted">
                      {block.description}
                    </p>

                    {/* Product cards */}
                    {block.products.length > 0 && (
                      <div className="mt-auto flex flex-col gap-2 pt-2">
                        {block.products.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            accent={block.accent}
                            currencySymbol={currencySymbol}
                            region={region}
                            disabled={block.disabled}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* ----------------------------------------------------------------- */}
              {/* BLOCK 3 & 4: Left image layout (side-by-side)                     */}
              {/* ----------------------------------------------------------------- */}
              {isLeftImage && block.image && (
                <div className="flex h-full flex-row gap-4 p-5 lg:p-6">
                  {/* Left side — image (~40% width) */}
                  <div className="relative flex w-[40%] shrink-0 overflow-hidden rounded-2xl">
                    <img
                      src={block.image}
                      alt={block.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Right side — content */}
                  <div className="flex flex-1 flex-col gap-2">
                    {/* Icon container */}
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${styles.iconBg}`}
                    >
                      {block.icons}
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-lg font-bold tracking-tight ${
                        styles.gradientText || styles.text
                      }`}
                    >
                      {block.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs leading-relaxed text-ultra-text-muted">
                      {block.description}
                    </p>

                    {/* Product cards */}
                    {block.products.length > 0 && (
                      <div className="mt-auto flex flex-col gap-2 pt-1">
                        {block.products.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            accent={block.accent}
                            currencySymbol={currencySymbol}
                            region={region}
                            disabled={block.disabled}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------------- */}
              {/* BLOCK 5: Gift Cards (no image, coming soon)                       */}
              {/* ----------------------------------------------------------------- */}
              {!block.image && (
                <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
                  {/* Icon container */}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles.iconBg}`}
                  >
                    {block.icons}
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-xl font-bold tracking-tight ${
                      styles.gradientText || styles.text
                    }`}
                  >
                    {block.title}
                  </h3>

                  {/* Description */}
                  <p className="max-w-md text-sm leading-relaxed text-ultra-text-muted">
                    {block.description}
                  </p>

                  {/* Empty / coming-soon state */}
                  <div className="mt-2 flex w-full items-center justify-center rounded-xl border border-dashed border-ultra-border py-6">
                    <p className="text-xs text-ultra-text-muted">
                      Em breve disponível
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}

export default BentoGrid