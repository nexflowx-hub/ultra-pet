'use client'
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sheet, SheetContent, SheetHeader, SheetTitle,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useUltraPawStore, type PaymentMethodType } from '@/store/ultrapaw-store'
import {
  Smartphone, Building2, CreditCard, QrCode,
  CheckCircle2, Copy, ArrowLeft, Loader2, AlertCircle, X,
  Shield, Lock,
} from 'lucide-react'

const paymentMethods = [
  { key: 'mb_way' as PaymentMethodType, icon: Smartphone, label: 'MB WAY', region: 'PT' as const },
  { key: 'multibanco' as PaymentMethodType, icon: Building2, label: 'Multibanco', region: 'PT' as const },
  { key: 'card' as PaymentMethodType, icon: CreditCard, label: 'Cartão', region: 'ALL' as const },
  { key: 'pix' as PaymentMethodType, icon: QrCode, label: 'PIX', region: 'BR' as const },
]

const formVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

export function CheckoutModal() {
  const {
    checkoutOpen,
    setCheckoutOpen,
    cart,
    cartTotal,
    currencySymbol,
    currency,
    region,
  } = useUltraPawStore()

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>(
    region === 'BR' ? 'pix' : 'mb_way'
  )
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentResult, setPaymentResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [cardClientSecret, setCardClientSecret] = useState<string | null>(null)

  const visibleMethods = paymentMethods.filter(
    (m) => m.region === 'ALL' || m.region === region
  )

  const resetPaymentState = useCallback(() => {
    setPaymentResult(null)
    setError(null)
    setCardClientSecret(null)
    setCopied(false)
  }, [])

  const handleMethodChange = useCallback((method: PaymentMethodType) => {
    if (isProcessing) return
    setSelectedMethod(method)
    resetPaymentState()
  }, [isProcessing, resetPaymentState])

  const handleClose = useCallback(() => {
    setCheckoutOpen(false)
    // Reset state after close animation
    setTimeout(() => {
      resetPaymentState()
      setPhone('')
      setEmail('')
    }, 300)
  }, [setCheckoutOpen, resetPaymentState])

  const formatAmount = (cents: number) => {
    return `${currencySymbol}${(cents / 100).toFixed(2)}`
  }

  const validateForm = useCallback((): boolean => {
    setError(null)

    if (selectedMethod === 'mb_way') {
      const digits = phone.replace(/\D/g, '')
      if (digits.length !== 9) {
        setError('Introduza um número de telemóvel válido (9 dígitos).')
        return false
      }
    }

    if (selectedMethod !== 'mb_way') {
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('Introduza um email válido.')
        return false
      }
    }

    if (cart.length === 0) {
      setError('O carrinho está vazio.')
      return false
    }

    return true
  }, [selectedMethod, phone, email, cart.length])

  const handleSubmit = useCallback(async () => {
    if (!validateForm() || isProcessing) return

    setIsProcessing(true)
    setError(null)

    const amount = Math.round(cartTotal() * 100)
    const payload: Record<string, unknown> = {
      amount,
      currency: region === 'PT' ? 'EUR' : 'BRL',
      payment_method_types: [selectedMethod],
      customer:
        selectedMethod === 'mb_way'
          ? { phone: `+351${phone.replace(/\D/g, '')}` }
          : { email },
    }

    try {
      if (selectedMethod === 'card') {
        // Card payments: create a payment intent first
        const res = await fetch('/api/payments/intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })

        const data = await res.json()

        if (!res.ok) {
          const message = data?.error?.message || 'Erro ao processar pagamento.'
          setError(message)
          return
        }

        setCardClientSecret(data.clientSecret)
        setPaymentResult(data)
      } else {
        // Direct charge: mb_way, multibanco, pix
        const res = await fetch('/api/payments/charge', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })

        const data = await res.json()

        if (!res.ok) {
          const message = data?.error?.message || 'Erro ao processar pagamento.'
          setError(message)
          return
        }

        setPaymentResult(data)
      }
    } catch {
      setError('Erro de ligação. Verifique a sua internet e tente novamente.')
    } finally {
      setIsProcessing(false)
    }
  }, [validateForm, isProcessing, cartTotal, region, selectedMethod, phone, email])

  const handleCopyPix = useCallback(async () => {
    if (!paymentResult?.copia_e_cola) return
    try {
      await navigator.clipboard.writeText(paymentResult.copia_e_cola)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: do nothing, clipboard may not be available
    }
  }, [paymentResult])

  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0)
  const total = cartTotal()

  return (
    <Sheet open={checkoutOpen} onOpenChange={(open) => !open && handleClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg bg-ultra-cream border-ultra-border overflow-y-auto p-0"
      >
        <div className="flex flex-col min-h-full">
          {/* ── Header ── */}
          <div className="bg-ultra-cream sticky top-0 z-10 px-5 pt-5 pb-4">
            <SheetHeader className="flex flex-row items-center justify-between space-y-0">
              <button
                onClick={handleClose}
                className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-ultra-warm transition-colors"
                aria-label="Fechar"
              >
                <X className="h-5 w-5 text-ultra-text-muted" />
              </button>
              <SheetTitle className="text-lg font-semibold text-ultra-text">
                Checkout
              </SheetTitle>
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-ultra-emerald-soft">
                <Shield className="h-4 w-4 text-ultra-emerald" />
              </div>
            </SheetHeader>

            {/* Order summary line */}
            <div className="mt-4 flex items-center justify-between rounded-xl bg-white border border-ultra-border-light px-4 py-3">
              <span className="text-sm text-ultra-text-muted">
                {itemCount} {itemCount === 1 ? 'artigo' : 'artigos'}
              </span>
              <span className="font-mono font-bold text-ultra-text">
                {currencySymbol}{total.toFixed(2)}
              </span>
            </div>
          </div>

          <Separator className="bg-ultra-border-light" />

          {/* ── Payment Method Selector ── */}
          <div className="px-5 pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ultra-text-muted mb-3">
              Método de Pagamento
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {visibleMethods.map((method) => {
                const isActive = selectedMethod === method.key
                const Icon = method.icon
                return (
                  <button
                    key={method.key}
                    onClick={() => handleMethodChange(method.key)}
                    disabled={isProcessing}
                    className={`
                      flex flex-col items-center justify-center gap-2 rounded-2xl border-2 p-4
                      transition-all duration-200 cursor-pointer
                      ${isActive
                        ? 'gradient-emerald text-white border-ultra-emerald shadow-md'
                        : 'bg-white border-ultra-border-light hover:border-ultra-emerald/30 text-ultra-text-secondary'
                      }
                      ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-xs font-semibold">{method.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <Separator className="bg-ultra-border-light mx-5 my-5" />

          {/* ── Payment Form Area ── */}
          <div className="px-5 flex-1">
            <AnimatePresence mode="wait">
              {/* ─── MB WAY ─── */}
              {selectedMethod === 'mb_way' && (
                <motion.div
                  key="mb_way"
                  variants={formVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  {!paymentResult ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-ultra-text mb-2">
                          Número de Telemóvel
                        </label>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center h-[46px] px-4 bg-ultra-surface border border-ultra-border rounded-xl text-sm text-ultra-text-muted font-mono whitespace-nowrap">
                            +351
                          </span>
                          <Input
                            type="tel"
                            placeholder="911111112"
                            value={phone}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '').slice(0, 9)
                              setPhone(val)
                              setError(null)
                            }}
                            className="flex-1 bg-ultra-surface border-ultra-border rounded-xl px-4 py-3 text-sm text-ultra-text placeholder:text-ultra-text-light focus:outline-none focus:ring-2 focus:ring-ultra-emerald/30"
                            disabled={isProcessing}
                          />
                        </div>
                      </div>

                      {error && (
                        <div className="flex items-center gap-2 text-ultra-rose text-xs">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <Button
                        onClick={handleSubmit}
                        disabled={isProcessing}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            A processar...
                          </span>
                        ) : (
                          'Pagar com MB WAY'
                        )}
                      </Button>
                    </div>
                  ) : (
                    /* MB WAY Success */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center text-center space-y-4 py-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-ultra-emerald-soft flex items-center justify-center">
                        <CheckCircle2 className="h-8 w-8 text-ultra-emerald" />
                      </div>
                      <div className="bg-ultra-emerald-soft text-ultra-emerald rounded-full px-4 py-3 text-sm font-semibold">
                        Notificação enviada
                      </div>
                      <p className="text-sm text-ultra-text-muted max-w-xs">
                        Confirme o pagamento na sua app MB WAY.
                      </p>
                      <Button
                        onClick={handleClose}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm mt-2 hover:opacity-90 transition-opacity"
                      >
                        Fechar
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* ─── MULTIBANCO ─── */}
              {selectedMethod === 'multibanco' && (
                <motion.div
                  key="multibanco"
                  variants={formVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  {!paymentResult ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-ultra-text mb-2">
                          Email
                        </label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            setError(null)
                          }}
                          className="w-full bg-ultra-surface border-ultra-border rounded-xl px-4 py-3 text-sm text-ultra-text placeholder:text-ultra-text-light focus:outline-none focus:ring-2 focus:ring-ultra-emerald/30"
                          disabled={isProcessing}
                        />
                      </div>

                      {error && (
                        <div className="flex items-center gap-2 text-ultra-rose text-xs">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <Button
                        onClick={handleSubmit}
                        disabled={isProcessing}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            A processar...
                          </span>
                        ) : (
                          'Gerar Referência Multibanco'
                        )}
                      </Button>
                    </div>
                  ) : (
                    /* Multibanco Result */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4"
                    >
                      <div className="bg-white rounded-2xl border-2 border-ultra-emerald/30 shadow-warm p-5 space-y-5">
                        {/* Entity */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-ultra-text-muted">Entidade</span>
                          <span className="font-mono text-xl font-bold text-ultra-text">
                            {paymentResult.action?.entity || '—'}
                          </span>
                        </div>
                        <Separator className="bg-ultra-border-light" />
                        {/* Reference */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-ultra-text-muted">Referência</span>
                          <span className="font-mono text-xl font-bold text-ultra-text">
                            {paymentResult.action?.reference || '—'}
                          </span>
                        </div>
                        <Separator className="bg-ultra-border-light" />
                        {/* Amount */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-ultra-text-muted">Valor</span>
                          <span className="font-mono text-xl font-bold text-ultra-text">
                            {paymentResult.action?.formatted_amount || formatAmount(Math.round(total * 100))}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-ultra-text-muted text-center">
                        Aguarde o comprovativo do seu banco após o pagamento.
                      </p>

                      <Button
                        onClick={handleClose}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm hover:opacity-90 transition-opacity"
                      >
                        Fechar
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* ─── CARTÃO DE CRÉDITO/DÉBITO ─── */}
              {selectedMethod === 'card' && (
                <motion.div
                  key="card"
                  variants={formVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  {!cardClientSecret ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-ultra-text mb-2">
                          Email
                        </label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            setError(null)
                          }}
                          className="w-full bg-ultra-surface border-ultra-border rounded-xl px-4 py-3 text-sm text-ultra-text placeholder:text-ultra-text-light focus:outline-none focus:ring-2 focus:ring-ultra-emerald/30"
                          disabled={isProcessing}
                        />
                      </div>

                      {error && (
                        <div className="flex items-center gap-2 text-ultra-rose text-xs">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <Button
                        onClick={handleSubmit}
                        disabled={isProcessing}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            A processar...
                          </span>
                        ) : (
                          'Pagar com Cartão'
                        )}
                      </Button>
                    </div>
                  ) : (
                    /* Card Payment SDK Mount Point */
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      {/* Payment element mount point */}
                      <div id="payment-element" />

                      {/* In production, initialize XPay SDK:
                      // const xpay = XPay('pk_test_xpayments_v3');
                      // xpay.mount({ clientSecret, element: '#payment-element' });
                      */}

                      {/* Sandbox simulated card form */}
                      <div className="bg-white rounded-2xl border border-ultra-border-light shadow-warm p-5 space-y-4">
                        <div className="flex items-center gap-2 mb-1">
                          <Lock className="h-4 w-4 text-ultra-emerald" />
                          <span className="text-xs font-semibold text-ultra-emerald uppercase tracking-wider">
                            Ambiente de Sandbox — formulário simulado
                          </span>
                        </div>

                        <div>
                          <label className="block text-xs text-ultra-text-muted mb-1.5">
                            Número do Cartão
                          </label>
                          <div className="bg-ultra-surface border border-ultra-border rounded-xl px-4 py-3 text-sm text-ultra-text-light font-mono flex items-center">
                            <CreditCard className="h-4 w-4 mr-3 text-ultra-text-light" />
                            4242 4242 4242 4242
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-ultra-text-muted mb-1.5">
                              Validade
                            </label>
                            <div className="bg-ultra-surface border border-ultra-border rounded-xl px-4 py-3 text-sm text-ultra-text-light font-mono">
                              12/28
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs text-ultra-text-muted mb-1.5">
                              CVV
                            </label>
                            <div className="bg-ultra-surface border border-ultra-border rounded-xl px-4 py-3 text-sm text-ultra-text-light font-mono">
                              •••
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={handleClose}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm hover:opacity-90 transition-opacity"
                      >
                        Fechar
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* ─── PIX ─── */}
              {selectedMethod === 'pix' && (
                <motion.div
                  key="pix"
                  variants={formVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  {!paymentResult ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-ultra-text mb-2">
                          Email
                        </label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            setError(null)
                          }}
                          className="w-full bg-ultra-surface border-ultra-border rounded-xl px-4 py-3 text-sm text-ultra-text placeholder:text-ultra-text-light focus:outline-none focus:ring-2 focus:ring-ultra-emerald/30"
                          disabled={isProcessing}
                        />
                      </div>

                      {error && (
                        <div className="flex items-center gap-2 text-ultra-rose text-xs">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <Button
                        onClick={handleSubmit}
                        disabled={isProcessing}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            A processar...
                          </span>
                        ) : (
                          'Gerar QR Code PIX'
                        )}
                      </Button>
                    </div>
                  ) : (
                    /* PIX QR Code Result */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4"
                    >
                      <div className="bg-white rounded-2xl border border-ultra-border-light shadow-warm p-5 flex flex-col items-center space-y-4">
                        {/* QR Code Image */}
                        {paymentResult.qr_code_url && (
                          <div className="rounded-xl overflow-hidden border border-ultra-border-light p-2 bg-white">
                            <img
                              src={paymentResult.qr_code_url}
                              alt="QR Code PIX"
                              className="w-48 h-48 object-contain"
                            />
                          </div>
                        )}

                        <p className="text-sm text-ultra-text-muted text-center">
                          Escaneie o QR Code ou copie o código abaixo para pagar.
                        </p>

                        <Separator className="bg-ultra-border-light w-full" />

                        {/* Copia e Cola */}
                        {paymentResult.copia_e_cola && (
                          <div className="w-full space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-ultra-text-muted">
                              Código Copia e Cola
                            </label>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-ultra-surface border border-ultra-border rounded-xl px-3 py-2.5 text-xs text-ultra-text-muted font-mono truncate select-all">
                                {paymentResult.copia_e_cola}
                              </div>
                              <button
                                onClick={handleCopyPix}
                                className="flex items-center justify-center w-10 h-10 rounded-full border border-ultra-border text-ultra-text-secondary hover:bg-ultra-warm transition-colors shrink-0"
                                aria-label="Copiar código PIX"
                              >
                                {copied ? (
                                  <CheckCircle2 className="h-4 w-4 text-ultra-emerald" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                              </button>
                            </div>
                            {copied && (
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-xs text-ultra-emerald font-medium text-center"
                              >
                                Copiado!
                              </motion.p>
                            )}
                          </div>
                        )}
                      </div>

                      <Button
                        onClick={handleClose}
                        className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm hover:opacity-90 transition-opacity"
                      >
                        Fechar
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Security Footer ── */}
          <div className="mt-auto pt-4 px-5 pb-5">
            <Separator className="bg-ultra-border-light mb-4" />
            <div className="flex items-center justify-center gap-2 text-xs text-ultra-text-muted">
              <Lock className="h-3.5 w-3.5 text-ultra-emerald" />
              <span>
                Pagamentos processados de forma segura via XPayments • Compliant com PCI DSS
              </span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}