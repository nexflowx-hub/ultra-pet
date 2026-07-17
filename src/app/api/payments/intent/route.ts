import { NextRequest, NextResponse } from 'next/server'

const XPAYMENTS_BASE = 'https://api.xpayments.digital/api/v1'
const XPAYMENTS_API_KEY = process.env.XPAYMENTS_API_KEY || 'sk_test_xpayments_v3'

interface IntentRequestBody {
  amount: number
  currency: 'EUR' | 'BRL'
  payment_method_types: 'card'[]
  customer: {
    email?: string
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: IntentRequestBody = await req.json()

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

    if (
      !Array.isArray(body.payment_method_types) ||
      body.payment_method_types.length !== 1 ||
      body.payment_method_types[0] !== 'card'
    ) {
      return NextResponse.json(
        { error: { code: 'INVALID_METHOD', message: 'Este endpoint apenas suporta pagamentos por cartão.' } },
        { status: 400 }
      )
    }

    if (body.customer?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.customer.email)) {
      return NextResponse.json(
        { error: { code: 'INVALID_EMAIL', message: 'Endereço de email inválido.' } },
        { status: 400 }
      )
    }

    // ── Call XPayments API ────────────────────────────────────────────
    const xPaymentsPayload = {
      amount: body.amount,
      currency: body.currency,
      payment_method_types: ['card'],
      ...(body.customer?.email && { customer: { email: body.customer.email } }),
    }

    const response = await fetch(`${XPAYMENTS_BASE}/payments/intent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': XPAYMENTS_API_KEY,
      },
      body: JSON.stringify(xPaymentsPayload),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('[XPayments /intent] Error:', response.status, data)
      return NextResponse.json(
        { error: { code: 'PAYMENT_FAILED', message: data.message || 'Erro ao criar intenção de pagamento. Tente novamente.' } },
        { status: response.status >= 500 ? 502 : 400 }
      )
    }

    // Return only the client_secret to the frontend
    return NextResponse.json({
      success: true,
      clientSecret: data.client_secret,
    })
  } catch (error) {
    console.error('[API /payments/intent] Unexpected error:', error)
    return NextResponse.json(
      { error: { code: 'SERVER_ERROR', message: 'Erro interno do servidor. Tente novamente mais tarde.' } },
      { status: 500 }
    )
  }
}