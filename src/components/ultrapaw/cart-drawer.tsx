'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useUltraPawStore } from '@/store/ultrapaw-store'
import { ScrollArea } from '@/components/ui/scroll-area'

function formatPrice(amount: number, currencySymbol: string, region: string) {
  return new Intl.NumberFormat(region === 'BR' ? 'pt-BR' : 'pt-PT', {
    style: 'currency',
    currency: region === 'BR' ? 'BRL' : 'EUR',
  }).format(amount)
}

export function CartDrawer() {
  const cartDrawerOpen = useUltraPawStore((s) => s.cartDrawerOpen)
  const setCartDrawerOpen = useUltraPawStore((s) => s.setCartDrawerOpen)
  const setCheckoutOpen = useUltraPawStore((s) => s.setCheckoutOpen)
  const cart = useUltraPawStore((s) => s.cart)
  const removeFromCart = useUltraPawStore((s) => s.removeFromCart)
  const updateQuantity = useUltraPawStore((s) => s.updateQuantity)
  const cartTotal = useUltraPawStore((s) => s.cartTotal)
  const cartCount = useUltraPawStore((s) => s.cartCount)
  const currencySymbol = useUltraPawStore((s) => s.currencySymbol)
  const region = useUltraPawStore((s) => s.region)

  const total = cartTotal()
  const count = cartCount()

  const handleCheckout = () => {
    setCartDrawerOpen(false)
    setCheckoutOpen(true)
  }

  return (
    <Sheet open={cartDrawerOpen} onOpenChange={setCartDrawerOpen}>
      <SheetContent
        side="right"
        className="w-full max-w-md bg-ultra-cream text-ultra-text border-ultra-border p-0 flex flex-col"
      >
        {/* Header */}
        <SheetHeader className="px-6 pt-6 pb-4 shrink-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-bold text-ultra-text">
              Carrinho
              {count > 0 && (
                <span className="ml-2 inline-flex items-center justify-center h-6 min-w-[1.5rem] px-2 rounded-full bg-ultra-emerald/10 text-ultra-emerald text-xs font-semibold">
                  {count}
                </span>
              )}
            </SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full hover:bg-ultra-border/50 text-ultra-text"
              onClick={() => setCartDrawerOpen(false)}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Fechar carrinho</span>
            </Button>
          </div>
        </SheetHeader>

        {count === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-ultra-border/40"
            >
              <ShoppingBag className="h-10 w-10 text-ultra-text/40" />
            </motion.div>
            <p className="text-lg font-semibold text-ultra-text/80 mb-2">
              O teu carrinho está vazio
            </p>
            <p className="text-sm text-ultra-text/50 mb-6">
              Adiciona produtos incríveis para o teu pet!
            </p>
            <Button
              variant="outline"
              className="rounded-full px-6 border-ultra-border text-ultra-text hover:bg-ultra-border/30"
              onClick={() => setCartDrawerOpen(false)}
            >
              Explorar Loja
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <ScrollArea className="flex-1 px-6">
              <div className="space-y-3 pb-4">
                <AnimatePresence mode="popLayout">
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0, overflow: 'hidden' }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className="rounded-2xl bg-white p-4 border border-ultra-border-light shadow-warm"
                    >
                      <div className="flex gap-3">
                        {/* Item Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-ultra-text truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-ultra-text/50 mt-0.5">
                            {formatPrice(item.price, currencySymbol, region)} / unidade
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-1 mt-3">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7 rounded-full border-ultra-border text-ultra-text hover:bg-ultra-border/30"
                              disabled={item.quantity <= 1}
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-semibold text-ultra-text">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7 rounded-full border-ultra-border text-ultra-text hover:bg-ultra-border/30"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        {/* Right Side: Price & Remove */}
                        <div className="flex flex-col items-end justify-between">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 rounded-full text-ultra-text/40 hover:text-red-500 hover:bg-red-50"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span className="sr-only">Remover {item.name}</span>
                          </Button>
                          <p className="text-sm font-bold text-ultra-text">
                            {formatPrice(item.price * item.quantity, currencySymbol, region)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </ScrollArea>

            {/* Summary */}
            <div className="shrink-0 border-t border-ultra-border bg-ultra-cream px-6 pt-4 pb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-ultra-text/70">
                  Subtotal
                </span>
                <span className="text-lg font-bold text-ultra-text">
                  {formatPrice(total, currencySymbol, region)}
                </span>
              </div>

              <Button
                className="gradient-emerald text-white font-semibold rounded-full w-full py-3 text-sm"
                onClick={handleCheckout}
                disabled={count === 0}
              >
                Finalizar Compra
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-[11px] text-ultra-text/40 text-center mt-3 leading-relaxed">
                Pagamento seguro: Visa, Mastercard, MB WAY, Multibanco, Google Pay, Apple Pay, PIX
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}