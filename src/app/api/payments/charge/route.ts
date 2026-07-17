import { NextRequest, NextResponse } from 'next/server'

const XPAYMENTS_BASE = 'https://api.xpayments.digital/api/v1'
const XPAYMENTS_API_KEY = process.env.XPAYMENTS_API_KEY || 'sk_test_xpayments_v3'

interface ChargeRequestBody {
  amount: number
  currency: 'EUR' | 'BRL'
  payment_method_types: ('mb_way' | 'multibanco' | 'pix')[]
  customer: {
    phone?: string
    email?: string
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: ChargeRequestBody = await req.json()

    // ── Validation ────────────────────────────────────────────────────
    if (!body.amount || typeof body.amount !== 'number' || body.amount <= 0) {
      return NextResponse.json(
        { error: { code: 'INVALID_AMOUNT', message: 'O valor deve ser um número positivo em cêntimos.' } },
        { status: 400 }
      )
    }

    if (!['EUR', 'BRL'].includes(body.currency)) {
      return NextResponse.json(
        { error: { code: 'INVALID_CURRENCY', message: 'Moeda inválida. Use EUR ou BRL.' } },
        { status: 400 }
      )
    }

    const validMethods = ['mb_way', 'multibanco', 'pix'] as const
    if (
      !Array.isArray(body.payment_method_types) ||
      body.payment_method_types.length !== 1 ||
      !validMethods.includes(body.payment_method_types[0] as typeof validMethods[number])
    ) {
      return NextResponse.json(
        { error: { code: 'INVALID_METHOD', message: 'Método de pagamento inválido para este endpoint.' } },
        { status: 400 }
      )
    }

    const method = body.payment_method_types[0]

    // MB WAY requires phone
    if (method === 'mb_way' && (!body.customer?.phone || !/^\+\d{8,15}$/.test(body.customer.phone))) {
      return NextResponse.json(
        { error: { code: 'INVALID_PHONE', message: 'Número de telefone inválido. Use o formato +351911111112.' } },
        { status: 400 }
      )
    }

    // Multibanco and PIX require email
    if ((method === 'multibanco' || method === 'pix') && (!body.customer?.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.customer.email))) {
      return NextResponse.json(
        { error: { code: 'INVALID_EMAIL', message: 'Endereço de email inválido.' } },
        { status: 400 }
      )
    }

    // ── Call XPayments API ────────────────────────────────────────────
    const xPaymentsPayload = {
      amount: body.amount,
      currency: body.currency,
      payment_method_types: body.payment_method_types,
      customer: {
        ...(body.customer.phone && { phone: body.customer.phone }),
        ...(body.customer.email && { email: body.customer.email }),
      },
    }

    const response = await fetch(`${XPAYMENTS_BASE}/payments/charge`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': XPAYMENTS_API_KEY,
      },
      body: JSON.stringify(xPaymentsPayload),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('[XPayments /charge] Error:', response.status, data)
      return NextResponse.json(
        { error: { code: 'PAYMENT_FAILED', message: data.message || 'Erro ao processar o pagamento. Tente novamente.' } },
        { status: response.status >= 500 ? 502 : 400 }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('[API /payments/charge] Unexpected error:', error)
    return NextResponse.json(
      { error: { code: 'SERVER_ERROR', message: 'Erro interno do servidor. Tente novamente mais tarde.' } },
      { status: 500 }
    )
  }
}