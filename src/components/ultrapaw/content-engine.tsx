'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Clock, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type CategoryAccent = 'amber' | 'emerald' | 'violet'

interface Article {
  id: string
  title: string
  category: string
  accent: CategoryAccent
  readTime: string
  excerpt: string
  author: string
  date: string
  image: string
  href: string
  featured?: boolean
}

const articles: Article[] = [
  {
    id: '1',
    title: 'Guia Completo: Raças Mais Inteligentes de 2026',
    category: 'Raças',
    accent: 'amber',
    readTime: '8 min de leitura',
    excerpt:
      'Descubra as raças caninas que lideram os rankings de inteligência e aprenda como estimular o potencial cognitivo do seu pet com exercícios, brinquedos interativos e treinos avançados.',
    author: 'Equipa UltraPet',
    date: '28 Fev 2026',
    image: '/images/blog-breeds.png',
    href: '/racas',
    featured: true,
  },
  {
    id: '2',
    title: '5 Gadgets Que Vão Revolucionar o Cuidado Pet',
    category: 'Tecnologia',
    accent: 'emerald',
    readTime: '5 min',
    excerpt:
      'Dos comedouros inteligentes às câmaras com IA, conheça a tecnologia que está mudando a forma como cuidamos dos nossos animais.',
    author: 'Equipa UltraPet',
    date: '25 Fev 2026',
    image: '/images/blog-gadgets.png',
    href: '/gadgets',
  },
  {
    id: '3',
    title: 'Nutrição Natural: O Guia Definitivo',
    category: 'Nutrição',
    accent: 'amber',
    readTime: '6 min',
    excerpt:
      'Superalimentos, dietas biológicas e suplementação: tudo o que precisa de saber para a nutrição ideal do seu pet.',
    author: 'Equipa UltraPet',
    date: '22 Fev 2026',
    image: '/images/blog-nutrition.png',
    href: '/nutricao',
  },
  {
    id: '4',
    title: 'Como Escolher o Veterinário Ideal',
    category: 'Saúde',
    accent: 'violet',
    readTime: '4 min',
    excerpt:
      'Critérios essenciais para selecionar o profissional de saúde certo para o seu companheiro de quatro patas.',
    author: 'Equipa UltraPet',
    date: '20 Fev 2026',
    image: '/images/blog-vet.png',
    href: '/saude',
  },
]

/* ------------------------------------------------------------------ */
/*  Accent badge class helpers                                         */
/* ------------------------------------------------------------------ */

const badgeAccentMap: Record<CategoryAccent, string> = {
  amber: 'bg-ultra-amber-soft text-ultra-amber border-0',
  emerald: 'bg-ultra-emerald-soft text-ultra-emerald border-0',
  violet: 'bg-ultra-violet-soft text-ultra-violet border-0',
}

const titleHoverMap: Record<CategoryAccent, string> = {
  amber: 'group-hover:text-gradient-amber',
  emerald: 'group-hover:text-gradient-emerald',
  violet: 'group-hover:text-gradient-violet',
}

/* ------------------------------------------------------------------ */
/*  Article Card                                                       */
/* ------------------------------------------------------------------ */

function ArticleCard({
  article,
  index,
}: {
  article: Article
  index: number
}) {
  const badgeClasses = badgeAccentMap[article.accent]
  const titleHover = titleHoverMap[article.accent]

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: [0.4, 0, 0.2, 1],
      }}
      whileHover={{ scale: 1.02 }}
      className={`group bg-white rounded-3xl overflow-hidden flex flex-col shadow-warm hover:shadow-warm-lg border border-ultra-border-light transition-shadow duration-300 cursor-pointer ${
        article.featured ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
      onClick={() => window.location.href = article.href}
    >
      {/* Image header */}
      <div className={`relative ${article.featured ? 'h-48 lg:h-64' : 'h-48'}`}>
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          sizes={article.featured
            ? '(max-width: 1024px) 100vw, 66vw'
            : '(max-width: 768px) 100vw, 33vw'
          }
        />
        {/* Soft gradient overlay at bottom for readability */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/80 to-transparent" />
        {/* Category badge overlaid on image */}
        <div className="absolute top-4 left-4">
          <Badge className={`${badgeClasses} text-xs font-semibold rounded-full px-3 py-1`}>
            {article.category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5 lg:p-6">
        <h3
          className={`font-bold text-ultra-text text-lg leading-snug transition-all duration-300 ${titleHover} ${
            article.featured ? 'lg:text-2xl' : ''
          }`}
        >
          {article.title}
        </h3>

        <p className="text-ultra-text-muted text-sm leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>

        {/* Read time */}
        <div className="flex items-center gap-1.5 text-ultra-text-light">
          <Clock size={14} className="shrink-0" />
          <span className="text-xs">{article.readTime}</span>
        </div>

        {/* Footer: Author & Date */}
        <div className="mt-auto pt-3 border-t border-ultra-border-light flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <User size={12} className="text-ultra-text-light" />
            <span className="font-mono text-xs text-ultra-text-light">
              {article.author}
            </span>
          </div>
          <span className="font-mono text-xs text-ultra-text-light">
            {article.date}
          </span>
        </div>
      </div>
    </motion.article>
  )
}

/* ------------------------------------------------------------------ */
/*  Content Engine Section                                             */
/* ------------------------------------------------------------------ */

export function ContentEngineSection() {
  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-ultra-cream">
      <div className="mx-auto max-w-7xl">
        {/* ── Header ── */}
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            <span className="text-gradient-emerald">Ultra Intel</span>
          </h2>
          <p className="mt-2 text-ultra-text-muted text-lg">
            Conteúdo de excelência para donos informados.
          </p>
        </div>

        {/* ── Magazine Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}