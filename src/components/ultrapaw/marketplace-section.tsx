'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Star, MapPin } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useUltraPawStore, type ServiceFilter } from '@/store/ultrapaw-store'

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface ServiceProvider {
  id: string
  name: string
  specialty: string
  rating: number
  location: string
  tags: string[]
  price: string
  filter: ServiceFilter
}

const providers: ServiceProvider[] = [
  {
    id: '1',
    name: 'João Silva',
    specialty: 'Dog Walker',
    rating: 4.9,
    location: 'Lisboa, PT',
    tags: ['Cães Grandes', 'Parques'],
    price: '€25/h',
    filter: 'dog-walker',
  },
  {
    id: '2',
    name: 'Ana Costa',
    specialty: 'Hotel Canino',
    rating: 4.8,
    location: 'Porto, PT',
    tags: ['Luxo', 'Cães & Gatos'],
    price: '€45/noite',
    filter: 'hotel',
  },
  {
    id: '3',
    name: 'Dr. Ricardo Mendes',
    specialty: 'Veterinário',
    rating: 5.0,
    location: 'Torres Vedras, PT',
    tags: ['Urgências', 'Vacinas'],
    price: '€60/consulta',
    filter: 'vet',
  },
  {
    id: '4',
    name: 'Carolina Santos',
    specialty: 'Treinadora',
    rating: 4.7,
    location: 'São Paulo, BR',
    tags: ['Agressividade', 'Filhotes'],
    price: 'R$180/sessão',
    filter: 'trainer',
  },
  {
    id: '5',
    name: 'Pet Spa Elite',
    specialty: 'Grooming',
    rating: 4.9,
    location: 'Rio de Janeiro, BR',
    tags: ['Banho', 'Tosa Higiênica'],
    price: 'R$120/sessão',
    filter: 'grooming',
  },
  {
    id: '6',
    name: 'Miguel Ferreira',
    specialty: 'Dog Walker & Petsitter',
    rating: 4.6,
    location: 'Cascais, PT',
    tags: ['Petsitting', 'Passeios'],
    price: '€20/h',
    filter: 'dog-walker',
  },
]

/* ------------------------------------------------------------------ */
/*  Filter pills config                                                */
/* ------------------------------------------------------------------ */

const filters: { label: string; value: ServiceFilter }[] = [
  { label: 'Todos', value: 'all' },
  { label: 'Dog Walker', value: 'dog-walker' },
  { label: 'Hotel Canino', value: 'hotel' },
  { label: 'Veterinário', value: 'vet' },
  { label: 'Treinador', value: 'trainer' },
  { label: 'Grooming', value: 'grooming' },
]

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function getInitials(name: string): string {
  const parts = name.replace(/"/g, '').split(' ').filter(Boolean)
  if (parts.length === 1) return parts[0][0]
  const first = parts[0][0]
  const last = parts[parts.length - 1][0]
  return (first + last).toUpperCase()
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating - fullStars >= 0.5

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={
            i < fullStars
              ? 'fill-ultra-amber-light text-ultra-amber'
              : i === fullStars && hasHalf
                ? 'fill-ultra-amber-light/50 text-ultra-amber'
                : 'fill-ultra-border text-ultra-border'
          }
        />
      ))}
      <span className="ml-1 text-sm font-medium text-ultra-text">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Service Card                                                       */
/* ------------------------------------------------------------------ */

function ServiceCard({ provider }: { provider: ServiceProvider }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ scale: 1.03 }}
      className="group bg-white rounded-3xl p-5 flex flex-col gap-4 shadow-warm hover:shadow-warm-lg border border-ultra-border-light transition-shadow duration-300"
    >
      {/* Header: Avatar + Name + Price */}
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12 shrink-0">
          <AvatarFallback className="gradient-violet text-white font-bold text-sm">
            {getInitials(provider.name)}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-ultra-text truncate">
            {provider.name}
          </h3>
          <p className="text-ultra-text-muted text-sm truncate">
            {provider.specialty}
          </p>
        </div>

        <span className="shrink-0 font-mono text-ultra-amber text-sm font-semibold">
          {provider.price}
        </span>
      </div>

      {/* Star Rating */}
      <StarRating rating={provider.rating} />

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {provider.tags.map((tag) => (
          <span
            key={tag}
            className="bg-ultra-violet-soft text-ultra-violet rounded-full px-3 py-1 text-xs font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Location */}
      <div className="flex items-center gap-1.5 text-ultra-text-muted">
        <MapPin size={14} className="shrink-0" />
        <span className="font-mono text-xs">{provider.location}</span>
      </div>

      {/* CTA */}
      <button className="mt-auto w-full gradient-violet text-white font-semibold text-sm rounded-full py-2.5 transition-all duration-200 hover:shadow-lg hover:shadow-ultra-violet/20 active:scale-[0.97]">
        Agendar / Contactar
      </button>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Marketplace Section                                                */
/* ------------------------------------------------------------------ */

export function MarketplaceSection() {
  const serviceFilter = useUltraPawStore((s) => s.serviceFilter)
  const setServiceFilter = useUltraPawStore((s) => s.setServiceFilter)

  const filtered =
    serviceFilter === 'all'
      ? providers
      : providers.filter((p) => p.filter === serviceFilter)

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-ultra-warm">
      <div className="mx-auto max-w-7xl">
        {/* ── Header ── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-ultra-text tracking-tight">
              Marketplace de Serviços
            </h2>
            <p className="mt-2 text-ultra-text-muted text-lg">
              Profissionais de confiança para o seu melhor amigo.
            </p>
          </div>

          <button className="gradient-violet shrink-0 text-white font-semibold text-sm rounded-full px-6 py-2.5 transition-all duration-200 hover:shadow-lg hover:shadow-ultra-violet/20 active:scale-[0.97]">
            Anunciar Serviço
          </button>
        </div>

        {/* ── Filter Bar ── */}
        <div className="mb-8 overflow-x-auto scrollbar-none">
          <div className="flex gap-2 pb-2">
            {filters.map((f) => {
              const isActive = serviceFilter === f.value
              return (
                <button
                  key={f.value}
                  onClick={() => setServiceFilter(f.value)}
                  className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'gradient-violet text-white shadow-md shadow-ultra-violet/20'
                      : 'bg-white text-ultra-text-muted border border-ultra-border hover:text-ultra-text hover:border-ultra-violet/30'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Service Cards Grid ── */}
        <div className="overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((provider) => (
                <ServiceCard key={provider.id} provider={provider} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-ultra-text-muted">
            <p className="text-lg">Nenhum serviço encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </section>
  )
}