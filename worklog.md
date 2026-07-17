---
Task ID: 1
Agent: Main Agent
Task: Clone ultra-pet project, integrate payment logos, company data, and create legal pages

Work Log:
- Cloned https://github.com/nexflowx-hub/ultra-pet.git to /tmp/ultra-pet
- Analyzed project structure: design system (globals.css with UltraPet warm emerald/amber/violet palette), components (header, hero, bento-grid, marketplace, content-engine, pipoca-chat, footer), Zustand store, chat API
- Copied all public assets (12 images, favicon) from ultra-pet to project
- Copied payment logos to /public/payment-logos/: visa.svg, mastercard.svg, mbway.svg, logo_multibanco.png, apple-pay.svg, pix.svg
- Created Google Pay SVG logo (not provided in uploads)
- Set up globals.css with complete UltraPet design system (custom colors, glass effects, gradients, warm shadows, custom scrollbar)
- Created Zustand store (ultrapaw-store.ts) with Region/Currency, Category/Service filters, Cart, Mobile menu, and Legal page modal state
- Created all ultrapaw components: header.tsx, hero-section.tsx, bento-grid.tsx, marketplace-section.tsx, content-engine.tsx, pipoca-chat.tsx, cat-mascot-svg.tsx
- Created chat API route (/api/chat) using z-ai-web-dev-sdk with Pipoca mascot system prompt
- Created enhanced footer.tsx with: payment logos section (Visa, Mastercard, MB WAY, Multibanco, Google Pay, Apple Pay, PIX), company data block (Monteiro, Amaro & Correia, Lda / NIF: 516454528 / Rua Viscondes do Banho, Nº 9, 3560-181 Sátão), updated legal/support links that open modals
- Created comprehensive legal-pages.tsx (1308 lines) with 6 full legal pages as Sheet modals: Política de Privacidade (RGPD/GDPR), Termos e Condições, Política de Cookies, Política de Envios, Política de Devoluções e Reembolsos, Métodos de Pagamento - all following Stripe-style professional patterns
- Updated layout.tsx with UltraPet branding, metadata, OG tags, pt language
- Updated page.tsx to compose all sections with Header, Hero, BentoGrid, Marketplace, ContentEngine, Footer, PipocaChat, and LegalPagesModal
- Lint passes cleanly (0 errors)
- Dev server compiles and serves HTTP 200 successfully

Stage Summary:
- Complete UltraPet.Top clone with all original features preserved
- 7 payment method logos integrated in footer with Stripe/PCI DSS compliance badge
- Company data (Monteiro, Amaro & Correia, Lda) displayed in footer card and copyright
- 6 comprehensive legal pages (1300+ lines) accessible via footer links as right-side Sheet modals
- All legal content follows RGPD/GDPR and Stripe provider patterns
- Design system: warm cream/emerald palette, glass morphism, framer-motion animations