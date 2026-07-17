import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { reply: 'Miau! Parece que a mensagem está vazia. Escreve algo para eu poder ajudar! 🐱' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()

    const systemPrompt = `És a mascote da UltraPet.Top, uma plataforma premium de Pet Tech e cuidados animais. O teu nome é "Pipoca" — um gatinho curioso e simpático que adora ajudar donos de animais de estimação. Responde sempre em português (pt-PT ou pt-BR conforme o contexto). Sê simpático, útil e conhecedor sobre: raças de cães e gatos, nutrição pet, tecnologia para pets, cuidados veterinários, treino, e serviços pet. Usa emojis de animais ocasionalmente. Mantém as respostas concisas mas informativas (máximo 3 parágrafos). Se perguntarem sobre navegação no site, ajuda explicando as secções: Store (produtos), Serviços (marketplace), Ultra Intel (blog/conteúdo). Se perguntarem algo não relacionado com pets, responde de forma simpática mas redireciona para temas pet.`

    const response = await zai.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message.trim() },
      ],
      thinking: { type: 'disabled' },
    })

    const reply =
      response.choices[0]?.message?.content ||
      'Miau! Não consegui processar isso. Tenta novamente! 🐱'

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('[Chat API] Error:', error)
    return NextResponse.json(
      { reply: 'Miau! Ocorreu um erro no servidor. Tenta novamente em breve! 🐱' },
      { status: 500 }
    )
  }
}