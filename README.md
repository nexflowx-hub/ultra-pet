# UltraPet.Top — A Próxima Geração do Cuidado Animal

> Ecossistema internacional premium que funde **Pet Tech**, **Design de Acessórios**, **Marketplace de Serviços** e **Hub de Conteúdo**. Plataforma e-commerce completa com checkout integrado via **XPayments API** (MB WAY, Multibanco, Cartão, PIX).

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Stack Tecnológica](#-stack-tecnológica)
- [Arquitetura](#-arquitetura)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Funcionalidades](#-funcionalidades)
- [Sistema de Pagamentos (XPayments)](#-sistema-de-pagamentos-xpayments)
- [Design System](#-design-system)
- [SEO e Metadata](#-seo-e-metadata)
- [Dados da Empresa](#-dados-da-empresa)
- [Instalação e Desenvolvimento](#-instalação-e-desenvolvimento)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Deploy](#-deploy)
- [Licença](#-licença)

---

## 🐾 Sobre o Projeto

UltraPet.Top é uma plataforma e-commerce para o mercado pet, operada por **Monteiro, Amaro & Correia, Lda** (NIF: 516454528), com sede em Sátão, Portugal. O projeto inclui:

- **Loja Online** com categorias: Pet Tech, Design Gear, Eco-Nutrition, PC & Tech
- **Marketplace de Serviços**: Dog Walkers, Hotéis Caninos, Veterinários, Treinadores, Grooming
- **Hub de Conteúdo** (Ultra Intel): Artigos sobre raças, nutrição, saúde e tecnologia pet
- **Checkout Completo** com 4 métodos de pagamento
- **Chatbot IA** (Pipoca) com personalidade felina
- **6 Páginas Legais** conformes RGPD/GDPR e padrões Stripe
- **Suporte Bilingue**: Portugal (EUR) e Brasil (BRL)

---

## 🛠 Stack Tecnológica

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| **Framework** | Next.js (App Router) | 16.1.3 |
| **Linguagem** | TypeScript | 5.x |
| **Estilização** | Tailwind CSS | 4.x |
| **UI Components** | shadcn/ui (New York) | latest |
| **Animações** | Framer Motion | 12.x |
| **State Management** | Zustand | 5.x |
| **Server State** | TanStack Query | 5.x |
| **ORM** | Prisma (SQLite) | 6.x |
| **Ícones** | Lucide React | latest |
| **Validação** | Hookform + Zod | latest |
| **Fontes** | Geist Sans / Geist Mono | Google Fonts |
| **AI Chat** | z-ai-web-dev-sdk | latest |
| **Pagamentos** | XPayments API | v1 (Sandbox) |

---

## 🏗 Arquitetura

```
┌─────────────────────────────────────────────────┐
│                   CLIENTE (Browser)              │
│  Next.js 16 App Router + React + Framer Motion   │
│  ┌─────────┐ ┌──────────┐ ┌──────────────────┐   │
│  │ Zustand  │ │ shadcn/  │ │ XPay SDK Client  │   │
│  │ (Store)  │ │  ui       │ │ (iframe cartão)  │   │
│  └────┬─────┘ └──────────┘ └────────┬─────────┘   │
│       │                              │             │
└───────┼──────────────────────────────┼─────────────┘
        │                              │
        ▼                              ▼
┌─────────────────────────────────────────────────┐
│              NEXT.JS API ROUTES (S2S)            │
│  ┌──────────────────┐  ┌──────────────────────┐ │
│  │ /api/payments/   │  │ /api/payments/       │ │
│  │    charge        │  │    intent            │ │
│  │ (MB WAY,         │  │ (Cartão de Crédito/  │ │
│  │  Multibanco,     │  │  Débito)             │ │
│  │  PIX)            │  │                      │ │
│  └────────┬─────────┘  └──────────┬───────────┘ │
│           │ injects x-api-key      │ injects     │
│           ▼                       ▼ x-api-key   │
│  ┌─────────────────────────────────────────────┐│
│  │         XPAYMENTS API (Backend Proxy)       ││
│  │   https://api.xpayments.digital/api/v1      ││
│  └─────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────┐│
│  │         z-ai-web-dev-sdk (Chat API)         ││
│  └─────────────────────────────────────────────┘│
└─────────────────────────────────────────────────┘
```

### Princípios de Segurança

- **Server-to-Server (S2S)**: A chave da API XPayments (`x-api-key`) é **exclusivamente injectada no backend**. O frontend nunca tem acesso a esta chave.
- **Input Validation**: Todos os inputs do utilizador são validados no backend (formato de telefone, email, valor) antes de serem enviados à XPayments.
- **Error Sanitization**: Erros da API são transformados em mensagens amigáveis para o utilizador, sem expor detalhes técnicos.
- **PCI DSS Compliance**: Pagamentos por cartão utilizam o SDK XPay que injeta um iframe seguro, garantindo que os dados do cartão nunca tocam o nosso servidor.

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/
│   │   ├── payments/
│   │   │   ├── charge/
│   │   │   │   └── route.ts          # MB WAY, Multibanco, PIX
│   │   │   └── intent/
│   │   │       └── route.ts          # Cartão (Payment Intent)
│   │   ├── chat/
│   │   │   └── route.ts              # Chatbot Pipoca (z-ai-web-dev-sdk)
│   │   └── route.ts                  # Health check
│   ├── globals.css                   # Design system (UltraPet palette)
│   ├── layout.tsx                    # Root layout + SEO metadata + JSON-LD
│   └── page.tsx                      # SPA principal
├── components/
│   ├── ultrapaw/
│   │   ├── header.tsx                # Header + region selector + cart
│   │   ├── hero-section.tsx          # Hero com animações
│   │   ├── bento-grid.tsx            # Grid de produtos (5 categorias)
│   │   ├── marketplace-section.tsx   # Marketplace de serviços
│   │   ├── content-engine.tsx        # Blog/conteúdo (Ultra Intel)
│   │   ├── footer.tsx                # Footer + logos pagamento + dados empresa
│   │   ├── pipoca-chat.tsx           # Chatbot IA (mascote)
│   │   ├── cat-mascot-svg.tsx        # SVG da mascote Pipoca
│   │   ├── cart-drawer.tsx           # Carrinho lateral com itens
│   │   ├── checkout-modal.tsx        # Checkout com 4 métodos de pagamento
│   │   └── legal-pages.tsx           # 6 páginas legais (Sheet modals)
│   └── ui/                           # shadcn/ui components (45+)
├── store/
│   └── ultrapaw-store.ts             # Zustand store (region, cart, filters, modals)
├── hooks/
│   ├── use-mobile.ts
│   └── use-toast.ts
└── lib/
    ├── utils.ts
    └── db.ts                         # Prisma client
public/
├── payment-logos/                    # Logos SVG/PNG dos métodos de pagamento
│   ├── visa.svg
│   ├── mastercard.svg
│   ├── mbway.svg
│   ├── logo_multibanco.png
│   ├── google-pay.svg
│   ├── apple-pay.svg
│   └── pix.svg
├── images/                           # Imagens do site (hero, produtos, blog)
├── favicon.png
├── favicon.svg
└── robots.txt                        # SEO crawl directives
```

---

## ✨ Funcionalidades

### E-Commerce
- [x] Catálogo de produtos com filtros por categoria
- [x] Carrinho de compras com animações
- [x] Seletor de região (PT/EUR ↔ BR/BRL)
- [x] Formatação de preços por locale

### Checkout XPayments
- [x] **MB WAY**: Input de telefone, notificação push, confirmação na app
- [x] **Multibanco**: Geração de Entidade/Referência/Valor para pagamento ATM
- [x] **Cartão de Crédito/Débito**: Payment Intent + SDK iframe seguro
- [x] **PIX**: QR Code + código "Copia e Cola"
- [x] Fallback de erros amigável para o utilizador
- [x] Validação de inputs no frontend e backend

### Marketplace
- [x] 6 profissionais com filtros por especialidade
- [x] Ratings com estrelas
- [x] Tags de especialidades
- [x] Localização geográfica

### Conteúdo
- [x] Blog "Ultra Intel" com 4 artigos featured
- [x] Badges de categoria (Raças, Tecnologia, Nutrição, Saúde)

### IA
- [x] Chatbot Pipoca (mascote gato) com respostas contextuais sobre pets

### Legal & Compliance
- [x] Política de Privacidade (RGPD/GDPR completa)
- [x] Termos e Condições
- [x] Política de Cookies (com tabela detalhada)
- [x] Política de Envios (PT, Europa, Brasil, Mundial)
- [x] Política de Devoluções e Reembolsos (14 dias)
- [x] Métodos de Pagamento
- [x] Dados da empresa no rodapé + copyright
- [x] Livro de Reclamações Digital (PT)

---

## 💳 Sistema de Pagamentos (XPayments)

### Integração S2S (Server-to-Server)

```
Frontend ──POST──► /api/payments/charge ──POST──► XPayments API
                   (sem chave API)             (x-api-key injectada)
```

### Endpoints do Backend

| Endpoint | Método | Pagamentos | Descrição |
|----------|--------|------------|-----------|
| `/api/payments/charge` | POST | MB WAY, Multibanco, PIX | Cria cobrança direta |
| `/api/payments/intent` | POST | Cartão | Cria Payment Intent (devolve `client_secret`) |

### Fluxos de Pagamento

#### A) MB WAY (Portugal)
```
1. Utilizador insere número de telefone (+351XXXXXXXXX)
2. Frontend envia { amount, currency: "EUR", payment_method_types: ["mb_way"], customer: { phone } }
3. Backend proxy para XPayments POST /payments/charge
4. UI mostra: "Notificação enviada. Confirme o pagamento na sua app MB WAY."
```

#### B) Multibanco (Portugal)
```
1. Utilizador insere email
2. Frontend envia { amount, currency: "EUR", payment_method_types: ["multibanco"], customer: { email } }
3. Backend proxy para XPayments POST /payments/charge
4. API devolve { action: { entity, reference, amount } }
5. UI exibe cartão com Entidade, Referência e Valor para pagamento ATM
```

#### C) Cartão de Crédito/Débito
```
1. Utilizador insere email
2. Frontend envia { amount, currency, payment_method_types: ["card"], customer: { email } }
3. Backend proxy para XPayments POST /payments/intent
4. API devolve { client_secret }
5. Frontend inicializa XPay SDK: XPay('pk_test_xpayments_v3').mount({ clientSecret, element: '#payment-element' })
6. SDK injeta iframe seguro na div #payment-element
```

#### D) PIX (Brasil)
```
1. Utilizador insere email
2. Frontend envia { amount, currency: "BRL", payment_method_types: ["pix"], customer: { email } }
3. Backend proxy para XPayments POST /payments/charge
4. API devolve { qr_code_url, copia_e_cola }
5. UI exibe QR Code + botão para copiar código "Copia e Cola"
```

### Validações do Backend

| Campo | Validação |
|-------|-----------|
| `amount` | Número positivo (em cêntimos) |
| `currency` | "EUR" ou "BRL" |
| `phone` | Regex: `/^\+\d{8,15}$/` |
| `email` | Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| `payment_method_types` | Array com exatamente 1 método válido |

---

## 🎨 Design System

### Paleta de Cores

| Token | Valor | Uso |
|-------|-------|-----|
| `ultra-cream` | `#FDF8F3` | Background principal |
| `ultra-warm` | `#FAF0E6` | Backgrounds quentes |
| `ultra-sand` | `#F5E6D3` | Inputs, pills |
| `ultra-surface` | `#FFFFFF` | Cards, superfícies |
| `ultra-emerald` | `#059669` | Cor primária, CTAs |
| `ultra-mint` | `#10B981` | Ícones, acentos |
| `ultra-amber` | `#D97706` | Preços, alertas |
| `ultra-violet` | `#7C3AED` | Serviços, tags |
| `ultra-text` | `#2D1B0E` | Texto principal |
| `ultra-text-muted` | `#8B7355` | Texto secundário |
| `ultra-border` | `#E8DDD3` | Bordas |

### Efeitos Utilitários

- `glass` — Glassmorphism com blur (20px)
- `glass-strong` — Glassmorphism forte (40px blur)
- `shadow-warm` / `shadow-warm-lg` — Sombras quentes
- `gradient-emerald` / `gradient-amber` / `gradient-violet` — Gradientes
- `text-gradient-*` — Texto com gradiente
- `custom-scrollbar` — Scrollbar customizada

### Responsividade

- **Mobile-first**: Todos os componentes são desenhados mobile-first
- **Breakpoints**: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`
- **Touch targets**: Mínimo 44px para elementos interativos
- **Layouts**: Grid responsivo (1→2→3→4 colunas)
- **Modais**: Sheet (mobile) adaptado para desktop

---

## 🔍 SEO e Metadata

### Open Graph & Twitter Cards

Configurados no `layout.tsx` com:
- Título, descrição e imagem OG
- Card `summary_large_image` para Twitter
- `locale: pt_PT` com `alternateLocale: pt_BR`

### JSON-LD (Structured Data)

3 schemas injetados no `<head>`:
1. **Organization** — Dados da empresa, morada, NIF, redes sociais
2. **WebSite** — Potencial ação de busca
3. **OnlineStore** — Moeda aceites, métodos de pagamento, localização

### robots.txt

- Permite crawl para Googlebot, Bingbot, Applebot, Twitterbot
- Bloqueia `/api/` e `/_next/`
- Referência a sitemap

### Font Loading

- `display: "swap"` para FOUT otimizado
- Preconnect para Google Fonts

---

## 🏢 Dados da Empresa

| Campo | Valor |
|-------|-------|
| **Razão Social** | Monteiro, Amaro & Correia, Lda |
| **NIF** | 516454528 |
| **Morada** | Rua Viscondes do Banho, Nº 9, 3560-181 Sátão, Portugal |
| **Email** | privacidade@ultrapet.top |
| **Website** | https://ultrapet.top |
| **Livro de Reclamações** | https://www.livroreclamacoes.pt |

---

## 🚀 Instalação e Desenvolvimento

### Pré-requisitos

- **Bun** >= 1.0
- **Node.js** >= 18 (alternativa ao Bun)

### Instalação

```bash
# Clonar o repositório
git clone https://github.com/nexflowx-hub/ultra-pet.git
cd ultra-pet

# Instalar dependências
bun install

# Configurar variáveis de ambiente
cp .env.example .env.local

# Iniciar base de dados (se necessário)
bun run db:push

# Iniciar servidor de desenvolvimento
bun run dev
```

### Scripts Disponíveis

```bash
bun run dev       # Servidor de desenvolvimento (port 3000)
bun run lint      # ESLint check
bun run db:push   # Push schema para a BD
bun run db:generate  # Gerar Prisma Client
```

---

## 🔑 Variáveis de Ambiente

```env
# XPayments API (Server-side only — NUNCA expor no frontend)
XPAYMENTS_API_KEY=sk_test_xpayments_v3

# XPayments Public Key (frontend safe, para SDK)
NEXT_PUBLIC_XPAYMENTS_PUBLIC_KEY=pk_test_xpayments_v3

# z-ai-web-dev-sdk (Chat)
# (Configurado internamente no skill)
```

> **⚠️ Segurança**: A `XPAYMENTS_API_KEY` é usada exclusivamente nos API routes do backend (`/api/payments/*`). O frontend nunca acede a esta variável.

---

## 🌐 Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
bun add -g vercel

# Deploy
vercel --prod
```

### Docker

```dockerfile
FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build
EXPOSE 3000
CMD ["bun", "run", "start"]
```

### Self-Hosted

```bash
bun run build
bun run start
```

---

## 📄 Licença

Projeto proprietário — Monteiro, Amaro & Correia, Lda. Todos os direitos reservados.

---

<p align="center">
  <strong>UltraPet.Top</strong> — A Próxima Geração do Cuidado Animal 🐾
</p>
<p align="center">
  Desenvolvido com ❤️ em Portugal 🇵🇹
</p>