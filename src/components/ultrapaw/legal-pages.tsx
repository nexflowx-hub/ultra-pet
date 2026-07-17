'use client'

import { useUltraPawStore, type LegalPageId } from '@/store/ultrapaw-store'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Shield, FileText, Cookie, Truck, RotateCcw, CreditCard } from 'lucide-react'

// ─── Page Metadata ─────────────────────────────────────────────────────────────

type PageMeta = {
  id: LegalPageId
  title: string
  icon: React.ReactNode
  lastUpdated: string
}

const PAGE_META: Record<LegalPageId, PageMeta> = {
  privacy: {
    id: 'privacy',
    title: 'Política de Privacidade',
    icon: <Shield className="h-5 w-5" />,
    lastUpdated: 'Janeiro 2026',
  },
  terms: {
    id: 'terms',
    title: 'Termos e Condições',
    icon: <FileText className="h-5 w-5" />,
    lastUpdated: 'Janeiro 2026',
  },
  cookies: {
    id: 'cookies',
    title: 'Política de Cookies',
    icon: <Cookie className="h-5 w-5" />,
    lastUpdated: 'Janeiro 2026',
  },
  shipping: {
    id: 'shipping',
    title: 'Política de Envios',
    icon: <Truck className="h-5 w-5" />,
    lastUpdated: 'Janeiro 2026',
  },
  returns: {
    id: 'returns',
    title: 'Devoluções e Reembolsos',
    icon: <RotateCcw className="h-5 w-5" />,
    lastUpdated: 'Janeiro 2026',
  },
  'payment-methods': {
    id: 'payment-methods',
    title: 'Métodos de Pagamento',
    icon: <CreditCard className="h-5 w-5" />,
    lastUpdated: 'Janeiro 2026',
  },
}

// ─── Shared Typography Components ──────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-base font-semibold tracking-tight text-ultra-text mt-6 mb-2 first:mt-0">
      {children}
    </h3>
  )
}

function SubSection({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-sm font-semibold text-ultra-text-secondary mt-4 mb-1.5">
      {children}
    </h4>
  )
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm leading-relaxed text-ultra-text-muted">{children}</p>
  )
}

function FinePrint({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs leading-relaxed text-ultra-text-light">{children}</p>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="ml-4 space-y-1.5 list-disc text-sm leading-relaxed text-ultra-text-muted marker:text-ultra-emerald/50">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="ml-4 space-y-1.5 list-decimal text-sm leading-relaxed text-ultra-text-muted marker:text-ultra-emerald/50">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ol>
  )
}

function LegalHighlight({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-ultra-emerald-soft/50 border border-ultra-emerald/10 p-4 my-3">
      <p className="text-sm leading-relaxed text-ultra-text-secondary">{children}</p>
    </div>
  )
}

function LastUpdatedBadge({ date }: { date: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ultra-warm px-3 py-1 text-xs text-ultra-text-muted">
      <span className="h-1.5 w-1.5 rounded-full gradient-emerald" />
      Última atualização: {date}
    </span>
  )
}

function CompanyBlock() {
  return (
    <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 my-3">
      <p className="text-xs leading-relaxed text-ultra-text-muted">
        <span className="font-semibold text-ultra-text-secondary">Monteiro, Amaro &amp; Correia, Lda</span>
        <br />
        NIF: 516454528
        <br />
        Rua Viscondes do Banho, Nº 9, 3560-181 Sátão, Portugal
        <br />
        Email: <a href="mailto:privacidade@ultrapet.top" className="text-ultra-emerald hover:underline">privacidade@ultrapet.top</a>
      </p>
    </div>
  )
}

// ─── Page: Política de Privacidade ─────────────────────────────────────────────

function PrivacyPage() {
  return (
    <div className="space-y-1">
      <SectionTitle>1. Responsável pelo Tratamento</SectionTitle>
      <Body>
        O responsável pelo tratamento dos dados pessoais recolhidos através deste website é:
      </Body>
      <CompanyBlock />
      <Body>
        A UltraPet.Top é uma plataforma de comércio eletrónico dedicada a produtos e serviços para animais de estimação, operada pela Monteiro, Amaro &amp; Correia, Lda.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>2. Dados Pessoais Recolhidos</SectionTitle>
      <Body>Recolhemos os seguintes dados pessoais, consoante as interações que tem connosco:</Body>
      <SubSection>a) Dados de identificação e contacto</SubSection>
      <BulletList items={[
        'Nome completo',
        'Endereço de email',
        'Número de telefone (opcional)',
        'Morada de faturação e/ou entrega',
        'Código Postal',
        'Número de Identificação Fiscal (NIF) — obrigatório para faturação',
      ]} />
      <SubSection>b) Dados de conta</SubSection>
      <BulletList items={[
        'Endereço de email (como identificador de conta)',
        'Palavra-passe (encriptada, não acessível em texto claro)',
        'Preferências de comunicação',
        'Histórico de encomendas',
      ]} />
      <SubSection>c) Dados de pagamento</SubSection>
      <Body>
        Os dados de pagamento (número de cartão, data de validade, CVV) são processados exclusivamente pela <span className="font-semibold text-ultra-text-secondary">Stripe, Inc.</span>, um processador de pagamentos certificado PCI DSS Nível 1. A UltraPet.Top não armazena, nem tem acesso a, os dados completos do seu cartão de crédito/débito.
      </Body>
      <SubSection>d) Dados de navegação e técnicos</SubSection>
      <BulletList items={[
        'Endereço IP',
        'Tipo e versão do navegador',
        'Sistema operativo',
        'Páginas visitadas e tempo de permanência',
        'Fonte de tráfego (referer)',
        'Dados de cookies (ver Política de Cookies)',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>3. Finalidade do Tratamento</SectionTitle>
      <Body>Utilizamos os seus dados pessoais para as seguintes finalidades:</Body>
      <NumberedList items={[
        '<strong>Execução contratual:</strong> processar encomendas, efetuar entregas, gerir pagamentos e prestar o serviço de suporte ao cliente.',
        '<strong>Gestão da conta:</strong> criar e gerir a sua conta de utilizador, permitir o acesso a funcionalidades personalizadas e guardar preferências.',
        '<strong>Comunicação:</strong> enviar confirmações de encomenda, atualizações de envio, notificações de conta e respostas a pedidos de apoio.',
        '<strong>Marketing (com consentimento):</strong> enviar newsletters, promoções e recomendações personalizadas. Pode cancelar a subscrição a qualquer momento.',
        '<strong>Análise e melhoria:</strong> analisar o comportamento de navegação para melhorar a experiência do utilizador, a usabilidade do website e a oferta de produtos.',
        '<strong>Cumprimento legal:</strong> cumprir obrigações fiscais, contabilísticas e legais, incluindo a emissão de faturas e a prevenção de fraude.',
        '<strong>Segurança:</strong> detetar e prevenir atividades fraudulentas, abuso ou acessos não autorizados à plataforma.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>4. Base Legal para o Tratamento</SectionTitle>
      <Body>
        O tratamento dos seus dados pessoais é realizado ao abrigo das seguintes bases legais, nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD) — Regulamento (UE) 2016/679:
      </Body>
      <BulletList items={[
        '<strong>Art.º 6.º, n.º 1, alínea b) — Execução de contrato:</strong> tratamento necessário para a execução do contrato de compra e venda ou para a prestação de serviços solicitados.',
        '<strong>Art.º 6.º, n.º 1, alínea a) — Consentimento:</strong> tratamento baseado no seu consentimento prévio, expresso e informado, nomeadamente para comunicações de marketing e cookies não essenciais.',
        '<strong>Art.º 6.º, n.º 1, alínea c) — Obrigação legal:</strong> tratamento necessário para o cumprimento de obrigações legais, designadamente em matéria fiscal e contabilística.',
        '<strong>Art.º 6.º, n.º 1, alínea f) — Interesse legítimo:</strong> tratamento necessário para a prossecução dos nossos interesses legítimos, como a segurança da plataforma, prevenção de fraude e melhoria dos serviços, sem prejuízo dos seus direitos e liberdades.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>5. Partilha de Dados com Terceiros</SectionTitle>
      <Body>
        A UltraPet.Top poderá partilhar os seus dados pessoais com as seguintes categorias de terceiros, sempre dentro dos limites estritos da finalidade para que foram recolhidos:
      </Body>
      <BulletList items={[
        '<strong>Stripe, Inc.:</strong> processamento seguro de pagamentos. Dados partilhados: nome, morada (parcial), último quarteto do cartão. Stripe opera sob o Privacy Shield EUA-UE e é certificado PCI DSS Nível 1.',
        '<strong>Transportadoras (CTT, DPD, GLS, SEUR):</strong> nome, morada de entrega, número de telefone, para efeitos de expedição e entrega das encomendas.',
        '<strong>Google LLC (Google Analytics):</strong> dados de navegação anónimos e agregados para análise estatística. Não são partilhados dados de identificação pessoal.',
        '<strong>Autoridades públicas:</strong> quando exigido por lei, por ordem judicial ou por requisição de autoridade competente.',
      ]} />
      <Body>
        A UltraPet.Top não vende, aluga ou comercializa os seus dados pessoais a terceiros para fins de marketing.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>6. Retenção de Dados</SectionTitle>
      <Body>Os seus dados pessoais são mantidos apenas durante o período necessário para as finalidades para que foram recolhidos:</Body>
      <BulletList items={[
        '<strong>Dados de conta:</strong> mantidos enquanto a conta estiver ativa. Pode solicitar a eliminação da conta a qualquer momento.',
        '<strong>Dados de encomendas:</strong> mantidos durante 10 anos, conforme exigido pela legislação fiscal e contabilística portuguesa (Código do IRC e Código do IVA).',
        '<strong>Dados de navegação (analytics):</strong> mantidos por um período máximo de 26 meses.',
        '<strong>Dados de marketing:</strong> mantidos até à revogação do consentimento.',
        '<strong>Dados de candidaturas/recrutamento:</strong> mantidos por 6 meses após o término do processo.',
      ]} />
      <Body>
        Findo o período de retenção aplicável, os dados serão eliminados de forma segura ou anonimizados de forma irreversível.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>7. Direitos do Titular dos Dados</SectionTitle>
      <LegalHighlight>
        Ao abrigo dos artigos 15.º a 22.º do RGPD, tem os seguintes direitos em relação aos seus dados pessoais. Para exercer qualquer um destes direitos, contacte-nos através de <a href="mailto:privacidade@ultrapet.top" className="text-ultra-emerald hover:underline font-medium">privacidade@ultrapet.top</a>.
      </LegalHighlight>
      <BulletList items={[
        '<strong>Direito de acesso (Art.º 15.º):</strong> o direito de obter confirmação sobre se os seus dados são tratados e, em caso afirmativo, aceder a esses dados, bem como informações sobre as operações de tratamento efetuadas.',
        '<strong>Direito de retificação (Art.º 16.º):</strong> o direito de solicitar a correção de dados pessoais inexatos ou incompletos.',
        '<strong>Direito de eliminação («direito ao esquecimento») (Art.º 17.º):</strong> o direito de solicitar a eliminação dos seus dados pessoais, quando estes já não sejam necessários para a finalidade para que foram recolhidos, ou quando tenha retirado o seu consentimento.',
        '<strong>Direito à limitação do tratamento (Art.º 18.º):</strong> o direito de solicitar a limitação do tratamento dos seus dados em determinadas circunstâncias, como quando contestar a exatidão dos dados.',
        '<strong>Direito à portabilidade dos dados (Art.º 20.º):</strong> o direito de receber os seus dados pessoais num formato estruturado, de uso corrente e de leitura automática, e de os transmitir a outro responsável pelo tratamento.',
        '<strong>Direito de oposição (Art.º 21.º):</strong> o direito de se opor ao tratamento dos seus dados pessoais, nomeadamente para fins de marketing direto ou quando o tratamento se baseie em interesse legítimo.',
        '<strong>Direito de não ser sujeito a decisões automatizadas (Art.º 22.º):</strong> o direito de não ser sujeito a decisões baseadas exclusivamente no tratamento automatizado que produzam efeitos jurídicos ou o afetem de forma significativa.',
      ]} />
      <Body>
        Responderemos ao seu pedido no prazo máximo de <strong>30 dias</strong>, prorrogável por mais 60 dias em casos de especial complexidade, dos quais será informado.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>8. Cookies e Tecnologias Similares</SectionTitle>
      <Body>
        Para informações detalhadas sobre os cookies utilizados no nosso website, incluindo a sua finalidade, duração e como os gerir, consulte a nossa{' '}
        <button
          type="button"
          onClick={() => useUltraPawStore.getState().setLegalPageOpen('cookies')}
          className="text-ultra-emerald hover:underline font-medium"
        >
          Política de Cookies
        </button>.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>9. Segurança dos Dados</SectionTitle>
      <Body>
        A UltraPet.Top implementa medidas técnicas e organizacionais adequadas para proteger os seus dados pessoais contra o acesso não autorizado, a alteração, a divulgação ou a destruição, incluindo:
      </Body>
      <BulletList items={[
        'Encriptação SSL/TLS para todas as comunicações entre o seu navegador e os nossos servidores.',
        'Encriptação AES-256 para dados sensíveis em repouso.',
        'Controlos de acesso baseados em funções (RBAC) para limitar o acesso aos dados pessoais.',
        'Monitorização contínua de segurança e auditorias periódicas.',
        'Plano de resposta a incidentes e notificação de violações de dados no prazo de 72 horas, conforme exigido pelo RGPD.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>10. Transferências Internacionais</SectionTitle>
      <Body>
        No âmbito do processamento de pagamentos através da Stripe, os seus dados poderão ser transferidos para os Estados Unidos da América. A Stripe, Inc. está certificada ao abrigo do <strong>EU-US Data Privacy Framework</strong> (sucessor do Privacy Shield), garantindo um nível de proteção adequado nos termos do Art.º 45.º do RGPD.
      </Body>
      <Body>
        Para dados processados pelo Google Analytics, a Google LLC beneficia de cláusulas contratuais-tipo aprovadas pela Comissão Europeia (Decisão de Execução (UE) 2021/914).
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>11. Alterações a Esta Política</SectionTitle>
      <Body>
        Reservamo-nos o direito de atualizar esta Política de Privacidade a qualquer momento. Quaisquer alterações significativas serão comunicadas através de aviso destacado no nosso website ou por email. Recomendamos a consulta periódica desta página para se manter informado sobre as nossas práticas de proteção de dados.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>12. Contacto do Encarregado de Proteção de Dados</SectionTitle>
      <Body>
        Para questões relacionadas com a proteção dos seus dados pessoais, para exercer os seus direitos ou para apresentar uma reclamação, contacte o nosso Encarregado de Proteção de Dados (DPO):
      </Body>
      <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 my-3">
        <p className="text-xs leading-relaxed text-ultra-text-muted">
          <strong className="text-ultra-text-secondary">Encarregado de Proteção de Dados</strong>
          <br />
          Monteiro, Amaro &amp; Correia, Lda
          <br />
          Email: <a href="mailto:privacidade@ultrapet.top" className="text-ultra-emerald hover:underline">privacidade@ultrapet.top</a>
          <br />
          Morada: Rua Viscondes do Banho, Nº 9, 3560-181 Sátão, Portugal
        </p>
      </div>
      <Body>
        Tem igualmente o direito de apresentar uma reclamação junto da <strong>Comissão Nacional de Proteção de Dados (CNPD)</strong> — <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer" className="text-ultra-emerald hover:underline">www.cnpd.pt</a>.
      </Body>
    </div>
  )
}

// ─── Page: Termos e Condições ──────────────────────────────────────────────────

function TermsPage() {
  return (
    <div className="space-y-1">
      <SectionTitle>1. Aceitação dos Termos</SectionTitle>
      <Body>
        Ao aceder e utilizar o website <strong>UltraPet.Top</strong>, operado pela Monteiro, Amaro &amp; Correia, Lda, o utilizador declara ter lido, compreendido e aceito os presentes Termos e Condições na sua integralidade. Caso não concorde com qualquer disposição, deverá abster-se de utilizar a plataforma.
      </Body>
      <Body>
        Estes termos constituem um contrato vinculativo entre o utilizador («Utilizador») e a Monteiro, Amaro &amp; Correia, Lda («UltraPet.Top», «nós» ou «nos»), com sede na Rua Viscondes do Banho, Nº 9, 3560-181 Sátão, Portugal, NIF: 516454528.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>2. Descrição do Serviço</SectionTitle>
      <Body>
        A UltraPet.Top é uma plataforma de comércio eletrónico e marketplace que oferece:
      </Body>
      <BulletList items={[
        '<strong>Loja online:</strong> venda de produtos para animais de estimação, incluindo alimentação, acessórios, brinquedos, produtos de higiene e cuidados veterinários.',
        '<strong>Marketplace:</strong> plataforma que permite a vendedores terceiros a comercialização de produtos para animais de estimação.',
        '<strong>Plataforma de conteúdos:</strong> publicação de artigos, guias, vídeos e recursos informativos sobre animais de estimação.',
        '<strong>Serviços:</strong> ligação a prestadores de serviços relacionados com animais, como passeadores, hotelaria animal, veterinários, adestradores e tosquilia.',
      ]} />
      <Body>
        Reservamo-nos o direito de modificar, suspender ou descontinuar qualquer funcionalidade ou serviço a qualquer momento, sem aviso prévio.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>3. Registo e Conta</SectionTitle>
      <Body>
        Para efetuar compras na UltraPet.Top, o utilizador deverá criar uma conta, fornecendo informações verdadeiras, completas e atualizadas. Ao criar uma conta, o utilizador compromete-se a:
      </Body>
      <BulletList items={[
        'Fornecer dados de registo exatos e completos.',
        'Manter as informações da conta atualizadas.',
        'Manter a confidencialidade da sua palavra-passe.',
        'Notificar imediatamente qualquer utilização não autorizada da sua conta.',
        'Ser responsável por todas as atividades realizadas na sua conta.',
        'Não criar múltiplas contas para fins abusivos.',
      ]} />
      <Body>
        A UltraPet.Top reserva-se o direito de suspender ou cancelar contas que violem estes termos ou que apresentem atividade suspeita.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>4. Produtos e Preços</SectionTitle>
      <SubSection>a) Disponibilidade e apresentação</SubSection>
      <Body>
        Envidamos todos os esforços para que as imagens, descrições e preços dos produtos apresentados no website sejam exatos. No entanto, não garantimos que a apresentação ou o conteúdo do website estejam isentos de erros ou imprecisões. Caso um produto seja apresentado com um preço incorreto, reservamo-nos o direito de cancelar a encomenda e informar o utilizador.
      </Body>
      <SubSection>b) Preços e IVA</SubSection>
      <BulletList items={[
        'Todos os preços apresentados incluem IVA à taxa legal em vigor em Portugal Continental (23%, ou taxa reduzida quando aplicável a produtos alimentares para animais).',
        'Os preços são apresentados em <strong>Euro (€)</strong> para o mercado português e europeu, e em <strong>Real brasileiro (R$)</strong> para o mercado brasileiro.',
        'A UltraPet.Top reserva-se o direito de alterar os preços a qualquer momento, sem aviso prévio. O preço aplicável é o que estiver em vigor no momento da confirmação da encomenda.',
        'Custos de envio são adicionados ao total da encomenda, conforme a Política de Envios, salvo indicação em contrário.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>5. Processo de Encomenda</SectionTitle>
      <NumberedList items={[
        'O utilizador seleciona os produtos pretendidos e adiciona-os ao carrinho de compras.',
        'Após a revisão dos itens, o utilizador procede ao checkout, onde fornece ou confirma os dados de entrega e faturação.',
        'A seleção do método de pagamento é efetuada na página de checkout.',
        'Após a confirmação do pagamento, o utilizador recebe uma notificação por email com a confirmação da encomenda e o respetivo número.',
        'A encomenda é processada e expedida de acordo com os prazos indicados na Política de Envios.',
      ]} />
      <Body>
        A UltraPet.Top reserva-se o direito de recusar ou cancelar encomendas em caso de suspeita de fraude, erro de preço, indisponibilidade de stock ou violação destes termos.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>6. Direito de Retratação</SectionTitle>
      <LegalHighlight>
        O consumidor tem um prazo de <strong>14 dias</strong> a contar da receção dos produtos para exercer o direito de retratação, sem necessidade de indicação de motivo, conforme previsto no Decreto-Lei n.º 24/2014, de 14 de fevereiro, que transpõe a Diretiva 2011/83/UE.
      </LegalHighlight>
      <Body>
        Para os detalhes completos sobre o exercício do direito de retratação, incluindo exclusões e procedimentos, consulte a nossa{' '}
        <button
          type="button"
          onClick={() => useUltraPawStore.getState().setLegalPageOpen('returns')}
          className="text-ultra-emerald hover:underline font-medium"
        >
          Política de Devoluções e Reembolsos
        </button>.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>7. Propriedade Intelectual</SectionTitle>
      <Body>
        Todo o conteúdo do website UltraPet.Top, incluindo mas não limitado a textos, gráficos, logótipos, ícones, imagens, fotografias, vídeos, design, layout, software e compilação de dados, é propriedade da Monteiro, Amaro &amp; Correia, Lda ou dos seus licenciadores, e está protegido pelas leis portuguesas e internacionais de propriedade intelectual e direitos de autor.
      </Body>
      <Body>É expressamente proibido, sem autorização prévia por escrito:</Body>
      <BulletList items={[
        'Reproduzir, copiar, distribuir, publicar, transmitir ou vender qualquer conteúdo do website.',
        'Modificar, criar obras derivadas, descompilar ou efetuar engenharia reversa de qualquer software.',
        'Utilizar marcas comerciais, logótipos ou sinais distintivos da UltraPet.Top.',
        'Utilizar técnicas de <em>web scraping</em> ou extração automatizada de dados.',
      ]} />
      <Body>
        O nome «UltraPet», «UltraPet.Top», o respetivo logótipo e todos os sinais distintivos associados são propriedade da Monteiro, Amaro &amp; Correia, Lda, encontrando-se devidamente registados ou em processo de registo junto do INPI.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>8. Responsabilidade e Limitações</SectionTitle>
      <SubSection>a) Limitação de responsabilidade</SubSection>
      <Body>
        A UltraPet.Top não garante que o website estará disponível de forma ininterrupta, segura ou livre de erros. Não nos responsabilizamos por danos diretos, indiretos, incidentais, consequenciais ou punitivos decorrentes de:
      </Body>
      <BulletList items={[
        'Interrupções, falhas técnicas ou indisponibilidade do website.',
        'Atrasos, erros ou omissões no conteúdo.',
        'Decisões tomadas com base nas informações disponibilizadas.',
        'Ações de terceiros, incluindo vendedores do marketplace e transportadoras.',
        'Uso indevido ou não autorizado da plataforma.',
      ]} />
      <SubSection>b) Responsabilidade pelos produtos</SubSection>
      <Body>
        Os produtos comercializados na UltraPet.Top estão sujeitos à legislação portuguesa e europeia aplicável em matéria de conformidade de produtos e garantias legais de comercialização. Os produtos vendidos por vendedores terceiros no marketplace são da exclusiva responsabilidade desses vendedores, embora a UltraPet.Top atue como intermediário de confiança.
      </Body>
      <SubSection>c) Links para terceiros</SubSection>
      <Body>
        O website pode conter links para websites de terceiros. A UltraPet.Top não é responsável pelo conteúdo, políticas de privacidade ou práticas de websites externos.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>9. Indemnização</SectionTitle>
      <Body>
        O utilizador concorda em indemnizar e isentar de responsabilidade a UltraPet.Top, os seus diretores, funcionários, parceiros e agentes, de quaisquer reclamações, danos, perdas, custos e despesas (incluindo honorários advocatícios) decorrentes de:
      </Body>
      <BulletList items={[
        'Violação destes Termos e Condições.',
        'Violação de direitos de terceiros, incluindo direitos de propriedade intelectual.',
        'Utilização indevida da plataforma.',
        'Conduta fraudulenta ou ilegal.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>10. Resolução de Litígios</SectionTitle>
      <SubSection>a) Resolução amigável</SubSection>
      <Body>
        Em caso de litígio decorrente destes termos, a UltraPet.Top compromete-se a procurar uma solução amigável, através do contacto direto com o consumidor, no prazo máximo de 30 dias a contar da receção da reclamação.
      </Body>
      <SubSection>b) Centro de Arbitragem de Conflitos de Consumo</SubSection>
      <Body>
        Caso não seja possível alcançar uma solução amigável, o consumidor poderá recorrer ao Centro de Arbitragem de Conflitos de Consumo de Lisboa ou a qualquer outro centro de arbitragem reconhecido pela Direção-Geral do Consumidor.
      </Body>
      <SubSection>c) Livro de Reclamações</SubSection>
      <Body>
        A UltraPet.Top disponibiliza o Livro de Reclamações eletrónico, nos termos da Lei n.º 144/2015, de 8 de setembro. O consumidor pode apresentar reclamações através do portal oficial do Livro de Reclamações Eletrónico: <a href="https://www.livrodereclamacoes.pt" target="_blank" rel="noopener noreferrer" className="text-ultra-emerald hover:underline">www.livrodereclamacoes.pt</a>.
      </Body>
      <SubSection>d) Plataforma de Resolução de Litígios Online</SubSection>
      <Body>
        Para resolução de litígios transfronteiriços, o consumidor pode utilizar a Plataforma Europeia de Resolução de Litígios em Linha, disponibilizada pela Comissão Europeia: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-ultra-emerald hover:underline">ec.europa.eu/consumers/odr</a>.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>11. Foro Competente</SectionTitle>
      <Body>
        Estes termos são regidos pela lei portuguesa. Para a resolução de quaisquer litígios que não possam ser resolvidos por via extrajudicial, é competente o foro do Tribunal Judicial da Comarca de Viseu, com expressa renúncia a qualquer outro, salvo quando o consumidor beneficie de foro mais favorável ao abrigo da legislação aplicável.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>12. Disposições Gerais</SectionTitle>
      <BulletList items={[
        '<strong>Integralidade:</strong> estes termos constituem a totalidade do acordo entre as partes em relação ao objeto aqui tratado, substituindo quaisquer entendimentos anteriores.',
        '<strong>Separabilidade:</strong> caso qualquer disposição destes termos seja considerada inválida ou inexequível, as restantes disposições manter-se-ão em pleno vigor e efeito.',
        '<strong>Renúncia:</strong> a não exigência do cumprimento de qualquer disposição não constitui renúncia ao direito de a fazer cumprir no futuro.',
        '<strong>Cessão:</strong> o utilizador não pode ceder os seus direitos ou obrigações ao abrigo destes termos sem o consentimento prévio da UltraPet.Top.',
        '<strong>Comunicações:</strong> as comunicações entre as partes deverão ser efetuadas por email ou por escrito para a morada indicada no presente documento.',
      ]} />
    </div>
  )
}

// ─── Page: Política de Cookies ─────────────────────────────────────────────────

function CookiesPage() {
  return (
    <div className="space-y-1">
      <SectionTitle>1. O Que São Cookies</SectionTitle>
      <Body>
        Cookies são pequenos ficheiros de texto que são armazenados no seu dispositivo (computador, tablet ou telemóvel) quando visita o nosso website. Eles permitem que o website reconheça o seu dispositivo e armazene informações sobre as suas preferências ou ações anteriores.
      </Body>
      <Body>
        Os cookies podem ser de primeira parte (colocados por nós) ou de terceiros (colocados por serviços externos que operam no nosso website, como o Google Analytics ou a Stripe).
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>2. Tipos de Cookies Utilizados</SectionTitle>

      <SubSection>a) Cookies Essenciais</SubSection>
      <Body>
        Estes cookies são necessários para o funcionamento básico do website. Não podem ser desativados, pois sem eles o website não funcionaria corretamente.
      </Body>
      <div className="overflow-x-auto my-2">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-ultra-border-light">
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Cookie</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Finalidade</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Duração</th>
              <th className="py-2 font-semibold text-ultra-text-secondary">Tipo</th>
            </tr>
          </thead>
          <tbody className="text-ultra-text-muted">
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">ultrapet_session</td>
              <td className="py-2 pr-3">Mantém a sessão do utilizador durante a navegação</td>
              <td className="py-2 pr-3">Sessão</td>
              <td className="py-2">Primeira parte</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">cookie_consent</td>
              <td className="py-2 pr-3">Armazena o consentimento do utilizador para cookies</td>
              <td className="py-2 pr-3">1 ano</td>
              <td className="py-2">Primeira parte</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">XSRF-TOKEN</td>
              <td className="py-2 pr-3">Proteção contra ataques de falsificação de solicitação entre sites (CSRF)</td>
              <td className="py-2 pr-3">Sessão</td>
              <td className="py-2">Primeira parte</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-mono text-ultra-emerald">ultrapet_region</td>
              <td className="py-2 pr-3">Armazena a preferência de região (PT/BR) do utilizador</td>
              <td className="py-2 pr-3">1 ano</td>
              <td className="py-2">Primeira parte</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SubSection>b) Cookies Funcionais</SubSection>
      <Body>
        Estes cookies permitem que o website lembre as suas escolhas (como idioma, região ou definições de visualização) e forneçam funcionalidades melhoradas e personalizadas.
      </Body>
      <div className="overflow-x-auto my-2">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-ultra-border-light">
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Cookie</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Finalidade</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Duração</th>
              <th className="py-2 font-semibold text-ultra-text-secondary">Tipo</th>
            </tr>
          </thead>
          <tbody className="text-ultra-text-muted">
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">ultrapet_cart</td>
              <td className="py-2 pr-3">Armazena os itens do carrinho de compras</td>
              <td className="py-2 pr-3">30 dias</td>
              <td className="py-2">Primeira parte</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">ultrapet_recent</td>
              <td className="py-2 pr-3">Armazena os produtos recentemente visualizados</td>
              <td className="py-2 pr-3">7 dias</td>
              <td className="py-2">Primeira parte</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-mono text-ultra-emerald">ultrapet_theme</td>
              <td className="py-2 pr-3">Armazena a preferência de tema (claro/escuro)</td>
              <td className="py-2 pr-3">1 ano</td>
              <td className="py-2">Primeira parte</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SubSection>c) Cookies Analíticos</SubSection>
      <Body>
        Estes cookies ajudam-nos a compreender como os visitantes interagem com o website, recolhendo informações de forma anónima e agregada.
      </Body>
      <div className="overflow-x-auto my-2">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-ultra-border-light">
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Cookie</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Finalidade</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Duração</th>
              <th className="py-2 font-semibold text-ultra-text-secondary">Tipo</th>
            </tr>
          </thead>
          <tbody className="text-ultra-text-muted">
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">_ga</td>
              <td className="py-2 pr-3">Distingue utilizadores únicos (Google Analytics 4)</td>
              <td className="py-2 pr-3">2 anos</td>
              <td className="py-2">Terceiro (Google)</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">_ga_*</td>
              <td className="py-2 pr-3">Mantém o estado da sessão (Google Analytics 4)</td>
              <td className="py-2 pr-3">2 anos</td>
              <td className="py-2">Terceiro (Google)</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-mono text-ultra-emerald">_gid</td>
              <td className="py-2 pr-3">Distingue utilizadores dentro de 24 horas (Universal Analytics)</td>
              <td className="py-2 pr-3">24 horas</td>
              <td className="py-2">Terceiro (Google)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SubSection>d) Cookies de Marketing</SubSection>
      <Body>
        Estes cookies são utilizados para apresentar publicidade relevante e personalizada. Podem ser colocados por parceiros publicitários através do nosso website.
      </Body>
      <div className="overflow-x-auto my-2">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-ultra-border-light">
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Cookie</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Finalidade</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Duração</th>
              <th className="py-2 font-semibold text-ultra-text-secondary">Tipo</th>
            </tr>
          </thead>
          <tbody className="text-ultra-text-muted">
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3 font-mono text-ultra-emerald">_fbp</td>
              <td className="py-2 pr-3">Rastreio de conversões do Facebook Pixel</td>
              <td className="py-2 pr-3">3 meses</td>
              <td className="py-2">Terceiro (Meta)</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-mono text-ultra-emerald">_gcl_au</td>
              <td className="py-2 pr-3">Rastreio de conversões do Google Ads</td>
              <td className="py-2 pr-3">3 meses</td>
              <td className="py-2">Terceiro (Google)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>3. Como Gerir Cookies</SectionTitle>
      <Body>
        Pode gerir e controlar os cookies de várias formas:
      </Body>
      <BulletList items={[
        '<strong>Banner de consentimento:</strong> quando visita o nosso website pela primeira vez, pode aceitar ou personalizar as categorias de cookies através do banner de consentimento.',
        '<strong>Definições do navegador:</strong> a maioria dos navegadores permite-lhe gerir, bloquear ou eliminar cookies através das suas definições. Consulte a documentação do seu navegador para obter instruções específicas.',
        '<strong>Plataformas de opt-out:</strong> pode desativar cookies de marketing de terceiros diretamente nas respetivas plataformas (Google Ads Settings, Facebook Ad Preferences).',
      ]} />
      <LegalHighlight>
        A desativação de certos cookies pode afetar a funcionalidade e a experiência de navegação no website. Os cookies essenciais não podem ser desativados, pois são necessários para o funcionamento básico da plataforma.
      </LegalHighlight>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>4. Cookies de Terceiros</SectionTitle>
      <SubSection>Google Analytics</SubSection>
      <Body>
        Utilizamos o Google Analytics 4 para analisar o tráfego e o comportamento dos utilizadores no nosso website. Os dados recolhidos são anónimos e agregados, e são processados pela Google LLC em conformidade com o RGPD. Para mais informações sobre como a Google trata os seus dados, consulte a{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-ultra-emerald hover:underline">
          Política de Privacidade do Google
        </a>.
      </Body>
      <SubSection>Stripe</SubSection>
      <Body>
        A Stripe, Inc. pode colocar cookies no seu dispositivo durante o processo de pagamento para garantir a segurança e o funcionamento do processamento de pagamentos. Para mais informações, consulte a{' '}
        <a href="https://stripe.com/pt/cookies-policy/legal" target="_blank" rel="noopener noreferrer" className="text-ultra-emerald hover:underline">
          Política de Cookies da Stripe
        </a>.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>5. Alterações a Esta Política</SectionTitle>
      <Body>
        A UltraPet.Top reserva-se o direito de atualizar esta Política de Cookies a qualquer momento para refletir alterações nos cookies utilizados ou por razões regulamentares. Quaisquer alterações serão comunicadas através da atualização da data de «Última atualização» no topo desta página.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>6. Contacto</SectionTitle>
      <Body>
        Para questões relacionadas com a nossa utilização de cookies, contacte-nos através de:
      </Body>
      <CompanyBlock />
    </div>
  )
}

// ─── Page: Política de Envios ──────────────────────────────────────────────────

function ShippingPage() {
  return (
    <div className="space-y-1">
      <SectionTitle>1. Destinos de Envio</SectionTitle>
      <Body>
        A UltraPet.Top efetua envios para os seguintes destinos:
      </Body>
      <div className="overflow-x-auto my-2">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-ultra-border-light">
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Destino</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Transportadora</th>
              <th className="py-2 font-semibold text-ultra-text-secondary">Prazo Estimado</th>
            </tr>
          </thead>
          <tbody className="text-ultra-text-muted">
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Portugal Continental</td>
              <td className="py-2 pr-3">CTT Expresso, DPD</td>
              <td className="py-2">1–3 dias úteis</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Ilhas (Açores e Madeira)</td>
              <td className="py-2 pr-3">CTT Expresso</td>
              <td className="py-2">3–7 dias úteis</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Europa (UE)</td>
              <td className="py-2 pr-3">DPD, GLS</td>
              <td className="py-2">3–7 dias úteis</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Brasil</td>
              <td className="py-2 pr-3">SEUR, DHL</td>
              <td className="py-2">7–15 dias úteis</td>
            </tr>
            <tr>
              <td className="py-2 pr-3">Resto do Mundo</td>
              <td className="py-2 pr-3">DHL, UPS</td>
              <td className="py-2">10–20 dias úteis</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>2. Prazos de Entrega</SectionTitle>
      <Body>
        Os prazos de entrega indicados são estimativas e contam a partir da data de expedição da encomenda (confirmada por email). Os prazos referem-se a <strong>dias úteis</strong> (segunda a sexta, excluindo feriados nacionais e locais do destino).
      </Body>
      <Body>
        Para encomendas com produtos de vendedores do marketplace, o prazo de entrega poderá variar consoante o vendedor. O prazo total será indicado na página do produto e na confirmação da encomenda.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>3. Custos de Envio</SectionTitle>
      <LegalHighlight>
        <strong>Envio gratuito em Portugal Continental</strong> para encomendas com valor igual ou superior a <strong>50,00 €</strong> (cinquenta euros), antes de IVA.
      </LegalHighlight>
      <div className="overflow-x-auto my-2">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-ultra-border-light">
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Destino</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Envio Standard</th>
              <th className="py-2 pr-3 font-semibold text-ultra-text-secondary">Envio Expresso</th>
              <th className="py-2 font-semibold text-ultra-text-secondary">Gratuito acima de</th>
            </tr>
          </thead>
          <tbody className="text-ultra-text-muted">
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Portugal Continental</td>
              <td className="py-2 pr-3">3,99 €</td>
              <td className="py-2 pr-3">6,99 €</td>
              <td className="py-2">50,00 €</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Açores</td>
              <td className="py-2 pr-3">7,99 €</td>
              <td className="py-2 pr-3">12,99 €</td>
              <td className="py-2 text-ultra-text-light">—</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Madeira</td>
              <td className="py-2 pr-3">6,99 €</td>
              <td className="py-2 pr-3">11,99 €</td>
              <td className="py-2 text-ultra-text-light">—</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Europa (UE)</td>
              <td className="py-2 pr-3">9,99 €</td>
              <td className="py-2 pr-3">18,99 €</td>
              <td className="py-2 text-ultra-text-light">—</td>
            </tr>
            <tr className="border-b border-ultra-border-light/50">
              <td className="py-2 pr-3">Brasil</td>
              <td className="py-2 pr-3">19,99 €</td>
              <td className="py-2 pr-3">34,99 €</td>
              <td className="py-2 text-ultra-text-light">—</td>
            </tr>
            <tr>
              <td className="py-2 pr-3">Resto do Mundo</td>
              <td className="py-2 pr-3">29,99 €</td>
              <td className="py-2 pr-3">49,99 €</td>
              <td className="py-2 text-ultra-text-light">—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <FinePrint>
        Os custos de envio para encomendas com peso ou dimensões superiores ao padrão poderão ser ajustados. Neste caso, o utilizador será informado antes da confirmação da encomenda.
      </FinePrint>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>4. Processo de Expedição</SectionTitle>
      <NumberedList items={[
        '<strong>Confirmação:</strong> após a confirmação do pagamento, a encomenda é processada internamente (verificação de stock, embalagem).',
        '<strong>Preparação:</strong> o prazo de preparação é de 1–2 dias úteis para produtos em stock. Produtos sob encomenda podem ter um prazo de preparação adicional, indicado na página do produto.',
        '<strong>Expedição:</strong> após a expedição, o utilizador recebe um email de confirmação com o número de rastreio e a transportadora responsável.',
        '<strong>Transit:</strong> a encomenda é transportada para o destino indicado.',
        '<strong>Entrega:</strong> a encomenda é entregue no endereço indicado, mediante assinatura ou confirmação de receção.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>5. Rastreio de Encomendas</SectionTitle>
      <Body>
        Todas as encomendas incluem rastreio em tempo real. Após a expedição, o utilizador receberá um email com o número de rastreio e um link direto para acompanhar o estado da entrega no website da transportadora.
      </Body>
      <Body>
        O rastreio também está disponível na sua conta UltraPet.Top, na secção «As Minhas Encomendas».
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>6. Atrasos e Circunstâncias Extraordinárias</SectionTitle>
      <Body>
        A UltraPet.Top não se responsabiliza por atrasos na entrega causados por:
      </Body>
      <BulletList items={[
        'Força maior ou circunstâncias extraordinárias (desastres naturais, pandemias, conflitos armados).',
        'Greves de transportadoras ou serviços aduaneiros.',
        'Condições meteorológicas adversas.',
        'Atrasos aduaneiros em envios internacionais (para os quais podem ser devidas taxas adicionais pelo destinatário).',
        'Morada incompleta, incorreta ou inacessível.',
        'Falha na receção por parte do destinatário.',
      ]} />
      <Body>
        Em caso de atrasos significativos, a UltraPet.Top informará o utilizador sobre o estado da encomenda e o prazo estimado de entrega atualizado.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>7. Entregas Falhadas</SectionTitle>
      <Body>
        Caso a entrega não possa ser efetuada (destinatário ausente, morada incorreta, recusa de receção), a transportadora efetuará até <strong>2 tentativas adicionais</strong> de entrega em dias úteis consecutivos. Após as tentativas sem sucesso:
      </Body>
      <BulletList items={[
        'A encomenda será devolvida ao armazém da transportadora e ficará disponível para levantamento durante um período limitado (geralmente 5–10 dias úteis).',
        'Se a encomenda não for levantada dentro do prazo, será devolvida à UltraPet.Top.',
        'Os custos de reenvio serão da responsabilidade do comprador.',
        'Encomendas devolvidas por não levantamento poderão ser sujeitas a uma taxa de armazenamento e reenvio.',
      ]} />
    </div>
  )
}

// ─── Page: Devoluções e Reembolsos ─────────────────────────────────────────────

function ReturnsPage() {
  return (
    <div className="space-y-1">
      <SectionTitle>1. Direito de Retratação</SectionTitle>
      <LegalHighlight>
        Nos termos do Decreto-Lei n.º 24/2014, de 14 de fevereiro, e da Diretiva 2011/83/UE, o consumidor tem o direito de retratar o contrato de compra à distância, sem necessidade de indicação de motivo, no prazo de <strong>14 dias</strong> a contar da data de receção dos produtos.
      </LegalHighlight>
      <Body>
        Para exercer o direito de retratação, o consumidor deverá notificar a UltraPet.Top da sua decisão através de:
      </Body>
      <BulletList items={[
        'Email para <a href="mailto:suporte@ultrapet.top" className="text-ultra-emerald hover:underline">suporte@ultrapet.top</a> com o assunto «Devolução — [número da encomenda]»',
        'Contacto através da secção «As Minhas Encomendas» na sua conta UltraPet.Top',
        'Comunicação escrita para a morada: Rua Viscondes do Banho, Nº 9, 3560-181 Sátão, Portugal',
      ]} />
      <Body>
        O consumidor deverá enviar ou devolver os produtos no prazo máximo de <strong>14 dias</strong> a contar da data em que comunicou a decisão de retratação.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>2. Condições de Devolução</SectionTitle>
      <Body>Para que a devolução seja aceite, os produtos deverão cumprir os seguintes requisitos:</Body>
      <BulletList items={[
        'Estar na sua <strong>embalagem original</strong>, completa e em bom estado.',
        'Não apresentar sinais de <strong>uso, lavagem, alteração ou dano</strong>.',
        'Incluir todos os <strong>acessórios, manuais e componentes</strong> originais.',
        'Ter as <strong>etiquetas</strong> intactas e coladas.',
        'Ser acompanhados do <strong>documento de encomenda</strong> ou fatura.',
      ]} />
      <Body>
        Recomendamos a utilização da embalagem de envio original para a devolução. Os custos de envio da devolução são da responsabilidade do consumidor, salvo se o produto estiver defeituoso ou incorreto.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>3. Exclusões do Direito de Retratação</SectionTitle>
      <Body>
        O direito de retratação não se aplica aos seguintes produtos, nos termos do Art.º 16.º do Decreto-Lei n.º 24/2014:
      </Body>
      <BulletList items={[
        '<strong>Produtos personalizados:</strong> produtos confeccionados de acordo com as especificações do consumidor (ex.: coleiras com nome gravado, camisas personalizadas).',
        '<strong>Produtos de higiene e cuidados pessoais para animais:</strong> shampoos, perfumes, produtos de higiene dental, produtos de limpeza auricular e ocular (devido a razões de saúde e segurança).',
        '<strong>Alimentação e suplementos:</strong> alimentos para animais, snacks, vitaminas e suplementos alimentares, uma vez abertos.',
        '<strong>Produtos selados:</strong> produtos que, por razões de proteção da saúde ou higiene, não sejam adequados a serem devolvidos após a abertura do selo.',
        '<strong>Medicamentos veterinários:</strong> nos termos da legislação aplicável.',
        '<strong>Produtos perecíveis:</strong> produtos com prazo de validade limitado.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>4. Processo de Devolução</SectionTitle>
      <NumberedList items={[
        '<strong>Pedido de devolução:</strong> contacte-nos através dos canais indicados acima, fornecendo o número da encomenda e o motivo da devolução.',
        '<strong>Aprovação:</strong> a UltraPet.Top analisará o pedido e enviará as instruções de devolução, incluindo o endereço de devolução e, se aplicável, uma etiqueta de envio pré-paga.',
        '<strong>Expedição:</strong> envie os produtos de acordo com as instruções fornecidas, utilizando um método de envio com rastreio.',
        '<strong>Inspeção:</strong> à receção dos produtos, a UltraPet.Top procederá à inspeção para verificar o cumprimento das condições de devolução.',
        '<strong>Confirmação:</strong> após a aprovação da devolução, será enviado um email de confirmação.',
      ]} />
      <FinePrint>
        O prazo para a confirmação da devolução é de 5 dias úteis após a receção dos produtos no nosso armazém.
      </FinePrint>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>5. Reembolsos</SectionTitle>
      <SubSection>a) Método de reembolso</SubSection>
      <Body>
        O reembolso será efetuado através do <strong>mesmo método de pagamento</strong> utilizado na compra:
      </Body>
      <BulletList items={[
        '<strong>Cartão de crédito/débito:</strong> o reembolso será creditado na conta do cartão utilizado. O prazo de processamento depende da instituição financeira (geralmente 5–10 dias úteis).',
        '<strong>MB WAY:</strong> o reembolso será enviado para o número MB WAY utilizado.',
        '<strong>Multibanco (referência):</strong> o reembolso será efetuado por transferência bancária para o IBAN fornecido pelo cliente.',
        '<strong>PIX:</strong> o reembolso será enviado para a chave PIX utilizada na compra.',
      ]} />
      <SubSection>b) Prazo de reembolso</SubSection>
      <Body>
        O reembolso será processado no prazo máximo de <strong>14 dias</strong> a contar da data em que recebemos os produtos devolvidos, ou da data em que nos foi fornecida a prova de envio dos produtos, consoante o que ocorrer primeiro, conforme o Art.º 14.º do Decreto-Lei n.º 24/2014.
      </Body>
      <SubSection>c) Deduções</SubSection>
      <Body>
        A UltraPet.Top poderá efetuar deduções ao valor do reembolso nos seguintes casos:
      </Body>
      <BulletList items={[
        'Diminuição do valor dos produtos resultante de manuseamento que não seja o necessário para verificar a natureza, as características e o funcionamento dos produtos.',
        'Custos de envio originais, caso a devolução não seja devida a produto defeituoso ou incorreto.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>6. Trocas</SectionTitle>
      <Body>
        Para efetuar uma troca por um produto diferente (tamanho, cor, modelo):
      </Body>
      <BulletList items={[
        'Solicite a devolução do produto original conforme o processo descrito acima.',
        'Efetue uma nova encomenda do produto pretendido.',
        'Após a aprovação da devolução, o reembolso do produto original será processado.',
      ]} />
      <Body>
        Não efetuamos trocas diretas. O processo é sempre de devolução seguida de nova compra, garantindo maior agilidade e transparência.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>7. Produtos Defeituosos</SectionTitle>
      <Body>
        Se receber um produto defeituoso, danificado ou diferente do encomendado, contacte-nos num prazo de <strong>48 horas</strong> após a receção, enviando fotografias que demonstrem o problema. A UltraPet.Top assumirá os custos de devolução e reenvio, e procederá ao reembolso integral ou à substituição do produto, consoante a preferência do consumidor.
      </Body>
      <Body>
        Os produtos vendidos pela UltraPet.Top beneficiam da <strong>garantia legal de conformidade</strong> prevista no Decreto-Lei n.º 67/2003, de 8 de abril, com as alterações introduzidas pelo Decreto-Lei n.º 84/2021, de 18 de outubro, que estabelece um prazo de garantia de <strong>2 anos</strong> para bens de consumo.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>8. Contacto</SectionTitle>
      <Body>
        Para questões relacionadas com devoluções e reembolsos, contacte-nos:
      </Body>
      <CompanyBlock />
    </div>
  )
}

// ─── Page: Métodos de Pagamento ────────────────────────────────────────────────

function PaymentMethodsPage() {
  return (
    <div className="space-y-1">
      <SectionTitle>1. Métodos Aceites</SectionTitle>
      <Body>
        A UltraPet.Top aceita os seguintes métodos de pagamento, processados de forma segura pela <strong>Stripe, Inc.</strong>:
      </Body>

      <SubSection>a) Cartões de Crédito e Débito</SubSection>
      <div className="grid grid-cols-2 gap-3 my-3">
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-sm font-semibold text-ultra-text">Visa</p>
          <p className="text-xs text-ultra-text-muted mt-1">Cartões Visa de crédito e débito, incluindo Visa Electron e V Pay.</p>
        </div>
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-sm font-semibold text-ultra-text">Mastercard</p>
          <p className="text-xs text-ultra-text-muted mt-1">Cartões Mastercard de crédito e débito, incluindo Maestro.</p>
        </div>
      </div>

      <SubSection>b) Pagamentos Mobile</SubSection>
      <div className="grid grid-cols-2 gap-3 my-3">
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-sm font-semibold text-ultra-text">MB WAY</p>
          <p className="text-xs text-ultra-text-muted mt-1">Pagamento instantâneo via MB WAY. Confirme com o seu PIN no telemóvel. Limite por transação: 5.000 €.</p>
        </div>
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-sm font-semibold text-ultra-text">Google Pay</p>
          <p className="text-xs text-ultra-text-muted mt-1">Pagamento rápido e seguro com o seu dispositivo Android. Não partilhamos os dados do seu cartão.</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 my-3">
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-sm font-semibold text-ultra-text">Apple Pay</p>
          <p className="text-xs text-ultra-text-muted mt-1">Pagamento com Face ID ou Touch ID no seu dispositivo Apple. Rápido, privado e seguro.</p>
        </div>
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-sm font-semibold text-ultra-text">PIX</p>
          <p className="text-xs text-ultra-text-muted mt-1">Pagamento instantâneo via PIX para clientes brasileiros. Disponível 24/7, sem custo adicional.</p>
        </div>
      </div>

      <SubSection>c) Referência Multibanco</SubSection>
      <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 my-3 text-center">
        <p className="text-sm font-semibold text-ultra-text">Multibanco</p>
        <p className="text-xs text-ultra-text-muted mt-1">
          Gere uma referência de pagamento Multibanco no checkout e efetue o pagamento em qualquer caixa automático Multibanco ou através do seu banco online. A referência é válida por 3 dias úteis. A encomenda será processada após a confirmação do pagamento (pode demorar até 1 dia útil).
        </p>
      </div>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>2. Segurança dos Pagamentos</SectionTitle>
      <Body>
        A segurança dos seus pagamentos é a nossa prioridade máxima. Utilizamos as seguintes medidas de segurança:
      </Body>
      <BulletList items={[
        '<strong>Stripe:</strong> todos os pagamentos são processados pela Stripe, Inc., uma das plataformas de pagamentos mais seguras do mundo, certificada <strong>PCI DSS Nível 1</strong> — o nível mais elevado de conformidade com o Payment Card Industry Data Security Standard.',
        '<strong>Encriptação SSL/TLS:</strong> todas as comunicações entre o seu navegador e os nossos servidores são encriptadas com certificados SSL/TLS de 256 bits, garantindo que os seus dados de pagamento estão protegidos durante a transmissão.',
        '<strong>Tokenização:</strong> os dados do seu cartão são tokenizados pela Stripe, o que significa que os números reais do cartão nunca são armazenados nos nossos servidores.',
        '<strong>Autenticação 3D Secure (3DS):</strong> para pagamentos com cartão, pode ser solicitada uma autenticação adicional junto do seu banco (como um código SMS ou notificação na app bancária) para verificar a sua identidade.',
        '<strong>Detecção de fraude:</strong> a Stripe utiliza algoritmos de machine learning avançados para detetar e prevenir transações fraudulentas em tempo real.',
      ]} />
      <LegalHighlight>
        A UltraPet.Top <strong>nunca</strong> armazena, nem tem acesso a, os dados completos do seu cartão de crédito ou débito. Todas as transações são processadas em ambiente seguro pela Stripe.
      </LegalHighlight>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>3. Processo de Pagamento</SectionTitle>
      <NumberedList items={[
        'Na página de checkout, selecione os produtos e verifique o resumo da encomenda.',
        'Introduza ou confirme os dados de faturação (nome, morada, NIF).',
        'Selecione o método de pagamento pretendido.',
        'Para pagamentos com cartão: introduza os dados do cartão diretamente no formulário seguro da Stripe incorporado na página.',
        'Para MB WAY: introduza o seu número de telemóvel associado ao MB WAY e confirme o pagamento na app.',
        'Para Multibanco: gere a referência de pagamento e efetue o pagamento na rede Multibanco.',
        'Para PIX: escaneie o código QR ou copie o código PIX e efetue o pagamento na sua app bancária.',
        'Após a confirmação do pagamento, receberá a confirmação da encomenda por email.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>4. Faturação e Recibos</SectionTitle>
      <Body>
        Após a confirmação do pagamento:
      </Body>
      <BulletList items={[
        'A <strong>fatura</strong> será enviada por email para o endereço indicado na encomenda, no prazo máximo de 48 horas.',
        'A fatura também estará disponível na sua conta UltraPet.Top, na secção «As Minhas Encomendas».',
        'Para clientes que necessitem de fatura com dados de empresa, deverão indicar o nome da empresa, NIF e morada nos dados de faturação.',
        'Para pagamentos por Multibanco, a fatura será emitida após a confirmação do pagamento.',
      ]} />

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>5. Divisão de Pagamentos</SectionTitle>
      <Body>
        Atualmente, a UltraPet.Top <strong>não oferece</strong> a possibilidade de dividir pagamentos em prestações. Todos os pagamentos são efetuados numa única transação.
      </Body>
      <Body>
        Estamos a trabalhar para disponibilizar opções de pagamento fracionado no futuro. Caso tenha interesse, contacte-nos para ser informado quando esta funcionalidade estiver disponível.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>6. Moedas Aceites</SectionTitle>
      <Body>A UltraPet.Top aceita pagamentos nas seguintes moedas:</Body>
      <div className="grid grid-cols-2 gap-3 my-3">
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-lg font-bold text-ultra-text">€</p>
          <p className="text-xs text-ultra-text-muted mt-1">Euro (EUR) — Moeda padrão para Portugal e Europa</p>
        </div>
        <div className="rounded-xl bg-white border border-ultra-border-light shadow-warm p-4 text-center">
          <p className="text-lg font-bold text-ultra-text">R$</p>
          <p className="text-xs text-ultra-text-muted mt-1">Real Brasileiro (BRL) — Moeda padrão para o Brasil</p>
        </div>
      </div>
      <Body>
        A moeda apresentada é automaticamente selecionada com base na região do utilizador (Portugal/Brasil) e pode ser alterada no seletor de região no cabeçalho do website. Os preços em BRL são indicativos e sujeitos à taxa de câmbio aplicável no momento do processamento do pagamento.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>7. Problemas com Pagamentos</SectionTitle>
      <Body>
        Caso encontre dificuldades ao efetuar um pagamento:
      </Body>
      <BulletList items={[
        '<strong>Cartão recusado:</strong> verifique se os dados do cartão estão corretos, se tem saldo suficiente e se o seu banco não está a bloquear a transação (contacte o seu banco para autorizar o pagamento internacional).',
        '<strong>MB WAY não recebido:</strong> verifique se o número de telemóvel está correto e se a app MB WAY está atualizada.',
        '<strong>Referência Multibanco expirada:</strong> as referências são válidas por 3 dias úteis. Se expirou, inicie uma nova encomenda.',
        '<strong>PIX não processado:</strong> verifique se efetuou o pagamento dentro do prazo e se o valor está correto.',
      ]} />
      <Body>
        Se o problema persistir, contacte o nosso apoio ao cliente através de{' '}
        <a href="mailto:suporte@ultrapet.top" className="text-ultra-emerald hover:underline">suporte@ultrapet.top</a>, indicando o número da encomenda e o método de pagamento utilizado. Responderemos no prazo de 24 horas úteis.
      </Body>

      <Separator className="my-3 bg-ultra-border-light" />

      <SectionTitle>8. Contacto</SectionTitle>
      <Body>
        Para questões relacionadas com métodos de pagamento, contacte-nos:
      </Body>
      <CompanyBlock />
    </div>
  )
}

// ─── Page Content Renderer ─────────────────────────────────────────────────────

const PAGE_CONTENT: Record<LegalPageId, React.FC> = {
  privacy: PrivacyPage,
  terms: TermsPage,
  cookies: CookiesPage,
  shipping: ShippingPage,
  returns: ReturnsPage,
  'payment-methods': PaymentMethodsPage,
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function LegalPagesModal() {
  const legalPageOpen = useUltraPawStore((s) => s.legalPageOpen)
  const setLegalPageOpen = useUltraPawStore((s) => s.setLegalPageOpen)

  if (!legalPageOpen) return null

  const meta = PAGE_META[legalPageOpen]
  const PageContent = PAGE_CONTENT[legalPageOpen]

  return (
    <Sheet
      open={!!legalPageOpen}
      onOpenChange={(open) => {
        if (!open) setLegalPageOpen(null)
      }}
    >
      <SheetContent
        side="right"
        className="w-full sm:max-w-2xl bg-ultra-cream border-ultra-border-light p-0"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-ultra-cream/90 backdrop-blur-xl border-b border-ultra-border-light">
          <SheetHeader className="pt-6 pb-4 px-6">
            {/* Back button row */}
            <button
              type="button"
              onClick={() => setLegalPageOpen(null)}
              className="flex items-center gap-2 text-sm text-ultra-text-muted hover:text-ultra-text transition-colors mb-2 w-fit"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              Voltar
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-emerald text-white shrink-0">
                {meta.icon}
              </div>
              <div>
                <SheetTitle className="text-3xl font-bold tracking-tight text-ultra-text">
                  {meta.title}
                </SheetTitle>
                <div className="mt-1">
                  <LastUpdatedBadge date={meta.lastUpdated} />
                </div>
              </div>
            </div>
          </SheetHeader>

          {/* Table of Contents — navigation chips to other pages */}
          <div className="px-6 pb-3">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(PAGE_META) as LegalPageId[]).map((id) => {
                const pageMeta = PAGE_META[id]
                const isActive = id === legalPageOpen
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setLegalPageOpen(id)}
                    className={`
                      inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all
                      ${
                        isActive
                          ? 'gradient-emerald text-white shadow-sm'
                          : 'bg-white border border-ultra-border-light text-ultra-text-muted hover:text-ultra-text hover:border-ultra-border'
                      }
                    `}
                  >
                    {pageMeta.icon}
                    {pageMeta.title}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Scrollable content */}
        <ScrollArea className="flex-1 h-[calc(100vh-220px)]">
          <div className="px-6 py-6">
            <PageContent />
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="border-t border-ultra-border-light bg-ultra-cream/90 backdrop-blur-xl px-6 py-4">
          <FinePrint>
            © {new Date().getFullYear()} Monteiro, Amaro &amp; Correia, Lda. Todos os direitos reservados. UltraPet.Top — NIF: 516454528.
          </FinePrint>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default LegalPagesModal